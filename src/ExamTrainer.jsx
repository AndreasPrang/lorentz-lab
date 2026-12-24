import React, { useId, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Check,
  RotateCcw,
  Target,
} from 'lucide-react';
import './exam.css';

const PASS_THRESHOLD = 0.7;
const ELECTRON_SPECIFIC_CHARGE = 1.7588e11; // C/kg, wie in der Aufgabe angegeben
const ELECTRON_VOLTAGE = 2000; // V
const ELECTRON_MAGNETIC_FIELD = 0.05; // T
// Aus v = sqrt(2·(e/m)·U) und r = v/((e/m)·B).
const ELECTRON_RADIUS_MM =
  (Math.sqrt(2 * ELECTRON_SPECIFIC_CHARGE * ELECTRON_VOLTAGE) /
    (ELECTRON_SPECIFIC_CHARGE * ELECTRON_MAGNETIC_FIELD)) *
  1000;

const SELF_ASSESSMENT_OPTIONS = [
  'Ich kann das sicher erklären.',
  'Ich bin fast sicher, aber nicht ganz.',
  'Das muss ich noch üben.',
];

const QUESTIONS = [
  {
    id: 'field',
    type: 'number',
    category: 'Grundlagen · Elektrisches Feld',
    title: 'Feldstärke zwischen den Platten',
    prompt:
      'Zwischen zwei parallelen Metallplatten herrscht ein homogenes elektrisches Feld. Die Spannung beträgt U = 600 V und der Plattenabstand d = 3 cm. Wie groß ist die Feldstärke E?',
    answer: 20000,
    tolerance: 100,
    relativeTolerance: 0.01,
    unit: 'V/m',
    placeholder: 'z. B. 2,0e4',
    explanation:
      'E = U/d = 600 V / 0,03 m = 20 000 V/m. Der Plattenabstand muss in Meter umgerechnet werden.',
  },
  {
    id: 'negative-direction',
    type: 'choice',
    category: 'Richtungsregel · Negative Ladung',
    title: 'Richtung der Kraft bei negativem q',
    prompt:
      'Ein negativ geladenes Teilchen bewegt sich mit v⃗ nach rechts. B⃗ zeigt in die Zeichenebene (von dir weg); für positives q ergäbe v⃗ × B⃗ nach oben. Wie ist die Lorentzkraft F⃗ für die negative Ladung gerichtet?',
    options: [
      { id: 'down', text: 'Nach unten – entgegengesetzt zu v × B.' },
      { id: 'up', text: 'Nach oben – in dieselbe Richtung wie bei positiver Ladung.' },
      { id: 'velocity', text: 'In Bewegungsrichtung von v.' },
      { id: 'none', text: 'Es wirkt keine Kraft, weil die Ladung negativ ist.' },
    ],
    correct: 'down',
    explanation:
      'Das Kreuzprodukt v × B bleibt gleich. Wegen q < 0 zeigt F = q(v × B) entgegengesetzt zu v × B, also nach unten.',
  },
  {
    id: 'lorentz-magnitude',
    type: 'number',
    category: 'Lorentzkraft · Betrag',
    title: 'Kraft auf ein Proton',
    prompt:
      'Ein Proton mit q = 1,602e-19 C bewegt sich mit v = 2e6 m/s senkrecht zu einem Magnetfeld B = 0,5 T (α = 90°). Berechne den Betrag der Lorentzkraft in Newton. Wissenschaftliche Notation ist erlaubt.',
    answer: 1.602e-13,
    tolerance: 0,
    relativeTolerance: 0.02,
    unit: 'N',
    placeholder: 'z. B. 1,602e-13',
    explanation:
      '|F| = |q|vB sin(90°) = 1,602e-19 · 2e6 · 0,5 · 1 = 1,602e-13 N.',
  },
  {
    id: 'angle-cases',
    type: 'choice',
    category: 'Lorentzkraft · Sonderfälle',
    title: 'Was passiert bei 0° und 90°?',
    prompt:
      'Welche Aussage zu den Spezialfällen der Lorentzkraft ist richtig? v, B und |q| werden dabei als fest betrachtet.',
    options: [
      { id: 'correct', text: 'Bei α = 0° verschwindet die Kraft; bei α = 90° ist ihr Betrag maximal.' },
      { id: 'reverse', text: 'Bei α = 0° ist die Kraft maximal; bei α = 90° verschwindet sie.' },
      { id: 'same', text: 'Bei beiden Winkeln ist der Kraftbetrag gleich groß.' },
      { id: 'independent', text: 'Bei α = 90° hängt der Kraftbetrag nicht von v und B ab.' },
    ],
    correct: 'correct',
    explanation:
      '|F| = |q|vB sin α. Für sin(0°) = 0 ist die Kraft null; für sin(90°) = 1 ist sie maximal.',
  },
  {
    id: 'double-field',
    type: 'choice',
    category: 'Kreisbahn · Magnetfeld',
    title: 'Was ändert sich bei verdoppeltem B?',
    prompt:
      'Ein Teilchen bewegt sich im nichtrelativistischen Modell mit unveränderter Geschwindigkeit senkrecht zu einem homogenen Magnetfeld. Wie verändern sich Radius r und Umlaufzeit T, wenn B verdoppelt wird?',
    options: [
      { id: 'half', text: 'sowohl r als auch T werden halbiert.' },
      { id: 'double', text: 'sowohl r als auch T werden verdoppelt.' },
      { id: 'radius-only', text: 'r wird halbiert, T bleibt unverändert.' },
      { id: 'period-only', text: 'T wird verdoppelt, r bleibt unverändert.' },
    ],
    correct: 'half',
    explanation:
      'Aus r = mv/(|q|B) und T = 2πm/(|q|B) folgt bei festem m, |q| und v: Beide Größen sind proportional zu 1/B. Bei 2B werden sie daher halbiert.',
  },
  {
    id: 'specific-charge-radius',
    type: 'number',
    category: 'Spezifische Ladung · Rechenaufgabe',
    title: 'Radius eines Elektrons',
    prompt:
      'Ein Elektron wird aus der Ruhe durch U = 2000 V beschleunigt und tritt anschließend senkrecht in ein Magnetfeld B = 0,05 T ein. Verwende e/m = 1,7588e11 C/kg im nichtrelativistischen Modell. Berechne den Radius r in Millimetern.',
    answer: ELECTRON_RADIUS_MM,
    tolerance: 0.08,
    relativeTolerance: 0.01,
    unit: 'mm',
    placeholder: 'z. B. 3,02',
    explanation:
      'Zuerst v = sqrt(2·(e/m)·U) ≈ 2,652e7 m/s. Dann r = v/((e/m)B) ≈ 0,003016 m = 3,016 mm ≈ 3,02 mm.',
  },
  {
    id: 'period-derivation',
    type: 'open',
    category: 'Herleitung · Umlaufzeit',
    title: 'Umlaufzeit herleiten',
    prompt:
      'Leite aus der senkrechten Lorentzkraft und der Zentripetalkraft die Umlaufzeit T = 2πm/(|q|B) her. Erkläre außerdem, warum T bei festem Teilchen und festem B nicht von v abhängt.',
    solution:
      'Für die Kreisbahn gilt |F| = |q|vB = mv²/r. Umstellen nach r ergibt r = mv/(|q|B). Der Umfang ist 2πr, also T = 2πr/v = 2πm/(|q|B). Die magnetische Kraft steht stets senkrecht zur Geschwindigkeit und ändert ihren Betrag nicht. Bei festem m, |q| und B hängt T deshalb nicht von v ab.',
  },
  {
    id: 'velocity-filter',
    type: 'number',
    category: 'Anwendung · Geschwindigkeitsfilter',
    title: 'Durchgelassene Geschwindigkeit',
    prompt:
      'Ein Geschwindigkeitsfilter arbeitet mit E = 2e5 V/m und B = 0,1 T. Welche Geschwindigkeit v haben die Teilchen, die ohne Ablenkung hindurchfliegen? Gib das Ergebnis in m/s ein.',
    answer: 2e6,
    tolerance: 0,
    relativeTolerance: 0.01,
    unit: 'm/s',
    placeholder: 'z. B. 2e6',
    explanation:
      'Im Filter heben sich die Kräfte auf: qE = qvB, also v = E/B = (2e5 V/m)/(0,1 T) = 2e6 m/s.',
  },
  {
    id: 'hall-effect',
    type: 'choice',
    category: 'Messung · Hall-Effekt',
    title: 'Ursache der Hall-Spannung',
    prompt:
      'Welche Erklärung für den Hall-Effekt ist physikalisch korrekt?',
    options: [
      {
        id: 'correct',
        text: 'Die magnetische Kraft lenkt die Ladungsträger seitlich ab, bis sich ein Gleichgewicht aus elektrischer und magnetischer Kraft einstellt.',
      },
      { id: 'rest', text: 'Die Hall-Spannung entsteht nur bei ruhenden Ladungsträgern.' },
      { id: 'density', text: 'Sie entsteht dadurch, dass sich die Ladungsträgerdichte während des Experiments ändert.' },
      { id: 'always', text: 'Jede Spannung im Magnetfeld ist automatisch eine Hall-Spannung.' },
    ],
    correct: 'correct',
    explanation:
      'Die seitliche Ablenkung baut eine Hall-Spannung auf. Im stationären Zustand sind die Beträge der Kräfte gleich: |q|E_H = |q|vB; für einen Leiter folgt daraus |U_H| = IB/(n|q|d).',
  },
  {
    id: 'measurement-evaluation',
    type: 'open',
    category: 'Messwertauswertung · Unsicherheit',
    title: 'Mittelwert und eine einfache Unsicherheitsschätzung',
    prompt:
      'Vier wiederholte Radiusmessungen liefern (in mm): 2,98; 3,00; 3,02; 3,04. Berechne den arithmetischen Mittelwert. Schätze die Unsicherheit anschließend ausdrücklich vereinfacht durch die halbe Spannweite und gib das Ergebnis als r ± Δr an.',
    solution:
      'Mittelwert: (2,98 + 3,00 + 3,02 + 3,04)/4 = 3,01 mm. Halbe Spannweite: Δr ≈ (3,04 − 2,98)/2 = 0,03 mm. Mit dieser vereinfachten Schätzung lautet das Ergebnis r = (3,01 ± 0,03) mm. Eine vollständige Messunsicherheit müsste zusätzlich Instrumenten- und Kalibrierungsbeiträge berücksichtigen.',
  },
];

