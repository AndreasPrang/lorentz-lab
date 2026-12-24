import React, { useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  FlaskConical,
  Gauge,
  RotateCcw,
} from 'lucide-react';
import {
  CircleMotionLab,
  HelixDiagram,
} from '../courseVisuals.jsx';
import {
  ContentSection,
  FormulaBlock,
  InfoCallout,
  KnowledgeCheck,
  LessonHeader,
  NumberField,
  WorkedExample,
  parseNumber,
} from '../courseUI.jsx';
import {
  PARTICLES,
  calculatePhysics,
  calculateSpecificCharge,
  formatSci,
  numberFormat,
} from '../physics.js';

export function CircleMotionLesson({ onMastered, mastered, onOpenLab }) {
  return (
    <>
      <LessonHeader
        lesson={{ phase: 'Lorentzkraft', number: 5, duration: 18 }}
        goals={[
          'Die Lorentzkraft als Zentripetalkraft einordnen',
          'r und T aus der Herleitung nachvollziehen statt nur auswendig zu lernen',
          'Kreisbahn und Helix als Überlagerung von Bewegungen erklären',
        ]}
      />
      <ContentSection eyebrow="BEOBACHTEN & VORHERSAGEN" title="Die Kraft lenkt – sie bremst nicht">
        <p className="course-lead">
          Bei senkrechtem Eintritt steht die Lorentzkraft immer senkrecht zur Geschwindigkeit und zeigt zur Bahnmitte.
          Sie ändert deshalb nur die Bewegungsrichtung, nicht den Geschwindigkeitsbetrag. Die Animation zeigt diese Idee in Zeitlupe.
        </p>
        <CircleMotionLab />
        <button type="button" className="course-text-button lab-link" onClick={onOpenLab}>
          Optional: vollständiges 3D-Labor öffnen <ExternalLink size={15} />
        </button>
      </ContentSection>
      <ContentSection eyebrow="HERLEITUNG IN VIER SCHRITTEN" title="Von der Kraft zur Bahngleichung">
        <div className="derivation-steps-course">
          <article><span>1</span><div><h3>Benötigte Zentripetalkraft</h3><p>Für eine Kreisbahn mit Radius r und konstanter Geschwindigkeit v wird eine nach innen gerichtete Kraft benötigt:</p><FormulaBlock label="ZENTRIPETALKRAFT">F<sub>z</sub> = m · v² / r</FormulaBlock></div></article>
          <article><span>2</span><div><h3>Die Lorentzkraft liefert sie</h3><p>Bei senkrechtem Eintritt ist sin(α) = 1, also |F| = |q|vB.</p><FormulaBlock label="LORENTZKRAFT">|q| · v · B = m · v² / r</FormulaBlock></div></article>
          <article><span>3</span><div><h3>Nach dem Radius auflösen</h3><p>Eine Seite durch v kürzen und nach r umstellen:</p><FormulaBlock label="BAHNRADIUS">r = m · v / (|q| · B)</FormulaBlock></div></article>
          <article><span>4</span><div><h3>Umlaufzeit aus dem Kreisumfang</h3><p>Der Teilchenweg pro Umlauf ist 2πr. Mit T = Weg/geschwindigkeit folgt:</p><FormulaBlock label="UMLAUFZEIT">T = 2πr/v = 2πm/(|q|B)</FormulaBlock></div></article>
        </div>
        <InfoCallout title="Aha-Effekt zur Umlaufzeit">
          <p>In T = 2πm/(|q|B) kürzt sich v heraus. Bei festem Teilchen und festem B ist die klassische Umlaufzeit also unabhängig von der Geschwindigkeit – der Radius ändert sich dagegen mit v.</p>
        </InfoCallout>
      </ContentSection>
      <ContentSection eyebrow="ERWEITERUNG" title="Schiefer Eintritt: Die Helix">
        <p className="course-lead">Bei einem Winkel außer 0° und 90° zerlegst du v in eine senkrechte und eine parallele Komponente:</p>
        <FormulaBlock label="ZERLEGUNG">v⊥ = v · sin(α)<br />v∥ = v · cos(α)</FormulaBlock>
        <HelixDiagram />
        <div className="course-text-columns">
          <p>Die senkrechte Komponente erzeugt den Kreisanteil. Die parallele Komponente bleibt unverändert und schiebt das Teilchen entlang des Feldes weiter.</p>
          <p>Die Steigung pro Umlauf ist daher h = v∥ · T. Bei α = 0° oder 180° gibt es keinen Kreisanteil und keine magnetische Kraft.</p>
        </div>
      </ContentSection>
      <KnowledgeCheck
        id="check-kreisbahn"
        mastered={mastered}
        onMastered={onMastered}
        question="Bei sonst unveränderten klassischen Bedingungen wird B verdoppelt. Was geschieht mit r und T?"
        options={[
          'r und T werden jeweils halbiert.',
          'r verdoppelt sich, T bleibt gleich.',
          'r bleibt gleich, T wird halbiert.',
          'r und T verdoppeln sich.',
        ]}
        correct={0}
        hint="Schaue in beiden Formeln nach dem Exponenten von B. r = mv/(|q|B) und T = 2πm/(|q|B) enthalten B jeweils im Nenner in der ersten Potenz."
        explanation="Beide Größen sind proportional zu 1/B. Eine Verdopplung von B halbiert daher Radius und Umlaufzeit."
      />
    </>
  );
}

