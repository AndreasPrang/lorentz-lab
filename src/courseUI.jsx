import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Target,
} from 'lucide-react';
import { getAdjacentLessons } from './courseData.js';

export function parseNumber(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : NaN;
  if (typeof value !== 'string' || value.trim() === '') return NaN;
  const parsed = Number(value.trim().replace(',', '.'));
  return Number.isFinite(parsed) ? parsed : NaN;
}

export function LessonHeader({ lesson, goals }) {
  return (
    <header className="course-lesson-header">
      <div className="course-breadcrumb">
        <span>{lesson.phase}</span>
        <span>Lektion {lesson.number} von 8</span>
        <span>{lesson.duration} Min.</span>
      </div>
      <h1>{lesson.title}</h1>
      <p className="course-lesson-intro">{lesson.summary}</p>
      {goals?.length > 0 && (
        <div className="learning-goals">
          <strong><Target size={17} /> Das lernst du</strong>
          <ul>
            {goals.map((goal) => <li key={goal}><Check size={15} />{goal}</li>)}
          </ul>
        </div>
      )}
    </header>
  );
}

export function ContentSection({ eyebrow, title, children, className = '' }) {
  return (
    <section className={`course-content-section ${className}`}>
      {(eyebrow || title) && (
        <div className="course-content-heading">
          {eyebrow && <span>{eyebrow}</span>}
          {title && <h2>{title}</h2>}
        </div>
      )}
      {children}
    </section>
  );
}

export function FormulaBlock({ children, label = 'FORMEL', note }) {
  return (
    <div className="course-formula-block">
      <span>{label}</span>
      <div className="course-formula">{children}</div>
      {note && <p>{note}</p>}
    </div>
  );
}

export function InfoCallout({ title, children, type = 'info' }) {
  return (
    <aside className={`course-callout course-callout-${type}`}>
      <Lightbulb size={20} />
      <div>
        {title && <strong>{title}</strong>}
        <div>{children}</div>
      </div>
    </aside>
  );
}

export function WorkedExample({ title = 'Beispiel mit Lösung', children, result }) {
  return (
    <div className="course-example">
      <span className="course-example-label">RECHENBEISPIEL</span>
      <h3>{title}</h3>
      <div className="course-example-body">{children}</div>
      {result && <div className="course-example-result"><CheckCircle2 size={19} /><strong>{result}</strong></div>}
    </div>
  );
}

export function KnowledgeCheck({
  id,
  question,
  options,
  correct,
  explanation,
  hint = 'Überlege noch einmal, welche Größe die Formel beschreibt.',
  onMastered,
  mastered = false,
}) {
  const [selected, setSelected] = useState(mastered ? correct : null);

  useEffect(() => {
    setSelected(mastered ? correct : null);
  }, [id, mastered, correct]);

  const answered = selected !== null;
  const isCorrect = answered && selected === correct;

  const choose = (index) => {
    setSelected(index);
    if (index === correct) onMastered?.(id);
  };

  return (
    <section className={`knowledge-check ${isCorrect ? 'is-mastered' : ''}`} aria-labelledby={`${id}-title`}>
      <div className="knowledge-check-heading">
        <span><Target size={17} /> VERSTÄNDE CHECK</span>
        {mastered && <span className="check-complete"><Check size={14} /> geschafft</span>}
      </div>
      <h3 id={`${id}-title`}>{question}</h3>
      <div className="knowledge-options">
        {options.map((option, index) => {
          const showCorrect = isCorrect && index === correct;
          const showWrong = answered && !isCorrect && index === selected;
          return (
            <button
              type="button"
              key={option}
              className={`${showCorrect ? 'correct' : ''} ${showWrong ? 'wrong' : ''}`}
              aria-pressed={selected === index}
              onClick={() => choose(index)}
            >
              <span>{String.fromCharCode(65 + index)}</span>
              <p>{option}</p>
              {showCorrect && <Check size={18} />}
            </button>
          );
        })}
      </div>
      {answered && !isCorrect && (
        <div className="knowledge-feedback is-hint" role="status">
          <Lightbulb size={19} />
          <p><strong>Noch nicht ganz.</strong> {hint}</p>
        </div>
      )}
      {isCorrect && (
        <div className="knowledge-feedback is-success" role="status">
          <CheckCircle2 size={20} />
          <p><strong>Richtig – Lektion geschafft!</strong> {explanation}</p>
        </div>
      )}
      {answered && !isCorrect && (
        <button className="text-button knowledge-retry" type="button" onClick={() => setSelected(null)}>
          <RotateCcw size={14} /> Antwort zurücksetzen
        </button>
      )}
    </section>
  );
}

export function NumberField({ label, unit, value, onChange, hint, min = 0 }) {
  return (
    <label className="course-number-field">
      <span>{label} {unit && <small>[{unit}]</small>}</span>
      <input
        type="number"
        inputMode="decimal"
        min={min}
        step="any"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={`${label}${unit ? ` in ${unit}` : ''}`}
      />
      {hint && <small>{hint}</small>}
    </label>
  );
}

export function RangeControl({ label, symbol, value, min, max, step, display, onChange }) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <label className="course-range-control">
      <span><span>{symbol && <b>{symbol}</b>}{label}</span><output>{display}</output></span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ '--course-range-fill': `${fill}%` }}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-label={label}
      />
    </label>
  );
}

export function LessonNavigation({ lessonId, onNavigate, onExam }) {
  const { previous, next } = getAdjacentLessons(lessonId);
  return (
    <nav className="course-lesson-navigation" aria-label="Lektionsnavigation">
      <button type="button" className="course-button course-button-secondary" disabled={!previous} onClick={() => previous && onNavigate(previous.id)}>
        <ArrowLeft size={17} /> {previous ? `Zurück: ${previous.navTitle}` : 'Erste Lektion'}
      </button>
      {next ? (
        <button type="button" className="course-button course-button-primary" onClick={() => onNavigate(next.id)}>
          {next.navTitle} <ArrowRight size={17} />
        </button>
      ) : (
        <button type="button" className="course-button course-button-primary" onClick={onExam}>
          Zum Prüfungstraining <ArrowRight size={17} />
        </button>
      )}
    </nav>
  );
}