const AUTO_QUESTIONS = QUESTIONS.filter((question) => question.type !== 'open');
const TOTAL_AUTO = AUTO_QUESTIONS.length;
const MINIMUM_SCORE = Math.ceil(TOTAL_AUTO * PASS_THRESHOLD);

function emptyAnswers() {
  return Object.fromEntries(QUESTIONS.map((question) => [question.id, '']));
}

function parseNumber(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : NaN;
  if (typeof value !== 'string' || value.trim() === '') return NaN;
  const normalized = value.trim().replace(/\s+/g, '').replace(',', '.');
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : NaN;
}

function hasResponse(question, value) {
  return typeof value === 'string' ? value.trim() !== '' : value !== null && value !== undefined;
}

function isAnswerCorrect(question, value) {
  if (question.type === 'choice') return value === question.correct;
  if (question.type !== 'number') return false;

  const parsed = parseNumber(value);
  if (!Number.isFinite(parsed)) return false;
  const tolerance = Math.max(
    question.tolerance ?? 0,
    Math.abs(question.answer) * (question.relativeTolerance ?? 0),
  );
  return Math.abs(parsed - question.answer) <= tolerance;
}

function QuestionCard({
  question,
  index,
  instanceId,
  answer,
  result,
  selfAssessment,
  solutionVisible,
  onAnswerChange,
  onCheck,
  onSelfAssessmentChange,
  onToggleSolution,
}) {
  const questionId = `${instanceId}-${question.id}`;
  const isOpen = question.type === 'open';
  const typeLabel = isOpen
    ? 'Offene Aufgabe'
    : question.type === 'choice'
      ? 'Multiple Choice'
      : 'Numerische Antwort';
  const selectedOption = question.options?.find((option) => option.id === answer);

  return (
    <article className="exam-question" aria-labelledby={`${questionId}-title`}>
      <header className="exam-question-header">
        <div className="exam-question-number">{String(index + 1).padStart(2, '0')}</div>
        <div>
          <span className="exam-question-category">{question.category}</span>
          <h3 id={`${questionId}-title`}>{question.title}</h3>
        </div>
        <span className={`exam-type-badge ${isOpen ? 'is-open' : ''}`}>{typeLabel}</span>
      </header>

      <p className="exam-prompt">{question.prompt}</p>

      {isOpen ? (
        <div className="exam-open-answer">
          <label className="exam-field-label" htmlFor={`${questionId}-response`}>
            Deine Antwort
          </label>
          <textarea
            id={`${questionId}-response`}
            rows={5}
            value={answer}
            onChange={(event) => onAnswerChange(question.id, event.target.value)}
            placeholder="Schreibe deine Herleitung, Rechnung oder Begründung auf …"
          />
          <small className="exam-field-hint">
            Offene Antworten werden nicht automatisch bewertet. Vergleiche sie mit der Musterlösung.
          </small>

          <button
            className="exam-solution-toggle"
            type="button"
            aria-expanded={solutionVisible}
            aria-controls={`${questionId}-solution`}
            onClick={() => onToggleSolution(question.id)}
          >
            <BookOpen size={17} aria-hidden="true" />
            {solutionVisible ? 'Musterlösung ausblenden' : 'Musterlösung anzeigen'}
          </button>

          {solutionVisible && (
            <div className="exam-solution" id={`${questionId}-solution`}>
              <strong>Musterlösung</strong>
              <p>{question.solution}</p>
            </div>
          )}

          <fieldset className="exam-self-assessment">
            <legend>Selbsteinschätzung (nicht punktbewertet)</legend>
            {SELF_ASSESSMENT_OPTIONS.map((option) => (
              <label key={option} className="exam-radio-label exam-self-option">
                <input
                  type="radio"
                  name={`${instanceId}-${question.id}-self`}
                  value={option}
                  checked={selfAssessment === option}
                  onChange={() => onSelfAssessmentChange(question.id, option)}
                />
                <span>{option}</span>
              </label>
            ))}
          </fieldset>
        </div>
      ) : (
        <form
          className="exam-answer-form"
          onSubmit={(event) => {
            event.preventDefault();
            onCheck(question);
          }}
        >
          {question.type === 'choice' ? (
            <fieldset className="exam-options">
              <legend className="exam-sr-only">Antwortmöglichkeiten zu {question.title}</legend>
              {question.options.map((option) => {
                const selected = answer === option.id;
                const showCorrect = result === true && option.id === question.correct;
                const showWrong = result === false && selected && option.id !== question.correct;
                return (
                  <label
                    key={option.id}
                    className={`exam-radio-label ${selected ? 'is-selected' : ''} ${showCorrect ? 'is-correct' : ''} ${showWrong ? 'is-wrong' : ''}`}
                  >
                    <input
                      type="radio"
                      name={`${instanceId}-${question.id}`}
                      value={option.id}
                      checked={selected}
                      onChange={() => onAnswerChange(question.id, option.id)}
                    />
                    <span className="exam-option-marker" aria-hidden="true">
                      {showCorrect ? <Check size={15} /> : selected ? '✓' : ''}
                    </span>
                    <span>{option.text}</span>
                  </label>
                );
              })}
            </fieldset>
          ) : (
            <div className="exam-number-field">
              <label className="exam-field-label" htmlFor={`${questionId}-response`}>
                Deine Antwort {question.unit && <span>(in {question.unit})</span>}
              </label>
              <div className="exam-input-row">
                <input
                  id={`${questionId}-response`}
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={answer}
                  onChange={(event) => onAnswerChange(question.id, event.target.value)}
                  placeholder={question.placeholder}
                  aria-describedby={`${questionId}-hint`}
                />
                {question.unit && <span className="exam-input-unit">{question.unit}</span>}
              </div>
              <small className="exam-field-hint" id={`${questionId}-hint`}>
                Komma oder Punkt sind erlaubt; wissenschaftliche Notation mit e ist möglich.
              </small>
            </div>
          )}

          <button className="exam-check-button" type="submit">
            Antwort prüfen <ArrowRight size={16} aria-hidden="true" />
          </button>
        </form>
      )}

      {result !== undefined && (
        <div
          className={`exam-feedback ${result === true ? 'is-correct' : result === false ? 'is-wrong' : 'is-empty'}`}
          role="status"
          aria-live="polite"
        >
          {result === true ? <Check size={19} aria-hidden="true" /> : <AlertCircle size={19} aria-hidden="true" />}
          <div>
            <strong>
              {result === true
                ? 'Richtig!'
                : result === false
                  ? 'Noch nicht richtig.'
                  : 'Bitte erst eine Antwort eingeben.'}
            </strong>
            {result === false && selectedOption && question.type === 'choice' && (
              <p className="exam-correct-answer">
                Richtige Antwort: {question.options.find((option) => option.id === question.correct)?.text}
              </p>
            )}
            {result !== 'empty' && <p>{question.explanation}</p>}
          </div>
        </div>
      )}
    </article>
  );
}

