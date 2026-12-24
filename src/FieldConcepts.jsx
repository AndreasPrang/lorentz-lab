import React, { useState } from 'react';
import { Orbit, Scale, Zap } from 'lucide-react';
import { PARTICLES, calculateElectricMotion, formatSci, numberFormat } from './physics.js';

function FieldCalculator() {
  const [mode, setMode] = useState('longitudinal');
  const [particleKey, setParticleKey] = useState('electron');
  const [voltage, setVoltage] = useState(100);
  const [distance, setDistance] = useState(0.02);
  const [length, setLength] = useState(0.05);
  const [initialSpeed, setInitialSpeed] = useState(1e6);
  const motion = calculateElectricMotion({ particleKey, mode, voltage, distance, length, initialSpeed });

  let result;
  if (!motion.valid) {
    result = 'Bitte positive Werte für Spannung, Abstand und – im Querfeld – Plattenlänge und Anfangsgeschwindigkeit eingeben.';
  } else if (mode === 'longitudinal') {
    result = (
      <>
        E = {formatSci(motion.fieldStrength, 3, 'V/m')} · a = {formatSci(motion.acceleration, 3, 'm/s²')}
        <strong>v = {formatSci(motion.finalSpeed, 3, 'm/s')} · t = {formatSci(motion.travelTime, 3, 's')}</strong>
      </>
    );
  } else {
    result = (
      <>
        t = {formatSci(motion.travelTime, 3, 's')} · y = {formatSci(motion.deflection, 3, 'm')}
        <strong>Austrittswinkel ≈ {numberFormat(motion.exitAngle, 2)}°</strong>
      </>
    );
  }

  return (
    <div className="field-calculator">
      <div className="segmented-control field-mode-control">
        <button className={mode === 'longitudinal' ? 'selected' : ''} aria-pressed={mode === 'longitudinal'} onClick={() => setMode('longitudinal')}>Längsfeld</button>
        <button className={mode === 'transverse' ? 'selected' : ''} aria-pressed={mode === 'transverse'} onClick={() => setMode('transverse')}>Querfeld</button>
      </div>
      <label className="number-field"><span>Teilchen</span><select value={particleKey} onChange={(event) => setParticleKey(event.target.value)}>{Object.values(PARTICLES).map((item) => <option key={item.key} value={item.key}>{item.name}</option>)}</select></label>
      <div className="calculator-fields">
        <label className="number-field"><span>{mode === 'longitudinal' ? 'Beschleunigungsspannung' : 'Plattenspannung'} U / V</span><input type="number" min="0" step="any" value={voltage} onChange={(event) => setVoltage(Number(event.target.value))} /></label>
        <label className="number-field"><span>Abstand d / m</span><input type="number" min="0" step="any" value={distance} onChange={(event) => setDistance(Number(event.target.value))} /></label>
        {mode === 'transverse' && <>
          <label className="number-field"><span>Plattenlänge L / m</span><input type="number" min="0" step="any" value={length} onChange={(event) => setLength(Number(event.target.value))} /></label>
          <label className="number-field"><span>Anfangsgeschwindigkeit v₀ / m/s</span><input type="number" min="0" step="any" value={initialSpeed} onChange={(event) => setInitialSpeed(Number(event.target.value))} /></label>
        </>}
      </div>
      <div className={`calculation-result ${!motion.valid ? 'measurement-error' : ''}`}>{result}</div>
      <p className="calculator-note">Die Rechnung zeigt Beträge. Die Ablenkungsrichtung hängt zusätzlich von den Vorzeichen von q und E ab.</p>
    </div>
  );
}

export default function FieldConceptsSection() {
  return (
    <section className="module-section page-width" id="felder">
      <div className="module-heading"><div><span className="eyebrow">02 / FELDKONZEPTE</span><h2>Elektrisch, magnetisch – und im Vergleich.</h2></div><p>Die Bewegung geladener Teilchen lässt sich mit einem einheitlichen Feldkonzept beschreiben.</p></div>
      <div className="field-comparison">
        <div><Scale size={20} /><h3>Gravitationsfeld</h3><p>F = m·g bzw. Newtonsches Gravitationsgesetz</p><span>Masse · immer anziehend · konservative Kraft</span></div>
        <div><Zap size={20} /><h3>Elektrisches Feld</h3><p>F = q·E</p><span>Ladung · Richtung abhängig vom Vorzeichen · Arbeit möglich</span></div>
        <div><Orbit size={20} /><h3>Magnetisches Feld</h3><p>F = q·v×B</p><span>Ladung in Bewegung · senkrecht zu v und B · keine Arbeit</span></div>
      </div>

      <div className="electric-grid">
        <article className="derivation-card">
          <span className="derivation-number">A</span><h3>Homogenes elektrisches Längsfeld</h3>
          <p>Das Teilchen wird entlang der Feldrichtung beschleunigt. Aus dem Energieansatz folgt für den Start aus Ruhe:</p>
          <div className="formula-block">½m·v² = |q|·U<br />a = qE/m · v = √(2|q|U/m)</div>
          <p>Die Vorzeichen von q und E bestimmen die Beschleunigungsrichtung; die Betragsrechnung zeigt den Geschwindigkeitsbetrag.</p>
        </article>
        <article className="derivation-card">
          <span className="derivation-number">B</span><h3>Homogenes elektrisches Querfeld</h3>
          <p>Die Bewegung ist eine Überlagerung aus gleichförmiger Bewegung in x-Richtung und gleichmäßig beschleunigter Bewegung in y-Richtung:</p>
          <div className="formula-block">x = v₀·t · y = qE/(2m)·t²</div>
          <p>Daraus entsteht eine Parabel. Der Austrittswinkel folgt aus tan(φ) = v_y/v₀.</p>
        </article>
      </div>
      <article className="rule-card">
        <span className="derivation-number">D</span>
        <h3>Rechte-Hand-Regel für positive Ladungen</h3>
        <div className="rule-steps">
          <span><b>v</b> Zeigefinger in Bewegungsrichtung</span>
          <span><b>B</b> Mittelfinger in Feldrichtung</span>
          <span><b>F</b> Daumen zeigt v × B</span>
        </div>
        <p>Bei negativer Ladung zeigt die Kraft entgegengesetzt. Ist v parallel oder antiparallel zu B, ist die Lorentzkraft null.</p>
      </article>
      <FieldCalculator />

      <article className="millikan-card">
        <div><span className="derivation-number">C</span><h3>Millikan-Versuch · Schwebefall</h3></div>
        <p>Im elektrischen Gleichgewicht zwischen elektrischer und Gravitationskraft gilt für ein schwebendes Öltröpfchen der Betrag |q|·E = m·g. Mit E = U/d folgt |q| = m·g·d/U.</p>
        <ol><li>Öltröpfchen in einem Kondensator einfangen und mit einem Mikroskop beobachten.</li><li>Spannung so einstellen, dass das Tröpfchen schwebt; Masse und Abstand bestimmen.</li><li>Ladung berechnen und aus Messreihen auf die Elementarladung schließen.</li></ol>
        <span className="example-badge">Reale Messung + Messunsicherheiten im Unterricht</span>
      </article>
    </section>
  );
}

