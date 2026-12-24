import React, { useId } from 'react';
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  Gauge,
  Lightbulb,
  Magnet,
  Orbit,
  Printer,
  Zap,
} from 'lucide-react';
import { PARTICLES, formatSci } from './physics.js';
import './exam.css';

const ELEMENTARY_CHARGE = Math.abs(PARTICLES.electron.charge);
const ELECTRON_MASS = PARTICLES.electron.mass;
const PROTON_MASS = PARTICLES.proton.mass;

const CONSTANTS = [
  {
    symbol: 'e',
    name: 'Elementarladung',
    value: `${formatSci(ELEMENTARY_CHARGE, 9)} C`,
  },
  {
    symbol: 'm_e',
    name: 'Masse des Elektrons',
    value: `${formatSci(ELECTRON_MASS, 10)} kg`,
  },
  {
    symbol: 'm_p',
    name: 'Masse des Protons',
    value: `${formatSci(PROTON_MASS, 11)} kg`,
  },
];

const CATEGORIES = [
  {
    id: 'electric-field',
    title: 'Elektrisches Feld',
    icon: Zap,
    description: 'Kraft, Feldstärke und Bewegung in einem homogenen Feld.',
    lessons: [{ id: 'elektrisches-feld', label: 'Lektion öffnen' }],
    formulas: [
      {
        formula: 'F⃗ = q · E⃗     bzw.     |F| = |q| · E',
        meaning:
          'Die elektrische Kraft wirkt auf ein geladenes Teilchen in einem Feld. Bei negativem q zeigt die Kraft entgegengesetzt zum Feldvektor.',
        units: 'F in N, q in C, E in V/m (= N/C).',
        trap: 'Für den Betrag |q| verwenden; bei negativer Ladung zeigt die Kraft entgegengesetzt zum Feld.',
      },
      {
        formula: 'E = U / d',
        meaning:
          'Feldstärke eines idealen, homogenen Plattenkondensators; d ist der Abstand zwischen den Platten.',
        units: 'U in V, d in m, E in V/m.',
        trap: 'd in Meter einsetzen und nicht mit dem Weg des Teilchens verwechseln.',
      },
      {
        formula: '|q| · U = ½ · m · v²',
        meaning:
          'Energieumsatz beim Beschleunigen aus der Ruhe durch eine Spannung U, im nichtrelativistischen Modell ohne weitere Energieverluste.',
        units: 'U in V, q in C, m in kg, v in m/s; die Energie ist in J.',
        trap: 'Betrag von q und U verwenden; bei sehr hohen Geschwindigkeiten wäre das relativistische Modell nötig.',
      },
      {
        formula: 'x = v₀ · t',
        meaning:
          'Bewegung in x-Richtung ohne Kraftanteil in dieser Richtung, mit konstanter Anfangsgeschwindigkeit v₀.',
        units: 'v₀ in m/s, t und x in s beziehungsweise m.',
        trap: 'Zuerst die Zeit aus der x-Bewegung bestimmen; sie ist für beide Koordinaten gleich.',
      },
      {
        formula: 'y = qE/(2m) · t²',
        meaning:
          'Ablenkung in y-Richtung bei konstantem Feld, v_y(0) = 0 und konstanter Beschleunigung a_y = qE/m.',
        units: 'q in C, E in V/m, m in kg, t in s, y in m.',
        trap: 'Das Vorzeichen von q bestimmt die Richtung der Ablenkung; die Formel gilt nur für konstante, nichtrelativistische Bedingungen.',
      },
    ],
  },
  {
    id: 'lorentz-force',
    title: 'Lorentzkraft',
    icon: Magnet,
    description: 'Vektorielle Kraft auf Ladungen und stromdurchflossene Leiter.',
    lessons: [
      { id: 'magnetfeld', label: 'Magnetfeld' },
      { id: 'lorentzkraft', label: 'Lorentzkraft' },
    ],
    formulas: [
      {
        formula: 'F⃗ = q · (v⃗ × B⃗)',
        meaning:
          'Vektorielle Lorentzkraft auf ein bewegtes Teilchen. Das Kreuzprodukt legt bei positiver Ladung die Richtung fest; bei negativer Ladung zeigt F entgegengesetzt zu v⃗ × B⃗.',
        units: 'F in N, q in C, v in m/s, B in T.',
        trap: 'Die Rechte-Hand-Regel zuerst für v⃗ × B⃗ anwenden und danach das Vorzeichen von q berücksichtigen.',
      },
      {
        formula: '|F| = |q| · v · B · sin α',
        meaning:
          'Betrag der Lorentzkraft; α ist der Winkel zwischen Geschwindigkeit und magnetischer Flussdichte.',
        units: 'v in m/s, B in T, α in Grad oder Bogenmaß; F in N.',
        trap: 'Bei α = 0° oder 180° ist die Kraft null; bei α = 90° ist ihr Betrag für feste v und B maximal.',
      },
      {
        formula: 'F = I · L · B · sin α',
        meaning:
          'Kraft auf einen geraden, stromdurchflossenen Leiter in einem homogenen Magnetfeld; L ist die Leiterlänge im Feld.',
        units: 'I in A, L in m, B in T, F in N.',
        trap: 'α ist hier der Winkel zwischen Stromrichtung (Leiter) und B, nicht automatisch der Winkel von v und B.',
      },
    ],
  },
  {
    id: 'circular-helix',
    title: 'Kreisbahn / Helix',
    icon: Orbit,
    description: 'Senkrechte und parallele Geschwindigkeitsanteile in einem Magnetfeld.',
    lessons: [{ id: 'kreisbahn', label: 'Lektion öffnen' }],
    formulas: [
      {
        formula: 'r = m · v⊥ / (|q| · B)',
        meaning:
          'Radius der Kreisbahn bei senkrechtem Geschwindigkeitsanteil und konstantem, homogenem Magnetfeld.',
        units: 'm in kg, v⊥ in m/s, |q| in C, B in T, r in m.',
        trap: 'Nur die zur Feldrichtung senkrechte Geschwindigkeit in den Zähler einsetzen; bei verdoppeltem B halbiert sich r.',
      },
      {
        formula: 'T = 2π · m / (|q| · B)',
        meaning:
          'Umlaufzeit für eine Kreisbahn im nichtrelativistischen Modell; bei festem Teilchen und festem B ist sie unabhängig von der Geschwindigkeit.',
        units: 'm in kg, |q| in C, B in T, T in s.',
        trap: 'Nicht r oder v mit in die Umlaufzeitformel mischen; bei verdoppeltem B halbiert sich auch T.',
      },
      {
        formula: 'h = v∥ · T',
        meaning:
          'Steigung (Pitch) einer Helix: Der parallele Geschwindigkeitsanteil bleibt unverändert, während die senkrechte Komponente einen Kreis bewegt.',
        units: 'v∥ in m/s, T in s, h in m.',
        trap: 'Für r den senkrechten und für h den parallelen Anteil verwenden; bei v parallel zu B gibt es keinen Kreis.',
      },
    ],
  },
  {
    id: 'specific-charge',
    title: 'Spezifische Ladung e/m',
    icon: Gauge,
    description: 'Bestimmung des Verhältnisses von Ladung und Masse aus Bahnradius und Spannung.',
    lessons: [{ id: 'spezifische-ladung', label: 'Lektion öffnen' }],
    formulas: [
      {
        formula: '|q|/m = 2U/(B² · r²)',
        meaning:
          'Spezifische Ladung aus Beschleunigungsspannung U und Kreisbahnradius r, für Teilchen, die aus der Ruhe beschleunigt und anschließend senkrecht in B eingehen.',
        units: '|q|/m in C/kg, U in V, B in T, r in m.',
        trap: 'r unbedingt von mm in m umrechnen; das Ergebnis ist der positive Betrag |q|/m.',
      },
    ],
  },
  {
    id: 'applications-measurement',
    title: 'Anwendungen / Messung',
    icon: FlaskConical,
    description: 'Filter, Hall-Effekt und die Millikan-Versuchsauswertung.',
    lessons: [
      { id: 'anwendungen', label: 'Anwendungen' },
      { id: 'experimente', label: 'Experimente' },
    ],
    formulas: [
      {
        formula: 'v = E/B',
        meaning:
          'Geschwindigkeit im Geschwindigkeitsfilter, wenn elektrische und magnetische Kraft für senkrechte Felder gleich groß und entgegengesetzt sind.',
        units: 'E in V/m, B in T, v in m/s.',
        trap: 'Nur Teilchen mit genau dieser Geschwindigkeit bleiben unabgelenkt; E und B müssen die Filtergeometrie erfüllen.',
      },
      {
        formula: '|U_H| = I·B/(n · |q| · d)',
        meaning:
          'Betrag der Hall-Spannung für einen Leiter mit Ladungsträgerdichte n; d ist die Dicke in Richtung des Magnetfelds.',
        units: 'I in A, B in T, n in m⁻³, |q| in C, d in m, U_H in V.',
        trap: 'n ist eine Volumenladungszahldichte, nicht die Ladung eines einzelnen Teilchens; das Vorzeichen der Hall-Spannung hängt von den Ladungsträgern ab.',
      },
      {
        formula: '|q| = m·g·d/U',
        meaning:
          'Ladungsbetrag an einem schwebenden, geladenen Tropfen im Millikan-Versuch, wenn die elektrische Kraft das Gewicht ausgleicht.',
        units: 'm in kg, g in m/s², d in m, U in V, |q| in C.',
        trap: 'Die Spannung muss den Feldabstand d und die passende Polarität haben; die Schwerkraft wird mit der Masse des Tropfens berechnet.',
      },
    ],
  },
];