function SpecificChargeCalculator() {
  const [voltage, setVoltage] = useState('2000');
  const [magneticField, setMagneticField] = useState('0.05');
  const [radiusMm, setRadiusMm] = useState('3.02');
  const u = parseNumber(voltage);
  const b = parseNumber(magneticField);
  const rMm = parseNumber(radiusMm);
  const valid = u > 0 && b > 0 && rMm > 0;
  const result = valid ? calculateSpecificCharge(u, b, rMm / 1000) : NaN;
  const reference = Math.abs(PARTICLES.electron.charge) / PARTICLES.electron.mass;
  const deviation = Number.isFinite(result) && result > 0 ? ((result - reference) / reference) * 100 : NaN;

  return (
    <div className="course-calculator">
      <div className="calculator-heading"><span>INTERAKTIVER RECHNER</span><h3>e/m aus Messwerten bestimmen</h3></div>
      <p>Trage eigene Werte ein. Der Radius wird automatisch von Millimetern in Meter umgerechnet.</p>
      <div className="course-number-grid three-columns">
        <NumberField label="Spannung U" unit="V" value={voltage} onChange={setVoltage} />
        <NumberField label="Magnetfeld B" unit="T" value={magneticField} onChange={setMagneticField} />
        <NumberField label="Radius r" unit="mm" value={radiusMm} onChange={setRadiusMm} hint="Wird intern in m umgerechnet" />
      </div>
      {!valid && <p className="course-error" role="alert">Bitte U, B und r als positive Zahlen eingeben.</p>}
      <div className="calculator-result" aria-live="polite">
        <span>Berechnete spezifische Ladung</span>
        <strong>{Number.isFinite(result) && result > 0 ? formatSci(result, 3, 'C/kg') : '—'}</strong>
        {Number.isFinite(deviation) && <small>Abweichung vom Elektron-Referenzwert: {numberFormat(deviation, 2)} %</small>}
      </div>
    </div>
  );
}

