import React, { useEffect, useRef, useState } from 'react';
import {
  Gauge,
  Lightbulb,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import LorentzScene from './LorentzScene.jsx';
import {
  PARTICLES,
  calculatePhysics,
  formatLength,
  formatSci,
  formatTime,
  numberFormat,
} from './physics.js';

function RangeControl({ label, symbol, value, min, max, step, onChange, display, limitFormatter }) {
  const progress = ((value - min) / (max - min)) * 100;
  const formatLimit = limitFormatter ?? ((limit) => numberFormat(limit, step < 0.1 ? 2 : 0));
  return (
    <label className="range-control">
      <span className="range-heading">
        <span><b>{symbol}</b>{label}</span>
        <output>{display}</output>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{ '--range-fill': `${progress}%` }}
        aria-label={label}
      />
      <span className="range-limits"><span>{formatLimit(min)}</span><span>{formatLimit(max)}</span></span>
    </label>
  );
}

export default function PhysicsLab({
  particleKey,
  onParticleChange,
  speed,
  onSpeedChange,
  magneticField,
  onMagneticFieldChange,
  angle,
  onAngleChange,
  fieldDirection,
  onFieldDirectionChange,
  reverseCharge,
  onReverseChargeChange,
}) {
  const [running, setRunning] = useState(true);
  const [restartSignal, setRestartSignal] = useState(0);
  const [cameraResetSignal, setCameraResetSignal] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const sceneFrameRef = useRef(null);
  const physics = calculatePhysics({ particleKey, speed, magneticField, angle, reverseCharge });

  useEffect(() => {
    const onFullscreenChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const restartSimulation = () => {
    setRestartSignal((value) => value + 1);
    setRunning(true);
  };

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await sceneFrameRef.current?.requestFullscreen();
    } catch {
      // Embedded browsers may disable fullscreen; the simulation remains usable.
    }
  };

  const fieldName = fieldDirection === -1 ? 'in die Tafel' : 'aus der Tafel';
  const fieldSymbol = fieldDirection === -1 ? '⊗' : '⊙';
  const isCircle = physics.hasMagneticForce && Math.abs(physics.cosAlpha) < 1e-8;
  const observation = !physics.hasMagneticForce
    ? magneticField < 0.00001
      ? 'B = 0: Das Teilchen fliegt geradeaus. Die Lorentzkraft ist null.'
      : `α = ${angle}°: v ist parallel oder antiparallel zu B. Die Kraft ist null, die Bewegung bleibt geradlinig.`
    : isCircle
      ? `Die senkrechte Komponente erzeugt eine Kreisbahn. Der Kraftpfeil zeigt immer zur Bahnmitte; die Ablenkung erfolgt ${-physics.chargeSign * fieldDirection > 0 ? 'nach oben' : 'nach unten'}.`
      : `Die Bewegung ist eine Helix: v⊥ erzeugt die Kreisbewegung, v∥ bleibt erhalten. Die Steigung pro Umlauf beträgt |h| = ${formatLength(Math.abs(physics.pitch))}.`;

  return (
    <section className="lab-section page-width" id="simulation">
      <div className="section-heading lab-heading">
        <div><span className="eyebrow">01 / QUANTITATIV EXPERIMENTIEREN</span><h2>Das Labor: Werte rechnen. Bahn verstehen.</h2></div>
        <span className="model-badge"><Gauge size={15} /> SI-Werte · Bahn automatisch skaliert</span>
      </div>

      <div className="lab-shell">
        <div className="lab-topbar">
          <div className="lab-title"><span className={`status-dot ${running ? '' : 'paused'}`} /><div><strong>{physics.particle.name} im homogenen Magnetfeld</strong><span>{running ? 'Simulation läuft' : 'Simulation pausiert'} · klassisches Modell</span></div></div>
          <div className="lab-actions"><button onClick={restartSimulation} title="Simulation zurücksetzen"><RotateCcw size={17} /><span>Zurücksetzen</span></button></div>
        </div>

        <div className="lab-grid">
          <div className="scene-column">
            <div className={`scene-frame ${isFullscreen ? 'is-fullscreen' : ''}`} ref={sceneFrameRef}>
              <LorentzScene
                particleKey={particleKey}
                speed={speed}
                magneticField={magneticField}
                angle={angle}
                fieldDirection={fieldDirection}
                reverseCharge={reverseCharge}
                running={running}
                resetSignal={cameraResetSignal}
                restartSignal={restartSignal}
              />
              <div className="scene-topline">
                <span className="live-badge"><i /> LIVE · 3D</span>
                <button className="icon-button camera-button" onClick={toggleFullscreen} title={isFullscreen ? 'Fullscreen verlassen' : 'Fullscreen'} aria-label={isFullscreen ? 'Fullscreen verlassen' : 'Fullscreen'}>{isFullscreen ? <Minimize2 size={17} /> : <Maximize2 size={17} />}</button>
              </div>
              <div className="scene-field-badge"><span>B</span><strong>{fieldSymbol}</strong> {fieldName}<span className="scene-angle">α = {angle}°</span></div>
              <button className="icon-button reset-camera" onClick={() => setCameraResetSignal((value) => value + 1)} title="Kamera zurücksetzen" aria-label="Kamera zurücksetzen"><RotateCcw size={16} /></button>
              <div className="scene-legend">
                <span><i className="legend-v" /> v</span>
                <span><i className="legend-f" /> F<sub>L</sub></span>
                <span><i className="legend-b" /> v∥ / B</span>
              </div>
              <span className="scene-hint">Ziehen zum Drehen · Scrollen zum Zoomen</span>
            </div>
            <div className="observation-bar" aria-live="polite">
              <Lightbulb size={20} />
              <div><strong>Beobachtung & Deutung</strong><p>{observation}</p></div>
              <span className="observation-tag">{!physics.hasMagneticForce ? 'GERADLINIG' : isCircle ? 'KREISBAHN' : 'HELIX'}</span>
            </div>
            <div className="scale-note">Die Bahn wird zur besseren Darstellung skaliert. Maßgeblich für Rechnungen sind die SI-Werte im Panel.</div>
          </div>

          <aside className="control-panel quantitative-panel">
            <div className="panel-heading"><div><SlidersHorizontal size={17} /><h3>Quantitative Parameter</h3></div><span>SI</span></div>
            <div className="control-group">
              <label className="control-label">Teilchen</label>
              <div className="segmented-control particle-control">
                {Object.values(PARTICLES).map((particle) => (
                  <button key={particle.key} className={particleKey === particle.key ? 'selected' : ''} aria-pressed={particleKey === particle.key} onClick={() => onParticleChange(particle.key)}><span>{particle.symbol}</span> {particle.name}</button>
                ))}
              </div>
            </div>
            <div className="control-group">
              <label className="control-label">Ladungsmodell</label>
              <div className="segmented-control charge-control">
                <button className={!reverseCharge ? 'selected' : ''} aria-pressed={!reverseCharge} onClick={() => onReverseChargeChange(false)}>Standard-q</button>
                <button className={reverseCharge ? 'selected negative' : ''} aria-pressed={reverseCharge} onClick={() => onReverseChargeChange(true)}>q umkehren</button>
              </div>
            </div>
            <div className="control-group">
              <label className="control-label">Richtung des Magnetfelds</label>
              <div className="segmented-control field-control">
                <button className={fieldDirection === -1 ? 'selected' : ''} aria-pressed={fieldDirection === -1} onClick={() => onFieldDirectionChange(-1)}><b>⊗</b> in die Tafel</button>
                <button className={fieldDirection === 1 ? 'selected' : ''} aria-pressed={fieldDirection === 1} onClick={() => onFieldDirectionChange(1)}><b>⊙</b> aus der Tafel</button>
              </div>
            </div>
            <RangeControl label="Tempo des Teilchens" symbol="v" value={speed} min={100000} max={10000000} step={100000} onChange={onSpeedChange} display={formatSci(speed, 2, 'm/s')} limitFormatter={(value) => formatSci(value, 0)} />
            <RangeControl label="Flussdichte" symbol="B" value={magneticField} min={0} max={2} step={0.05} onChange={onMagneticFieldChange} display={`${numberFormat(magneticField, 2)} T`} />
            <RangeControl label="Eintrittwinkel zu B" symbol="α" value={angle} min={0} max={180} step={5} onChange={onAngleChange} display={`${angle}°`} limitFormatter={(value) => `${value}°`} />

            <div className="component-readout">
              <span>v⊥ <strong>{formatSci(physics.velocityPerpendicular, 2, 'm/s')}</strong></span>
              <span>v∥ <strong>{formatSci(Math.abs(physics.velocityParallel), 2, 'm/s')}</strong></span>
            </div>

            <div className="playback-row">
              <button className={`play-button ${running ? 'is-playing' : ''}`} onClick={() => setRunning((value) => !value)}>{running ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}{running ? 'Pause' : 'Weiter'}</button>
              <button className="reset-text-button" onClick={restartSimulation}><RotateCcw size={15} /> Neu starten</button>
            </div>

            <div className="readouts quantitative-readouts" aria-live="polite">
              <div><span>|F<sub>L</sub>|</span><strong>{formatSci(physics.force, 2, 'N')}</strong></div>
              <div><span>Bahnradius r</span><strong>{formatLength(physics.radius)}</strong></div>
              <div><span>Umlaufzeit T</span><strong>{formatTime(physics.period)}</strong></div>
              <div><span>spezifische Ladung |q|/m</span><strong>{formatSci(physics.specificCharge, 2, 'C/kg')}</strong></div>
            </div>
          </aside>
        </div>
      </div>

      <details className="calculation-details">
        <summary>Rechenweg mit den aktuellen Werten <span>Formeln & eingesetzt</span></summary>
        <div className="calculation-steps">
          <p><strong>1 · Zerlegen:</strong> v⊥ = v·sin(α) = {formatSci(physics.velocityPerpendicular, 3, 'm/s')}; v∥ = v·cos(α) = {formatSci(physics.velocityParallel, 3, 'm/s')}.</p>
          <p><strong>2 · Kraft:</strong> |F<sub>L</sub>| = |q|·v·B·sin(α) = {formatSci(physics.force, 3, 'N')}.</p>
          <p><strong>3 · Kreisbahn:</strong> r = m·v⊥/(|q|·B) = {formatLength(physics.radius)}; T = 2πm/(|q|·B) = {formatTime(physics.period)}.</p>
          <p><strong>4 · Helix:</strong> h = v∥·T = {Number.isFinite(physics.pitch) ? formatLength(Math.abs(physics.pitch)) : '—'} (Vorzeichen gibt die Richtung entlang B an).</p>
        </div>
      </details>
      <div className="lab-tip"><span><strong>Modellgrenze:</strong> Die Simulation verwendet klassische Mechanik. Relativistische Effekte werden separat im Herleitungsmodul behandelt.</span></div>
    </section>
  );
}