function FormulaCard({ formula, meaning, units, trap }) {
  return (
    <article className="formula-book-card">
      <code className="formula-book-formula">{formula}</code>
      <dl className="formula-book-details">
        <div>
          <dt>Bedeutung</dt>
          <dd>{meaning}</dd>
        </div>
        <div>
          <dt>SI-Einheiten</dt>
          <dd>{units}</dd>
        </div>
        <div className="formula-book-trap">
          <dt>
            <Lightbulb size={15} aria-hidden="true" /> Typische Falle
          </dt>
          <dd>{trap}</dd>
        </div>
      </dl>
    </article>
  );
}

export default function FormulaBook({ onOpenLesson }) {
  const titleId = useId();

  const printFormulas = () => {
    if (typeof window !== 'undefined') window.print();
  };

  return (
    <section className="formula-book" aria-labelledby={titleId}>
      <header className="formula-book-header">
        <div>
          <span className="formula-book-eyebrow">
            <BookOpen size={16} aria-hidden="true" /> FORMELBUCH · PHYSIK
          </span>
          <h2 id={titleId}>Formeln sicher nachvollziehen</h2>
          <p>
            Die wichtigsten Zusammenhänge für Elektrisches Feld, Magnetfeld und Messmethoden – mit Einheiten,
            Annahmen und den häufigsten Fehlerquellen.
          </p>
        </div>
        <button className="formula-book-print" type="button" onClick={printFormulas}>
          <Printer size={18} aria-hidden="true" /> Formeln drucken
        </button>
      </header>

      <section className="formula-book-constants" aria-label="Physikalische Konstanten">
        <div className="formula-book-section-label">
          <span>Konstanten</span>
          <small>Werte aus dem Physikmodul</small>
        </div>
        <div className="formula-book-constant-grid">
          {CONSTANTS.map((constant) => (
            <div className="formula-book-constant" key={constant.symbol}>
              <strong>{constant.symbol}</strong>
              <span>{constant.name}</span>
              <code>{constant.value}</code>
            </div>
          ))}
        </div>
      </section>

      <div className="formula-book-categories">
        {CATEGORIES.map((category) => {
          const Icon = category.icon;
          return (
            <section className="formula-book-category" key={category.id} aria-labelledby={`${titleId}-${category.id}`}>
              <header className="formula-book-category-header">
                <span className="formula-book-category-icon"><Icon size={23} aria-hidden="true" /></span>
                <div>
                  <h3 id={`${titleId}-${category.id}`}>{category.title}</h3>
                  <p>{category.description}</p>
                </div>
              </header>

              <div className="formula-book-grid">
                {category.formulas.map((item) => (
                  <FormulaCard key={item.formula} {...item} />
                ))}
              </div>

              <div className="formula-book-lessons" aria-label={`Lektionen zu ${category.title}`}>
                {category.lessons.map((lesson) => (
                  <button
                    type="button"
                    key={lesson.id}
                    onClick={() => onOpenLesson?.(lesson.id)}
                  >
                    {lesson.label} <ArrowRight size={15} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <footer className="formula-book-note">
        <Lightbulb size={17} aria-hidden="true" />
        <p>
          Hinweis: Die genannten Formeln setzen die jeweils angegebenen idealisierten Bedingungen voraus.
          Prüfe vor dem Einsetzen insbesondere Vorzeichen, Winkel und SI-Einheiten.
        </p>
      </footer>
    </section>
  );
}