export function SpecificChargeLesson({ onMastered, mastered }) {
  return (
    <>
      <LessonHeader
        lesson={{ phase: 'Lorentzkraft', number: 6, duration: 15 }}
        goals={[
          'Die beiden Teilschritte U → v und v → r verbinden',
          'e/m = 2U/(B²r²) sicher anwenden und Einheiten umrechnen',
          'Den klassischen Modellbereich einordnen',
        ]}
      />
      <ContentSection eyebrow="DAS GROSSE BILD" title="Zwei Experimente in einem Ablauf">
        <p className="course-lead">
          Zuerst werden Elektronen durch eine Spannung U beschleunigt. Danach lenkt ein Magnetfeld B sie auf einen Kreis mit Radius r.
          Aus den drei messbaren Größen U, B und r lässt sich das Verhältnis von Ladung zu Masse bestimmen.
        </p>
        <div className="process-chain">
          <article><span>1</span><strong>Beschleunigen</strong><p>|q|U = ½mv²</p></article>
          <ArrowRight size={20} />
          <article><span>2</span><strong>Ablenken</strong><p>r = mv/(|q|B)</p></article>
          <ArrowRight size={20} />
          <article><span>3</span><strong>Auswerten</strong><p>|q|/m = 2U/(B²r²)</p></article>
        </div>
      </ContentSection>
      <ContentSection eyebrow="HERLEITUNG" title="Warum steht das so in der Formel?">
        <ol className="solution-steps large-steps">
          <li><strong>Energie:</strong> Die Beschleunigungsspannung liefert |q|U = ½mv². Also v = √(2|q|U/m).</li>
          <li><strong>Kreisbahn:</strong> Aus der Lorentzkraft folgt r = mv/(|q|B), also v = |q|Br/m.</li>
          <li><strong>Gleichsetzen und umstellen:</strong> Die beiden Ausdrücke für v ergeben nach Quadrieren und Umformen |q|/m = 2U/(B²r²).</li>
        </ol>
        <FormulaBlock label="SPEZIFISCHE LADUNG">|q| / m = 2U / (B² · r²)</FormulaBlock>
      </ContentSection>
      <SpecificChargeCalculator />
      <WorkedExample title="Umgekehrt: Radius aus dem bekannten e/m-Wert">
        <p>Für Elektronen gilt e/m ≈ 1,7588 × 10¹¹ C/kg. Mit U = 2000 V und B = 0,050 T soll der Radius berechnet werden.</p>
        <FormulaBlock label="NACH r UMGESTELLT">r = √(2U / ((e/m) · B²))</FormulaBlock>
        <p>r ≈ 3,02 × 10⁻³ m = 3,02 mm.</p>
      </WorkedExample>
      <details className="course-details">
        <summary>Grenze des klassischen Modells: Relativistische Geschwindigkeiten</summary>
        <div>
          <p>Die Herleitungen oben verwenden klassische Mechanik. Bei sehr hohen Geschwindigkeiten nahe der Lichtgeschwindigkeit c ist die relativistische Massenzunahme mit dem Gammafaktor zu berücksichtigen:</p>
          <FormulaBlock label="MODELLGRENZE">γ = 1 / √(1 − v²/c²)</FormulaBlock>
          <p>Für die üblichen Schulversuche ist die klassische Näherung meist ausreichend. In einer Prüfung solltest du die Modellannahme benennen, wenn sie relevant ist.</p>
        </div>
      </details>
      <KnowledgeCheck
        id="check-spezifische-ladung"
        mastered={mastered}
        onMastered={onMastered}
        question="Der Radius wird in Millimetern gemessen und mit 3,02 mm angegeben. Was musst du für die Formel tun?"
        options={[
          'Mit 3,02 weiterrechnen, weil die Einheit egal ist.',
          'Durch 1000 teilen: r = 0,00302 m.',
          'Mit 1000 multiplizieren: r = 3020 m.',
          'Zuerst in Zentimeter umrechnen und dort stehen lassen.',
        ]}
        correct={1}
        hint="In der SI-Formel steht r in Metern. Ein Millimeter sind 0,001 Meter."
        explanation="3,02 mm · 0,001 m/mm = 0,00302 m. Nur mit SI-Einheiten liefert die Formel das richtige Ergebnis in C/kg."
      />
    </>
  );
}

