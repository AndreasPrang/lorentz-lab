import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock3,
  FlaskConical,
  Play,
  Target,
} from 'lucide-react';
import { LESSONS } from './courseData.js';

export default function CourseOverview({ completed, currentLesson, onNavigate, onExam, onOpenLab }) {
  const completedCount = completed.length;
  const nextLesson = LESSONS.find((lesson) => !completed.includes(lesson.id)) ?? LESSONS[0];
  const allComplete = completedCount === LESSONS.length;
  const phases = [...new Set(LESSONS.map((lesson) => lesson.phase))];

  return (
    <div className="course-overview">
      <section className="course-hero">
        <div className="course-hero-copy">
          <span className="course-eyebrow"><span /> SANFT STARTEN · OHNE VORWISSEN</span>
          <h1>Von null zur<br /><em>Lorentzkraft.</em></h1>
          <p>Du musst nichts über Physik wissen. Wir beginnen mit einem Bild aus dem Alltag und führen dich Schritt für Schritt zur Lorentzkraft – ohne Formeln am Anfang.</p>
          <div className="course-hero-actions">
            <button type="button" className="course-button course-button-primary course-button-large" onClick={() => allComplete ? onExam() : onNavigate(nextLesson.id)}>
              {allComplete ? 'Prüfungstraining starten' : completedCount > 0 ? `Weiter mit: ${nextLesson.navTitle}` : 'Mit Lektion 1 starten'}
              {allComplete ? <Target size={18} /> : <Play size={17} fill="currentColor" />}
            </button>
            <button type="button" className="course-button course-button-secondary course-button-large" onClick={onExam}>Prüfung ansehen</button>
          </div>
          <div className="course-hero-meta">
            <span><BookOpen size={16} /> 8 kurze Lektionen</span>
            <span><Clock3 size={16} /> ca. 2 Stunden</span>
            <span><CheckCircle2 size={16} /> Fortschritt wird gespeichert</span>
          </div>
        </div>
        <div className="course-hero-visual" aria-label="Dein Weg: Verstehen, Ausprobieren und Prüfen">
          <svg viewBox="0 0 480 390" role="img" aria-label="Drei Stationen des Lernwegs">
            <defs>
              <linearGradient id="hero-path-gradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#79a892" /><stop offset="1" stopColor="#d8ef9f" /></linearGradient>
            </defs>
            <path d="M105 80 C250 20 390 95 350 200 S130 260 120 330" fill="none" stroke="url(#hero-path-gradient)" strokeWidth="5" strokeLinecap="round" strokeDasharray="3 13" />
            <circle cx="110" cy="82" r="47" fill="#173c35" />
            <text x="110" y="77" textAnchor="middle" className="hero-visual-number">01</text>
            <text x="110" y="99" textAnchor="middle" className="hero-visual-label">VERSTEHEN</text>
            <circle cx="358" cy="190" r="47" fill="#d8ef9f" />
            <text x="358" y="185" textAnchor="middle" className="hero-visual-number dark">02</text>
            <text x="358" y="207" textAnchor="middle" className="hero-visual-label dark">AUSPROBIEREN</text>
            <circle cx="120" cy="325" r="47" fill="#f7ded4" />
            <text x="120" y="320" textAnchor="middle" className="hero-visual-number dark">03</text>
            <text x="120" y="342" textAnchor="middle" className="hero-visual-label dark">PRÜFEN</text>
            <circle cx="265" cy="245" r="13" fill="#ffffff" stroke="#173c35" strokeWidth="3" />
            <path d="M265 232 L265 202" stroke="#d56f55" strokeWidth="4" strokeLinecap="round" />
          </svg>
          <div className="hero-visual-note"><Target size={18} /><span>Du bestimmst das Tempo.<br /><strong>Jeder Check baut auf dem vorherigen auf.</strong></span></div>
        </div>
      </section>

      <details className="course-orientation" id="sanfter-start">
        <summary>
          <span>?</span>
          <span><strong>Noch unsicher?</strong><small>Kurz in Alltagssprache orientieren</small></span>
          <ArrowRight size={17} />
        </summary>
        <div className="course-orientation-body">
          <p>Du musst nichts wissen. Diese drei Bilder reichen für den Anfang:</p>
          <div className="orientation-examples">
            <article><span>Du schiebst einen Ball.</span><strong>= Kraft</strong><p>Dein Schub verändert die Bewegung.</p></article>
            <article><span>Ein Magnet zieht ohne Berührung.</span><strong>= Feld</strong><p>Die Wirkung ist unsichtbar, aber messbar.</p></article>
            <article><span>Teilchen stoßen sich ab oder an.</span><strong>= Ladung</strong><p>Plus und Minus beschreiben die elektrische Eigenschaft.</p></article>
          </div>
          <button type="button" className="course-button course-button-primary" onClick={() => onNavigate('grundlagen')}>
            Sanft zu Lektion 1 <ArrowRight size={17} />
          </button>
        </div>
      </details>

      <section className="course-how-it-works">
        <article><span><BookOpen size={20} /></span><div><strong>1. Kurz verstehen</strong><p>Lernziel, Alltagsbild und eine klare Erklärung – keine Formelwüste.</p></div></article>
        <article><span><FlaskConical size={20} /></span><div><strong>2. Selbst ausprobieren</strong><p>Regler bewegen, Vorhersagen treffen und den Rechenweg nachvollziehen.</p></div></article>
        <article><span><Target size={20} /></span><div><strong>3. Wissen sichern</strong><p>Ein kurzer Check pro Lektion. Erst danach geht es weiter.</p></div></article>
      </section>

      <section className="course-path-overview">
        <div className="course-section-title-row">
          <div><span className="course-eyebrow">DEIN LERNWEG</span><h2>Acht Schritte von der Grundidee zur Prüfung</h2></div>
          <div className="overview-progress"><strong>{completedCount} / 8</strong><span>Lektionen geschafft</span></div>
        </div>
        <div className="progress-track large" aria-label={`${completedCount} von 8 Lektionen abgeschlossen`}><span style={{ width: `${(completedCount / 8) * 100}%` }} /></div>
        <div className="overview-phases">
          {phases.map((phase) => (
            <div className="overview-phase" key={phase}>
              <h3>{phase}</h3>
              <div className="overview-lesson-list">
                {LESSONS.filter((lesson) => lesson.phase === phase).map((lesson) => {
                  const isComplete = completed.includes(lesson.id);
                  const isCurrent = currentLesson === lesson.id;
                  return (
                    <button type="button" key={lesson.id} className={`${isComplete ? 'complete' : ''} ${isCurrent ? 'current' : ''}`} onClick={() => onNavigate(lesson.id)}>
                      <span className="lesson-status-circle">{isComplete ? <Check size={16} /> : lesson.number}</span>
                      <span><strong>{lesson.navTitle}</strong><small>{lesson.summary}</small></span>
                      <span className="lesson-duration"><Clock3 size={13} />{lesson.duration} Min.</span>
                      <ArrowRight size={17} />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="course-overview-bottom">
        <div><span className="course-eyebrow">DANACH</span><h2>Formeln nachschlagen. Wissen prüfen.</h2><p>Die Formelsammlung erklärt jede Größe und typische Fehler. Das Prüfungstraining mischt Verständnis, Rechnung, Herleitung und Messwerte.</p></div>
        <div className="overview-bottom-actions">
          <button type="button" className="course-button course-button-secondary" onClick={onOpenLab}>3D-Labor als Vertiefung</button>
          <button type="button" className="course-button course-button-primary" onClick={onExam}>Zum Prüfungstraining <ArrowRight size={17} /></button>
        </div>
      </section>
    </div>
  );
}