export default function ExamTrainer({ onComplete, onOpenFormulas }) {
  const instanceId = useId();
  const [answers, setAnswers] = useState(emptyAnswers);
  const [results, setResults] = useState({});
  const [selfAssessments, setSelfAssessments] = useState({});
  const [visibleSolutions, setVisibleSolutions] = useState({});
  const [finished, setFinished] = useState(false);

  const score = AUTO_QUESTIONS.reduce(
    (total, question) => total + (results[question.id] === true ? 1 : 0),
    0,
  );
  const percentage = TOTAL_AUTO ? Math.round((score / TOTAL_AUTO) * 100) : 0;
  const passed = score >= MINIMUM_SCORE;
  const answeredCount = QUESTIONS.filter((question) => hasResponse(question, answers[question.id])).length;
  const checkedAutoCount = AUTO_QUESTIONS.filter(
    (question) => results[question.id] === true || results[question.id] === false,
  ).length;

  const updateAnswer = (id, value) => {
    setAnswers((current) => ({ ...current, [id]: value }));
    setResults((current) => {
      if (!(id in current)) return current;
      const next = { ...current };
      delete next[id];
      return next;
    });
    setFinished(false);
  };

  const updateSelfAssessment = (id, value) => {
    setSelfAssessments((current) => ({ ...current, [id]: value }));
    setFinished(false);
  };

  const toggleSolution = (id) => {
    setVisibleSolutions((current) => ({ ...current, [id]: !current[id] }));
  };

  const checkAnswer = (question) => {
    const value = answers[question.id];
    if (!hasResponse(question, value)) {
      setResults((current) => ({ ...current, [question.id]: 'empty' }));
      return;
    }
    setResults((current) => ({
      ...current,
      [question.id]: isAnswerCorrect(question, value),
    }));
  };

  const restart = () => {
    setAnswers(emptyAnswers());
    setResults({});
    setSelfAssessments({});
    setVisibleSolutions({});
    setFinished(false);
  };

  const finishTraining = () => {
    const nextResults = {};
    let finalScore = 0;
    AUTO_QUESTIONS.forEach((question) => {
      const correct = hasResponse(question, answers[question.id]) && isAnswerCorrect(question, answers[question.id]);
      nextResults[question.id] = correct;
      if (correct) finalScore += 1;
    });
    setResults(nextResults);
    setFinished(true);
    onComplete?.(finalScore, TOTAL_AUTO);
  };

  return (
    <section className="exam-trainer" aria-labelledby={`${instanceId}-trainer-title`}>
      <header className="exam-hero">
        <div>
          <span className="exam-eyebrow"><Target size={16} aria-hidden="true" /> PRÜFUNGSTRAINING</span>
          <h2 id={`${instanceId}-trainer-title`}>Physik prüfen. Lücken finden.</h2>
          <p>
            Zehn Aufgaben von den Grundlagen bis zur Messwertauswertung. Arbeite in deinem Tempo und
            nutze die Feedbacks zum gezielten Üben.
          </p>
        </div>
        <div className="exam-hero-actions">
          {typeof onOpenFormulas === 'function' && (
            <button type="button" className="exam-formula-button" onClick={onOpenFormulas}>
              <BookOpen size={17} aria-hidden="true" /> Formelbuch öffnen
            </button>
          )}
          <button type="button" className="exam-restart-button" onClick={restart}>
            <RotateCcw size={16} aria-hidden="true" /> Neu starten
          </button>
        </div>
      </header>

      <div className="exam-instructions">
        <strong>So funktioniert’s</strong>
        <ul>
          <li>Multiple-Choice- und Zahlenaufgaben werden nach „Antwort prüfen“ sofort bewertet.</li>
          <li>Bei Zahlen darfst du Komma statt Punkt verwenden; Rundungsabweichungen werden toleriert.</li>
          <li>Offene Aufgaben enthalten eine Musterlösung und Selbsteinschätzung, zählen aber nicht zum Punktestand.</li>
        </ul>
      </div>

      <section className="exam-status" aria-label="Trainingsstand">
        <div className="exam-status-topline">
          <span>{answeredCount} von {QUESTIONS.length} Aufgaben beantwortet</span>
          <span>{checkedAutoCount} von {TOTAL_AUTO} automatisch bewerteten Aufgaben geprüft</span>
        </div>
        <div className="exam-score-row">
          <div>
            <span className="exam-status-label">Punktestand</span>
            <strong>{score} / {TOTAL_AUTO}</strong>
          </div>
          <div className="exam-pass-info">
            <span>Bestehensgrenze: 70 %</span>
            <strong>mindestens {MINIMUM_SCORE} von {TOTAL_AUTO} Punkten</strong>
          </div>
        </div>
        <div
          className="exam-progress"
          role="progressbar"
          aria-label="Automatisch bewerteter Punktestand"
          aria-valuemin={0}
          aria-valuemax={TOTAL_AUTO}
          aria-valuenow={score}
        >
          <span style={{ width: `${percentage}%` }} />
        </div>
      </section>

      {finished && (
        <section className={`exam-result ${passed ? 'is-passed' : 'is-not-passed'}`} role="status" aria-live="polite">
          <span className="exam-result-icon">
            {passed ? <Check size={25} aria-hidden="true" /> : <AlertCircle size={25} aria-hidden="true" />}
          </span>
          <div>
            <span className="exam-status-label">Endauswertung</span>
            <h3>{passed ? 'Bestanden!' : 'Noch nicht bestanden.'}</h3>
            <p>
              Du hast {score} von {TOTAL_AUTO} automatisch bewerteten Punkten ({percentage} %).
              Offene Aufgaben fließen nicht in diese Punkte ein.
            </p>
          </div>
          <button type="button" className="exam-result-restart" onClick={restart}>
            <RotateCcw size={16} aria-hidden="true" /> Neu starten
          </button>
        </section>
      )}

      <div className="exam-questions">
        {QUESTIONS.map((question, index) => (
          <QuestionCard
            key={question.id}
            question={question}
            index={index}
            instanceId={instanceId}
            answer={answers[question.id]}
            result={results[question.id]}
            selfAssessment={selfAssessments[question.id]}
            solutionVisible={Boolean(visibleSolutions[question.id])}
            onAnswerChange={updateAnswer}
            onCheck={checkAnswer}
            onSelfAssessmentChange={updateSelfAssessment}
            onToggleSolution={toggleSolution}
          />
        ))}
      </div>

      <footer className="exam-footer">
        <p>
          Bei der Endauswertung werden alle automatisch bewertbaren Aufgaben mitgezählt; nicht beantwortete
          oder ungültige Antworten zählen als falsch. Offene Aufgaben bleiben unbenotet.
        </p>
        {!finished ? (
          <button type="button" className="exam-finish-button" onClick={finishTraining}>
            Training abschließen <ArrowRight size={17} aria-hidden="true" />
          </button>
        ) : (
          <span className="exam-result-note">
            {typeof onComplete === 'function'
              ? 'Ergebnis an die übergeordnete Ansicht zum Speichern übergeben.'
              : 'Endauswertung angezeigt. Mit „Neu starten“ beginnst du von vorn.'}
          </span>
        )}
      </footer>
    </section>
  );
}