function VelocityFilterCalculator() {
  const [electricField, setElectricField] = useState('200000');
  const [magneticField, setMagneticField] = useState('0.1');
  const e = parseNumber(electricField);
  const b = parseNumber(magneticField);
  const valid = e > 0 && b > 0;
  const speed = valid ? e / b : NaN;

  return (
    <div className="course-calculator compact-calculator">
      <div className="course-number-grid two-columns">
        <NumberField label="Elektrische Feldstärke E" unit="V/m" value={electricField} onChange={setElectricField} />
        <NumberField label="Magnetfeld B" unit="T" value={magneticField} onChange={setMagneticField} />
      </div>
      {!valid && <p className="course-error" role="alert">Bitte E und B als positive Zahlen eingeben.</p>}
      <div className="calculator-result" aria-live="polite">
        <span>Geschwindigkeit für geradlinigen Durchgang</span>
        <strong>{Number.isFinite(speed) && speed > 0 ? formatSci(speed, 2, 'm/s') : '—'}</strong>
      </div>
    </div>
  );
}

function HallVoltageCalculator() {
  const [current, setCurrent] = useState('1');
  const [magneticField, setMagneticField] = useState('0.5');
  const [density, setDensity] = useState('1e22');
  const [thickness, setThickness] = useState('0.001');
  const values = [current, magneticField, density, thickness].map(parseNumber);
  const valid = values.every((value) => value > 0);
  const voltage = valid
    ? (values[0] * values[1]) / (values[2] * Math.abs(PARTICLES.electron.charge) * values[3])
    : NaN;

  return (
    <div className="course-calculator compact-calculator">
      <div className="course-number-grid two-columns">
        <NumberField label="Strom I" unit="A" value={current} onChange={setCurrent} />
        <NumberField label="Magnetfeld B" unit="T" value={magneticField} onChange={setMagneticField} />
        <NumberField label="Ladungsträgerdichte n" unit="m⁻³" value={density} onChange={setDensity} />
        <NumberField label="Dicke d" unit="m" value={thickness} onChange={setThickness} />
      </div>
      {!valid && <p className="course-error" role="alert">Bitte alle vier Werte als positive Zahlen eingeben.</p>}
      <div className="calculator-result" aria-live="polite">
        <span>Hallspannungsbetrag |U_H|</span>
        <strong>{Number.isFinite(voltage) && voltage >= 0 ? formatSci(voltage, 3, 'V') : '—'}</strong>
      </div>
      <p className="calculator-footnote">Der Rechner bestimmt nur den Betrag mit |q| = e. Das Vorzeichen hängt von Ladungsträgerart und Feldrichtungen ab.</p>
    </div>
  );
}

