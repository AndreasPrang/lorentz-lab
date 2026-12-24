import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import {
  PARTICLES,
  calculateElectricMotion,
  calculatePhysics,
  formatLength,
  formatSci,
  formatTime,
  numberFormat,
} from './physics.js';
import { RangeControl } from './courseUI.jsx';

const ARROW_COLORS = {
  velocity: '#173c35',
  force: '#d56f55',
  field: '#318b91',
};

function SvgArrowDefs({ id }) {
  return (
    <defs>
      <marker id={`${id}-velocity`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill={ARROW_COLORS.velocity} />
      </marker>
      <marker id={`${id}-force`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill={ARROW_COLORS.force} />
      </marker>
      <marker id={`${id}-field`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill={ARROW_COLORS.field} />
      </marker>
    </defs>
  );
}

export function FoundationsExplorer() {
  const [active, setActive] = useState('field');
  const items = [
    { id: 'charge', symbol: 'q', title: 'Ladung', text: 'Sie sagt aus, ob ein Teilchen elektrisch positiv oder negativ geladen ist.', color: '#d8ef9f' },
    { id: 'motion', symbol: 'v', title: 'Geschwindigkeit', text: 'Sie beschreibt Richtung und Schnelligkeit der Bewegung eines Teilchens.', color: '#dce8f5' },
    { id: 'force', symbol: 'F', title: 'Kraft', text: 'Eine Kraft kann die Bewegung verändern: schneller, langsamer oder in eine andere Richtung.', color: '#f7ded4' },
    { id: 'field', symbol: 'E / B', title: 'Feld', text: 'Ein Feld beschreibt einen Raum, in dem Kräfte auf geladenes Material wirken können – auch ohne Berührung.', color: '#d8eeee' },
  ];
  const current = items.find((item) => item.id === active);

  return (
    <div className="course-visual foundations-visual">
      <div className="visual-stage foundations-stage">
        <svg viewBox="0 0 560 280" role="img" aria-label="Schematische Darstellung von Ladung, Bewegung, Kraft und Feld">
          <SvgArrowDefs id="foundations" />
          {[70, 140, 210].map((y) => (
            <g key={y} className={active === 'field' ? 'diagram-highlight' : 'diagram-muted'}>
              <line x1="45" y1={y} x2="515" y2={y} stroke={ARROW_COLORS.field} strokeWidth="2" strokeDasharray="6 8" markerEnd="url(#foundations-field)" />
            </g>
          ))}
          <circle cx="280" cy="140" r="35" fill={active === 'charge' ? '#d8ef9f' : '#ffffff'} stroke="#173c35" strokeWidth="2" />
          <text x="280" y="149" textAnchor="middle" className="svg-particle-label">q</text>
          <g className={active === 'motion' ? 'diagram-highlight' : 'diagram-muted'}>
            <line x1="325" y1="140" x2="440" y2="140" stroke={ARROW_COLORS.velocity} strokeWidth="4" markerEnd="url(#foundations-velocity)" />
            <text x="390" y="122" textAnchor="middle" className="svg-arrow-label">v</text>
          </g>
          <g className={active === 'force' ? 'diagram-highlight' : 'diagram-muted'}>
            <line x1="280" y1="100" x2="280" y2="35" stroke={ARROW_COLORS.force} strokeWidth="4" markerEnd="url(#foundations-force)" />
            <text x="300" y="58" className="svg-arrow-label force">F</text>
          </g>
        </svg>
      </div>
      <div className="foundation-selector" aria-label="Begriff auswählen">
        {items.map((item) => (
          <button type="button" key={item.id} className={active === item.id ? 'selected' : ''} onClick={() => setActive(item.id)} aria-pressed={active === item.id}>
            <span style={{ background: item.color }}>{item.symbol}</span>
            {item.title}
          </button>
        ))}
      </div>
      <p className="visual-explanation" aria-live="polite"><strong>{current.title}:</strong> {current.text}</p>
    </div>
  );
}

export function ElectricFieldLab() {
  const [voltage, setVoltage] = useState(100);
  const [distanceCm, setDistanceCm] = useState(2);
  const [chargeSign, setChargeSign] = useState(1);
  const distance = distanceCm / 100;
  const fieldStrength = voltage / distance;
  const force = Math.abs(PARTICLES.electron.charge) * fieldStrength;
  const particleKey = chargeSign > 0 ? 'proton' : 'electron';
  const motion = calculateElectricMotion({ particleKey, mode: 'longitudinal', voltage, distance });
  const forceRight = chargeSign > 0;

  return (
    <div className="course-visual electric-lab">
      <div className="visual-stage electric-stage">
        <svg viewBox="0 0 560 280" role="img" aria-label="Positiv und negativ geladene Platte mit Feldpfeilen und Kraft auf ein Teilchen">
          <SvgArrowDefs id="electric" />
          <rect x="65" y="45" width="18" height="190" rx="5" fill="#e6a895" />
          <rect x="477" y="45" width="18" height="190" rx="5" fill="#8fb9d2" />
          <text x="74" y="35" textAnchor="middle" className="svg-plate-label">+</text>
          <text x="486" y="35" textAnchor="middle" className="svg-plate-label">−</text>
          {[80, 140, 200].map((y) => (
            <line key={y} x1="115" y1={y} x2="445" y2={y} stroke={ARROW_COLORS.field} strokeWidth="2.5" markerEnd="url(#electric-field)" />
          ))}
          <circle cx="280" cy="140" r="25" fill={chargeSign > 0 ? '#d8ef9f' : '#f7ded4'} stroke="#173c35" strokeWidth="2" />
          <text x="280" y="148" textAnchor="middle" className="svg-particle-label">{chargeSign > 0 ? '+' : '−'}</text>
          <line
            x1={forceRight ? 310 : 250}
            y1="140"
            x2={forceRight ? 405 : 155}
            y2="140"
            stroke={ARROW_COLORS.force}
            strokeWidth="4"
            markerEnd="url(#electric-force)"
          />
          <text x="280" y="105" textAnchor="middle" className="svg-arrow-label force">F</text>
        </svg>
      </div>
      <div className="visual-controls">
        <RangeControl label="Spannung" symbol="U" value={voltage} min={20} max={300} step={10} display={`${voltage} V`} onChange={setVoltage} />
        <RangeControl label="Plattenabstand" symbol="d" value={distanceCm} min={1} max={5} step={0.5} display={`${numberFormat(distanceCm, 1)} cm`} onChange={setDistanceCm} />
      </div>
      <div className="visual-control-footer">
        <span>Ladung des Teilchens</span>
        <div className="course-segmented">
          <button type="button" className={chargeSign > 0 ? 'selected' : ''} onClick={() => setChargeSign(1)} aria-pressed={chargeSign > 0}>positiv +</button>
          <button type="button" className={chargeSign < 0 ? 'selected' : ''} onClick={() => setChargeSign(-1)} aria-pressed={chargeSign < 0}>negativ −</button>
        </div>
      </div>
      <div className="visual-readouts">
        <div><span>Feldstärke E = U/d</span><strong>{formatSci(fieldStrength, 2, 'V/m')}</strong></div>
        <div><span>Kraftbetrag |F| = e·E</span><strong>{formatSci(force, 2, 'N')}</strong></div>
        <div><span>Endgeschwindigkeit aus Ruhe</span><strong>{motion.valid ? formatSci(motion.finalSpeed, 2, 'm/s') : '—'}</strong></div>
      </div>
      <p className="visual-caption">Der Pfeil für F zeigt bei negativer Ladung entgegen dem Feld. Die Endgeschwindigkeit nutzt die Energieformel und wird später in Lektion 6 benötigt.</p>
    </div>
  );
}

export function MagneticDirectionLab() {
  const [fieldDirection, setFieldDirection] = useState(-1);
  const [chargeSign, setChargeSign] = useState(1);
  const forceUp = -chargeSign * fieldDirection > 0;

  return (
    <div className="course-visual magnetic-lab">
      <div className="visual-stage magnetic-stage">
        <svg viewBox="0 0 560 300" role="img" aria-label="Bewegtes Teilchen im Magnetfeld mit Kraftpfeil">
          <SvgArrowDefs id="magnetic" />
          <rect x="35" y="30" width="490" height="230" rx="18" fill="#edf5f3" />
          {[75, 145, 215].map((y) => [90, 180, 270, 360, 450].map((x) => (
            <g key={`${x}-${y}`} transform={`translate(${x} ${y})`} className="magnetic-field-symbol">
              {fieldDirection === -1 ? (
                <><circle r="10" /><path d="M-5,-5 L5,5 M-5,5 L5,-5" /></>
              ) : (
                <><circle r="10" /><circle r="3" className="field-dot" /></>
              )}
            </g>
          )))}
          <circle cx="280" cy="145" r="24" fill={chargeSign > 0 ? '#d8ef9f' : '#f7ded4'} stroke="#173c35" strokeWidth="2" />
          <text x="280" y="153" textAnchor="middle" className="svg-particle-label">{chargeSign > 0 ? '+' : '−'}</text>
          <line x1="305" y1="145" x2="420" y2="145" stroke={ARROW_COLORS.velocity} strokeWidth="4" markerEnd="url(#magnetic-velocity)" />
          <text x="365" y="125" textAnchor="middle" className="svg-arrow-label">v</text>
          <line
            x1="245"
            y1={forceUp ? 115 : 175}
            x2="245"
            y2={forceUp ? 45 : 250}
            stroke={ARROW_COLORS.force}
            strokeWidth="4"
            markerEnd="url(#magnetic-force)"
          />
          <text x="225" y={forceUp ? 65 : 230} textAnchor="end" className="svg-arrow-label force">F</text>
        </svg>
      </div>
      <div className="visual-control-footer magnetic-controls">
        <div className="course-segmented">
          <button type="button" className={fieldDirection === -1 ? 'selected' : ''} onClick={() => setFieldDirection(-1)} aria-pressed={fieldDirection === -1}>⊗ B in die Tafel</button>
          <button type="button" className={fieldDirection === 1 ? 'selected' : ''} onClick={() => setFieldDirection(1)} aria-pressed={fieldDirection === 1}>⊙ B aus der Tafel</button>
        </div>
        <div className="course-segmented">
          <button type="button" className={chargeSign > 0 ? 'selected' : ''} onClick={() => setChargeSign(1)} aria-pressed={chargeSign > 0}>positiv +</button>
          <button type="button" className={chargeSign < 0 ? 'selected' : ''} onClick={() => setChargeSign(-1)} aria-pressed={chargeSign < 0}>negativ −</button>
        </div>
      </div>
      <p className="visual-caption">So sieht die Kraft für die gezeichnete Bewegung aus: <strong>{forceUp ? 'nach oben' : 'nach unten'}</strong>. Verändere Feld oder Ladung und beobachte, wann sich der Pfeil umkehrt.</p>
    </div>
  );
}

const polarPoint = (cx, cy, radius, angleDegrees) => {
  const angle = (angleDegrees * Math.PI) / 180;
  return { x: cx + radius * Math.cos(angle), y: cy - radius * Math.sin(angle) };
};

export function LorentzAngleLab() {
  const [angle, setAngle] = useState(90);
  const [chargeSign, setChargeSign] = useState(-1);
  const speed = 2e6;
  const magneticField = 0.5;
  const elementaryCharge = Math.abs(PARTICLES.electron.charge);
  const force = elementaryCharge * speed * magneticField * Math.sin((angle * Math.PI) / 180);
  const origin = { x: 175, y: 155 };
  const velocityEnd = polarPoint(origin.x, origin.y, 125, angle);
  const arcStart = polarPoint(origin.x, origin.y, 42, 0);
  const arcEnd = polarPoint(origin.x, origin.y, 42, angle);
  const isParallel = angle === 0 || angle === 180;
  const isPerpendicular = angle === 90;

  let motionText = 'Die Geschwindigkeit hat beide Komponenten: Die Bahn wird eine Helix.';
  if (isParallel) motionText = 'v und B sind parallel oder antiparallel. Es wirkt keine magnetische Kraft.';
  if (isPerpendicular) motionText = 'Die Kraft ist maximal. Bei senkrechtem Eintritt entsteht ein Kreis.';

  return (
    <div className="course-visual angle-lab">
      <div className="angle-lab-grid">
        <div className="visual-stage angle-stage">
          <svg viewBox="0 0 360 300" role="img" aria-label={`Winkel zwischen Geschwindigkeit und Magnetfeld: ${angle} Grad`}>
            <SvgArrowDefs id="angle" />
            <line x1={origin.x} y1={origin.y} x2="320" y2={origin.y} stroke={ARROW_COLORS.field} strokeWidth="4" markerEnd="url(#angle-field)" />
            <text x="310" y="135" textAnchor="end" className="svg-arrow-label field">B</text>
            <line x1={origin.x} y1={origin.y} x2={velocityEnd.x} y2={velocityEnd.y} stroke={ARROW_COLORS.velocity} strokeWidth="4" markerEnd="url(#angle-velocity)" />
            <text x={velocityEnd.x} y={velocityEnd.y - 12} textAnchor="middle" className="svg-arrow-label">v</text>
            <path d={`M ${arcStart.x} ${arcStart.y} A 42 42 0 0 0 ${arcEnd.x} ${arcEnd.y}`} fill="none" stroke="#d56f55" strokeWidth="2.5" />
            <circle cx={origin.x} cy={origin.y} r="7" fill="#173c35" />
            <text x="205" y="190" className="svg-angle-label">α = {angle}°</text>
          </svg>
        </div>
        <div className="angle-result-panel">
          <span>Kraftbetrag für v = 2 × 10⁶ m/s und B = 0,5 T</span>
          <strong>|F| = {formatSci(force, 3, 'N')}</strong>
          <div><span>sin(α)</span><b>{numberFormat(Math.sin((angle * Math.PI) / 180), 3)}</b></div>
          <p>{motionText}</p>
        </div>
      </div>
      <RangeControl label="Winkel zwischen v und B" symbol="α" value={angle} min={0} max={180} step={5} display={`${angle}°`} onChange={setAngle} />
      <div className="visual-control-footer">
        <span>Vorzeichen der Ladung</span>
        <div className="course-segmented">
          <button type="button" className={chargeSign > 0 ? 'selected' : ''} onClick={() => setChargeSign(1)} aria-pressed={chargeSign > 0}>positiv +</button>
          <button type="button" className={chargeSign < 0 ? 'selected' : ''} onClick={() => setChargeSign(-1)} aria-pressed={chargeSign < 0}>negativ −</button>
        </div>
      </div>
      <p className="visual-caption">Der Betrag hängt nur von |q| ab. Bei negativer Ladung zeigt die Kraft entgegengesetzt zu v × B.</p>
    </div>
  );
}

export function HelixDiagram() {
  return (
    <svg className="helix-diagram" viewBox="0 0 600 220" role="img" aria-label="Helix als Überlagerung aus Kreisbewegung und geradliniger Bewegung">
      <defs>
        <marker id="helix-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#173c35" /></marker>
      </defs>
      <line x1="45" y1="110" x2="555" y2="110" stroke="#9fb5aa" strokeDasharray="6 7" />
      {[120, 240, 360, 480].map((x) => <ellipse key={x} cx={x} cy="110" rx="24" ry="62" fill="none" stroke="#b8cec3" strokeWidth="2" />)}
      <path d="M40 172 C70 172 75 48 120 48 S170 172 240 172 S290 48 360 48 S410 172 480 172 S530 48 560 48" fill="none" stroke="#3f7463" strokeWidth="5" strokeLinecap="round" />
      <line x1="65" y1="195" x2="260" y2="195" stroke="#173c35" strokeWidth="3" markerEnd="url(#helix-arrow)" />
      <text x="160" y="214" textAnchor="middle" className="svg-arrow-label">v parallel: unverändert</text>
      <text x="300" y="28" textAnchor="middle" className="svg-caption-label">Kreisbewegung + geradlinige Bewegung = Helix</text>
    </svg>
  );
}

export function CircleMotionLab() {
  const [particleKey, setParticleKey] = useState('electron');
  const [speed, setSpeed] = useState(2);
  const [magneticField, setMagneticField] = useState(0.5);
  const [running, setRunning] = useState(() => (
    typeof window === 'undefined' || !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  ));
  const [phase, setPhase] = useState(0);
  const physics = calculatePhysics({ particleKey, speed: speed * 1e6, magneticField, angle: 90 });
  const direction = physics.chargeSign > 0 ? 1 : -1;

  useEffect(() => {
    if (!running) return undefined;
    let animationFrame;
    let previous = performance.now();
    const animate = (now) => {
      const delta = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      setPhase((current) => current + direction * delta * (Math.PI * 2 / 3));
      animationFrame = requestAnimationFrame(animate);
    };
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [running, direction]);

  const visualRadius = Math.min(115, Math.max(38, 38 * Math.sqrt(physics.radius / 0.001)));
  const center = { x: 180, y: 155 };
  const particle = {
    x: center.x + visualRadius * Math.cos(phase),
    y: center.y - visualRadius * Math.sin(phase),
  };
  const velocity = {
    x: -Math.sin(phase) * direction,
    y: -Math.cos(phase) * direction,
  };
  const inward = { x: -Math.cos(phase), y: Math.sin(phase) };

  return (
    <div className="course-visual circle-lab">
      <div className="circle-lab-grid">
        <div className="visual-stage circle-stage">
          <svg viewBox="0 0 360 310" role="img" aria-label="Animierte Kreisbahn eines geladenen Teilchens im Magnetfeld">
            <SvgArrowDefs id="circle" />
            <defs>
              <pattern id="circle-crosses" width="42" height="42" patternUnits="userSpaceOnUse">
                <path d="M17 17 L25 25 M17 25 L25 17" stroke="#b7d4cc" strokeWidth="1.5" />
              </pattern>
            </defs>
            <rect x="10" y="10" width="340" height="290" rx="18" fill="#f0f6f3" />
            <rect x="10" y="10" width="340" height="290" rx="18" fill="url(#circle-crosses)" opacity=".65" />
            <circle cx={center.x} cy={center.y} r={visualRadius} fill="none" stroke="#6f9687" strokeWidth="3" strokeDasharray="5 5" />
            <line x1={particle.x} y1={particle.y} x2={particle.x + velocity.x * 34} y2={particle.y + velocity.y * 34} stroke={ARROW_COLORS.velocity} strokeWidth="3" markerEnd="url(#circle-velocity)" />
            <line x1={particle.x} y1={particle.y} x2={particle.x + inward.x * 36} y2={particle.y + inward.y * 36} stroke={ARROW_COLORS.force} strokeWidth="3" markerEnd="url(#circle-force)" />
            <circle cx={particle.x} cy={particle.y} r="10" fill={physics.chargeSign > 0 ? '#d8ef9f' : '#f7ded4'} stroke="#173c35" strokeWidth="2" />
            <text x="22" y="34" className="svg-caption-label">B zeigt in die Tafel (⊗)</text>
          </svg>
        </div>
        <div className="circle-readouts">
          <span>Live-Werte · SI-Einheiten</span>
          <div><small>Bahnradius r</small><strong>{formatLength(physics.radius)}</strong></div>
          <div><small>Umlaufzeit T</small><strong>{formatTime(physics.period)}</strong></div>
          <div><small>Kraftbetrag |F|</small><strong>{formatSci(physics.force, 2, 'N')}</strong></div>
          <p>Die Zeichnung ist nicht maßstabsgetreu und die Zeit ist stark verlangsamt. Maßgeblich sind die berechneten Werte.</p>
        </div>
      </div>
      <div className="circle-controls">
        <div className="course-segmented particle-selector">
          {Object.values(PARTICLES).map((particleItem) => (
            <button type="button" key={particleItem.key} className={particleKey === particleItem.key ? 'selected' : ''} onClick={() => setParticleKey(particleItem.key)} aria-pressed={particleKey === particleItem.key}>
              {particleItem.symbol} {particleItem.name}
            </button>
          ))}
        </div>
        <RangeControl label="Geschwindigkeit" symbol="v" value={speed} min={0.5} max={8} step={0.5} display={`${numberFormat(speed, 1)} × 10⁶ m/s`} onChange={setSpeed} />
        <RangeControl label="Magnetfeldstärke" symbol="B" value={magneticField} min={0.1} max={2} step={0.05} display={`${numberFormat(magneticField, 2)} T`} onChange={setMagneticField} />
      </div>
      <div className="simulation-toolbar">
        <button type="button" className="course-button course-button-secondary" onClick={() => setRunning((value) => !value)}>
          {running ? <Pause size={16} /> : <Play size={16} />} {running ? 'Pause' : 'Abspielen'}
        </button>
        <button type="button" className="text-button" onClick={() => { setPhase(0); setSpeed(2); setMagneticField(0.5); setParticleKey('electron'); }}><RotateCcw size={15} /> Zurücksetzen</button>
      </div>
    </div>
  );
}