export function ApplicationsLesson({ onMastered, mastered }) {
  const [active, setActive] = useState('filter');
  const tabs = [
    { id: 'filter', label: 'Geschwindigkeitsfilter' },
    { id: 'mass', label: 'Massenspektrometer' },
    { id: 'hall', label: 'Hall-Effekt' },
  ];

  return (
    <>
      <LessonHeader
        lesson={{ phase: 'Praxis & Prüfung', number: 7, duration: 15 }}
        goals={[
          'Drei Anwendungen auf bereits gelernte Prinzipien zurückführen',
          'Die Filterbedingung v = E/B herleiten und anwenden',
          'Beim Hall-Effekt Betrag und Vorzeichen unterscheiden',
        ]}
      />
      <ContentSection eyebrow="TRANSFER" title="Nicht auswendig lernen – Prinzipien wiedererkennen">
        <p className="course-lead">Wähle eine Anwendung. In jeder Karte steht zuerst das Prinzip, dann die Rechnung und zuletzt der technische Nutzen.</p>
        <div className="application-tabs" role="tablist" aria-label="Anwendungen">
          {tabs.map((tab) => (
            <button type="button" role="tab" aria-selected={active === tab.id} className={active === tab.id ? 'selected' : ''} key={tab.id} onClick={() => setActive(tab.id)}>{tab.label}</button>
          ))}
        </div>
        <div className="application-panel" role="tabpanel">
          {active === 'filter' && (
            <>
              <h3>Nur eine bestimmte Geschwindigkeit fliegt geradeaus</h3>
              <p>E und B stehen senkrecht zueinander und senkrecht zur Flugrichtung. Die elektrische Kraft qE und die magnetische Kraft qvB zeigen entgegengesetzt. Für geradlinige Bewegung müssen sie sich aufheben:</p>
              <FormulaBlock label="KRAFTGLEICHGEWICHT">q · E = q · v · B<br /><strong>v = E / B</strong></FormulaBlock>
              <VelocityFilterCalculator />
              <InfoCallout title="Technischer Nutzen">
                <p>Der Filter selektiert Teilchen einer bestimmten Geschwindigkeit. Erst danach kann ein Massenspektrometer sie nach ihrem Massen-Ladungs-Verhältnis trennen.</p>
              </InfoCallout>
            </>
          )}
          {active === 'mass' && (
            <>
              <h3>Unterschiedliche Teilchen landen an unterschiedlichen Orten</h3>
              <ol className="solution-steps large-steps">
                <li><strong>Filter:</strong> Nur Teilchen mit v = E/B passieren ohne Ablenkung.</li>
                <li><strong>Ablenken:</strong> Ein weiteres Magnetfeld erzeugt die Kreisbahn r = mv/(|q|B).</li>
                <li><strong>Messen:</strong> Bei festem v und q hängt r direkt von m ab. Der Detektorort verrät daher das Massen-Ladungs-Verhältnis.</li>
              </ol>
              <FormulaBlock label="TRENNUNG">r = m · v / (|q| · B)</FormulaBlock>
              <InfoCallout title="Technischer Nutzen">
                <p>Massenspektrometer identifizieren Isotope und Spurenstoffe. Dieselbe Grundbeziehung steckt auch in der e/m-Bestimmung.</p>
              </InfoCallout>
            </>
          )}
          {active === 'hall' && (
            <>
              <h3>Ladungsträger werden seitlich zur Seite gedrängt</h3>
              <p>Ein Strom in einem Leiter besteht aus bewegten Ladungsträgern. Ein senkrecht dazu stehendes Magnetfeld lenkt sie seitlich ab. An den Seiten des Leiters sammelt sich Ladung und eine querliegende Hallspannung U_H entsteht.</p>
              <FormulaBlock label="HALLSPANNUNG · BETRAG">|U_H| = I · B / (n · |q| · d)</FormulaBlock>
              <HallVoltageCalculator />
              <InfoCallout title="Vorzeichen beachten">
                <p>Die Vorzeichenauswertung kann Aufschluss über die Ladungsträgerart geben. Der obige Rechner berechnet bewusst nur den Betrag.</p>
              </InfoCallout>
            </>
          )}
        </div>
      </ContentSection>
      <KnowledgeCheck
        id="check-anwendungen"
        mastered={mastered}
        onMastered={onMastered}
        question="Welche Bedingung sorgt im Geschwindigkeitsfilter für geradlinige Bewegung?"
        options={[
          'Die elektrische und magnetische Kraft heben sich auf.',
          'Das Magnetfeld wird so groß, dass die Teilchen stehen bleiben.',
          'Die elektrische Feldstärke wird null.',
          'Beide Kräfte zeigen in dieselbe Richtung.',
        ]}
        correct={0}
        hint="Geradeaus bedeutet: Die resultierende Kraft auf das Teilchen ist null. Dazu müssen die beiden entgegengesetzten Kräfte gleich groß sein."
        explanation="Bei qE = qvB heben sich die Kräfte auf. Aus dieser Kraftbedingung folgt v = E/B; andere Geschwindigkeiten werden seitlich abgelenkt."
      />
    </>
  );
}

function MeasurementLab() {
  const [voltage, setVoltage] = useState('2000');
  const [magneticField, setMagneticField] = useState('0.05');
  const [radii, setRadii] = useState(['2.90', '3.00', '3.10']);
  const u = parseNumber(voltage);
  const b = parseNumber(magneticField);
  const radiusValues = radii.map(parseNumber);
  const valid = u > 0 && b > 0 && radiusValues.every((value) => value > 0);
  const results = valid ? radiusValues.map((radiusMm) => calculateSpecificCharge(u, b, radiusMm / 1000)) : [];
  let mean = NaN;
  let deviation = NaN;
  let relativeSingle = NaN;
  let relativeMean = NaN;

  if (valid && results.every((value) => Number.isFinite(value) && value > 0)) {
    mean = results.reduce((sum, value) => sum + value, 0) / results.length;
    deviation = Math.sqrt(results.reduce((sum, value) => sum + (value - mean) ** 2, 0) / (results.length - 1));
    relativeSingle = (deviation / Math.abs(mean)) * 100;
    relativeMean = ((deviation / Math.sqrt(results.length)) / Math.abs(mean)) * 100;
  }

  const resultsValid = valid && Number.isFinite(mean) && mean > 0;
  const updateRadius = (index, value) => setRadii((current) => current.map((item, itemIndex) => itemIndex === index ? value : item));

  return (
    <div className="course-calculator measurement-lab-course">
      <div className="calculator-heading"><span>MESSWERTAUSWERTUNG</span><h3>Drei Radien selbst auswerten</h3></div>
      <p><strong>Beispielwerte, keine echte Messreihe:</strong> U = 2000 V und B = 0,05 T. Ändere die Werte, um den Rechenweg zu üben.</p>
      <div className="course-number-grid measurement-input-grid">
        <NumberField label="Spannung U" unit="V" value={voltage} onChange={setVoltage} />
        <NumberField label="Magnetfeld B" unit="T" value={magneticField} onChange={setMagneticField} />
        {radii.map((radius, index) => <NumberField key={index} label={`Radius r${index + 1}`} unit="mm" value={radius} onChange={(value) => updateRadius(index, value)} />)}
      </div>
      {!resultsValid && <p className="course-error" role="alert">Bitte U, B und alle drei Radien als positive Zahlen eingeben.</p>}
      {resultsValid && (
        <>
          <div className="measurement-table-wrap">
            <table className="course-table">
              <caption>Einzelwerte – der Radius wurde von mm in m umgerechnet</caption>
              <thead><tr><th scope="col">Messwert</th><th scope="col">Radius / mm</th><th scope="col">e/m / (C/kg)</th></tr></thead>
              <tbody>{results.map((result, index) => <tr key={index}><td>r{index + 1}</td><td>{numberFormat(radiusValues[index], 2)}</td><td>{formatSci(result, 3)}</td></tr>)}</tbody>
            </table>
          </div>
          <div className="measurement-stats-course">
            <div><span>Mittelwert x̄</span><strong>{formatSci(mean, 3, 'C/kg')}</strong></div>
            <div><span>Stichprobenstandardabweichung s</span><strong>{formatSci(deviation, 3, 'C/kg')}</strong></div>
            <div><span>relative Streuung einer Einzelmessung</span><strong>{numberFormat(relativeSingle, 2)} %</strong></div>
            <div><span>relative Standardunsicherheit des Mittelwerts</span><strong>{numberFormat(relativeMean, 2)} %</strong></div>
          </div>
          <p className="calculator-footnote">Für den Mittelwert wird die Streuung mit dem Faktor 1/√n verrechnet. Systematische Einflüsse aus U, B und r müssen zusätzlich im Messprotokoll diskutiert werden.</p>
        </>
      )}
      <button type="button" className="course-button course-button-secondary" onClick={() => { setVoltage('2000'); setMagneticField('0.05'); setRadii(['2.90', '3.00', '3.10']); }}><RotateCcw size={15} /> Beispielwerte zurücksetzen</button>
    </div>
  );
}

export function ExperimentsLesson({ onMastered, mastered }) {
  return (
    <>
      <LessonHeader
        lesson={{ phase: 'Praxis & Prüfung', number: 8, duration: 18 }}
        goals={[
          'Versuchsaufbau, Durchführung und Auswertung zusammenbringen',
          'Den stromdurchflossenen Leiter mit F = ILB sin(α) berechnen',
          'Mittelwert und Unsicherheit einer Messreihe korrekt unterscheiden',
        ]}
      />
      <ContentSection eyebrow="REALITÄT STATT NUR SIMULATION" title="Drei Experimente als Lernbausteine">
        <p className="course-lead">Ein digitales Modell ersetzt keine reale Messung. Bereite jeden Versuch so vor: Material → Durchführung → Messwerte → Auswertung und Fehlerbetrachtung.</p>
        <div className="experiment-accordions">
          <details open>
            <summary><FlaskConical size={19} /><span>Fadenstrahlröhre zur e/m-Bestimmung</span></summary>
            <div>
              <p><strong>Material:</strong> Fadenstrahlröhre, Elektronenkanone, Helmholtzspulen, kalibrierte Stromquelle und Skala.</p>
              <ol><li>Elektronen mit bekannter Spannung U beschleunigen und B über den Spulenstrom einstellen.</li><li>Bahnradien für mehrere Feldstärken ablesen und wiederholen.</li><li>Für jeden Messwert e/m = 2U/(B²r²) berechnen und Mittelwert sowie Streuung auswerten.</li></ol>
            </div>
          </details>
          <details>
            <summary><Gauge size={19} /><span>Stromdurchflossener Leiter im Magnetfeld</span></summary>
            <div>
              <p><strong>Kraft auf einen stromdurchflossenen Leiter:</strong></p>
              <FormulaBlock label="LEITER IM MAGNETFELD">F = I · L · B · sin(α)</FormulaBlock>
              <p>Leiter und Feld so ausrichten, dass der Winkel α bekannt ist. Strom und Feldstärke verändern, Kraft mit einem geeigneten Sensor messen und Richtung sowie Vorzeichen notieren.</p>
            </div>
          </details>
          <details>
            <summary><FlaskConical size={19} /><span>Millikan-Versuch: Schwebefall</span></summary>
            <div>
              <p>Im elektrischen Gleichgewicht halten sich elektrische Kraft und Gravitation die Waage:</p>
              <FormulaBlock label="SCHWEBEFALL">|q| · E = m · g und E = U/d<br /><strong>|q| = m · g · d / U</strong></FormulaBlock>
              <p>Ein Öltröpfchen wird zwischen den Platten eingefangen und bei Bedarf zum Schweben gebracht. Aus Masse, Plattenabstand und Spannung folgt die Ladung; Messreihen führen zur Elementarladung. Reale Tröpfchenversuche gehören nur in geeignete, betreute Arrangements.</p>
            </div>
          </details>
        </div>
      </ContentSection>
      <MeasurementLab />
      <KnowledgeCheck
        id="check-experimente"
        mastered={mastered}
        onMastered={onMastered}
        question="Du hast n unabhängige Wiederholungsmessungen. Welche relative Standardunsicherheit beschreibt den Mittelwert?"
        options={[
          's/|x̄| · 100 %, immer ohne weiteren Faktor.',
          '(s/√n)/|x̄| · 100 %.',
          's·n/|x̄| · 100 %.',
          'Es gibt keine Unsicherheit, wenn der Mittelwert berechnet wurde.',
        ]}
        correct={1}
        hint="Die relative Streuung einer einzelnen Messung ist s/|x̄|. Für den Mittelwert kommt der Faktor 1/√n hinzu."
        explanation="Die relative Standardunsicherheit des Mittelwerts beträgt (s/√n)/|x̄| · 100 %. Systematische Einflüsse müssen zusätzlich betrachtet werden."
      />
    </>
  );
}
