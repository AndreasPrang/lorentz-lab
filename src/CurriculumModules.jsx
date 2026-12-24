import React, { useState } from 'react';
import {
  Atom,
  BookOpen,
  Calculator,
  Check,
  Clock3,
  FlaskConical,
  Gauge,
  Lightbulb,
  Orbit,
  Printer,
  RotateCcw,
  Ruler,
  Target,
  Zap,
} from 'lucide-react';
import {
  PARTICLES,
  calculatePhysics,
  calculateSpecificCharge,
  formatLength,
  formatSci,
  formatTime,
  numberFormat,
} from './physics.js';

const sectionStyle = {
  paddingTop: '52px',
  paddingBottom: '52px',
  scrollMarginTop: '100px',
};

const cardStyle = {
  minWidth: 0,
  padding: '20px',
  border: '1px solid #dfe7e0',
  borderRadius: '14px',
  background: '#ffffff',
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
  gap: '16px',
  alignItems: 'start',
};

const formulaStyle = {
  margin: '14px 0',
  padding: '12px 13px',
  borderRadius: '8px',
  background: '#f2f6ef',
  color: '#29442f',
  fontFamily: "'Manrope', 'Segoe UI', sans-serif",
  fontSize: '16px',
  lineHeight: 1.5,
  overflowWrap: 'anywhere',
};

const fieldStyle = {
  display: 'grid',
  gap: '6px',
  minWidth: 0,
};

const inputStyle = {
  width: '100%',
  minHeight: '38px',
  padding: '8px 10px',
  border: '1px solid #dce5de',
  borderRadius: '7px',
  background: '#fbfcfa',
  color: '#17251f',
};

const smallTextStyle = {
  margin: 0,
  color: '#748178',
  fontSize: '11px',
  lineHeight: 1.55,
};

const cardTitleStyle = {
  margin: '14px 0 8px',
  fontFamily: "'Manrope', sans-serif",
  fontSize: '18px',
  lineHeight: 1.25,
  letterSpacing: '-.3px',
};

const resultBoxStyle = {
  display: 'grid',
  gap: '5px',
  marginTop: '16px',
  padding: '12px',
  borderRadius: '9px',
  background: '#f0f6eb',
  color: '#526a45',
};

const tableCellStyle = {
  padding: '12px',
  borderBottom: '1px solid #e5ebe6',
  verticalAlign: 'top',
  fontSize: '12px',
  lineHeight: 1.5,
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {description && (
        <p style={{ ...smallTextStyle, maxWidth: '540px', margin: 0 }}>{description}</p>
      )}
    </div>
  );
}

function Formula({ children }) {
  return <div className="formula-line" style={formulaStyle}>{children}</div>;
}

function NumberField({ label, value, onChange, unit, min = 0, max, step = 'any', hint }) {
  const accessibleLabel = `${label}${unit ? ` in ${unit}` : ''}`;
  return (
    <label className="number-field" style={fieldStyle}>
      <span style={{ color: '#42544a', fontSize: '12px', fontWeight: 600 }}>
        {label} {unit && <small style={{ color: '#819087', fontWeight: 400 }}>({unit})</small>}
      </span>
      <input
        type="number"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        min={min}
        max={max}
        step={step}
        inputMode="decimal"
        required
        aria-label={accessibleLabel}
        style={inputStyle}
      />
      {hint && <small style={{ ...smallTextStyle, fontSize: '10px' }}>{hint}</small>}
    </label>
  );
}

function ApplicationCard({ icon: Icon, label, title, children }) {
  return (
    <article className="application-card" style={cardStyle}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '11px' }}>
        <span
          className="application-icon"
          style={{
            width: '38px',
            height: '38px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flex: '0 0 auto',
            borderRadius: '10px',
            color: '#71965d',
            background: '#edf4e7',
          }}
        >
          <Icon size={20} />
        </span>
        <div>
          <span className="eyebrow" style={{ fontSize: '9px' }}>{label}</span>
          <h3 style={{ ...cardTitleStyle, margin: '5px 0 0' }}>{title}</h3>
        </div>
      </div>
      {children}
    </article>
  );
}

function parseNumber(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : NaN;
  if (typeof value !== 'string' || value.trim() === '') return NaN;
  const parsed = Number(value.trim().replace(',', '.'));
  return Number.isFinite(parsed) ? parsed : NaN;
}

function resolvePhysics(physics) {
  if (physics && typeof physics === 'object' && physics.particle && 'force' in physics) {
    return physics;
  }
  const options = physics && typeof physics === 'object' ? physics : {};
  return calculatePhysics(options);
}

export function DerivationSection({ physics }) {
  const live = resolvePhysics(physics);
  const angle = Number.isFinite(live.angle) ? numberFormat(live.angle, 0) : '90';
  const derivationCards = [
    {
      icon: Target,
      number: '01',
      title: 'Lorentzkraft als Kreuzprodukt',
      content: (
        <>
          <Formula><i>F</i> = q · <b>v × B</b></Formula>
          <Formula>|F| = |q| · v · B · sin α</Formula>
          <p style={smallTextStyle}>
            α ist der Winkel zwischen v und B. Das Kreuzprodukt legt die Richtung fest. Bei negativem q
            zeigt F entgegengesetzt zu v × B; bei v parallel zu B ist die Kraft null.
          </p>
        </>
      ),
    },
    {
      icon: Orbit,
      number: '02',
      title: 'Kreisbahn aus der Zentripetalkraft',
      content: (
        <>
          <Formula>|q| · v<sub>senkrecht</sub> · B = m · v<sub>senkrecht</sub>² / r</Formula>
          <Formula>r = m · v<sub>senkrecht</sub> / (|q| · B)</Formula>
          <p style={smallTextStyle}>
            Die senkrechte Geschwindigkeitskomponente erzeugt die Kreisbewegung; die magnetische
            Kraft liefert die notwendige Zentripetalkraft. Sie steht stets senkrecht zur Geschwindigkeit,
            verrichtet daher keine Arbeit und ändert weder den Geschwindigkeitsbetrag noch die kinetische Energie.
          </p>
        </>
      ),
    },
    {
      icon: Clock3,
      number: '03',
      title: 'Umlaufzeit und Steigung einer Helix',
      content: (
        <>
          <Formula>T = 2π · m / (|q| · B)</Formula>
          <Formula>h = v<sub>parallel</sub> · T</Formula>
          <p style={smallTextStyle}>
            Die Parallelkomponente bleibt unverändert. Im klassischen Modell hängt T bei
            festem q, m und B nicht von der Geschwindigkeit ab.
          </p>
        </>
      ),
    },
    {
      icon: Calculator,
      number: '04',
      title: 'Spezifische Ladung e/m bestimmen',
      content: (
        <>
          <Formula>eU = ½ · m · v²</Formula>
          <Formula>e/m = 2U / (B² · r²)</Formula>
          <p style={smallTextStyle}>
            Nach der Beschleunigung aus dem Stillstand durch U und der Ablenkung in B lassen sich
            aus U, B und r die spezifische Ladung bestimmen. Einsetzen erfolgt mit U in V, B in T und r in m.
          </p>
        </>
      ),
    },
    {
      icon: Atom,
      number: '05',
      title: 'Klassisch oder relativistisch?',
      content: (
        <>
          <Formula>γ = 1 / √(1 − v²/c²)</Formula>
          <p style={smallTextStyle}>
            Die obigen Herleitungen sind klassisch. Bei sehr hohen Geschwindigkeiten ist die
            relativistische Massenzunahme mit γ zu berücksichtigen; im Schul-Labor sind die
            klassischen Näherungen meist ausreichend genau.
          </p>
        </>
      ),
    },
  ];

  const liveValues = [
    ['Kraft |F|', formatSci(live.force, 2, 'N')],
    ['Radius r', formatLength(live.radius)],
    ['Umlaufzeit T', formatTime(live.period)],
    ['Steigung |h|', formatLength(Math.abs(live.pitch))],
  ];

  return (
    <section id="herleitung" className="module-section page-width" style={sectionStyle}>
      <SectionHeading
        eyebrow="03 / HERLEITUNG"
        title="Von der Kraft zur Bahngleichung"
        description="Fünf kurze Schritte verbinden das vektorielle Modell mit messbaren Größen."
      />
      <div className="derivation-grid" style={gridStyle}>
        {derivationCards.map(({ icon: Icon, number, title, content }) => (
          <article className="derivation-card" style={cardStyle} key={number}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span className="eyebrow" style={{ fontSize: '9px' }}>SCHRITT {number}</span>
              <Icon size={21} color="#789c62" />
            </div>
            <h3 style={cardTitleStyle}>{title}</h3>
            {content}
          </article>
        ))}
      </div>
      <aside
        className="live-values-box"
        aria-label="Aktuelle Werte aus dem Physikmodell"
        style={{ ...cardStyle, marginTop: '16px', background: '#f7faf5' }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px' }}>
          <strong style={{ fontSize: '13px' }}>Aktuelle Werte aus dem Physikmodell</strong>
          <span style={smallTextStyle}>
            {live.particle?.name ?? 'Teilchen'} · α = {angle}°
          </span>
        </div>
        <div
          className="live-value-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 145px), 1fr))',
            gap: '12px',
            marginTop: '14px',
          }}
        >
          {liveValues.map(([label, value]) => (
            <div key={label}>
              <span style={{ ...smallTextStyle, fontSize: '10px' }}>{label}</span>
              <strong style={{ display: 'block', marginTop: '4px', fontSize: '14px' }}>{value}</strong>
            </div>
          ))}
        </div>
      </aside>
    </section>
  );
}

const FILTER_LIMITS = {
  maxElectricField: 2e5,
  minMagneticField: 0.01,
  maxMagneticField: 1,
  minLabSpeed: 1e5,
  maxLabSpeed: 1e7,
};

function VelocityFilterCard({ onApplyVelocity }) {
  const [electricFieldInput, setElectricFieldInput] = useState('200000');
  const [magneticFieldInput, setMagneticFieldInput] = useState('0.1');
  const [applyMessage, setApplyMessage] = useState('');

  const electricField = parseNumber(electricFieldInput);
  const magneticField = parseNumber(magneticFieldInput);
  const positiveInputs =
    Number.isFinite(electricField) && electricField > 0 &&
    Number.isFinite(magneticField) && magneticField > 0;
  const inputsInLimits =
    positiveInputs &&
    electricField <= FILTER_LIMITS.maxElectricField &&
    magneticField >= FILTER_LIMITS.minMagneticField &&
    magneticField <= FILTER_LIMITS.maxMagneticField;
  const v = positiveInputs ? electricField / magneticField : NaN;
  const speedInLimits =
    Number.isFinite(v) &&
    v >= FILTER_LIMITS.minLabSpeed &&
    v <= FILTER_LIMITS.maxLabSpeed;
  const canApply = inputsInLimits && speedInLimits;

  let error = '';
  if (!positiveInputs) {
    error = 'Bitte E und B als positive, endliche Zahlen eingeben.';
  } else if (!inputsInLimits) {
    error = 'Laborbereich: 0 < E ≤ 2 × 10⁵ V/m und 0,01 ≤ B ≤ 1 T.';
  } else if (!speedInLimits) {
    error = `Die berechnete Geschwindigkeit muss im Laborbereich von ${formatSci(FILTER_LIMITS.minLabSpeed, 1, 'm/s')} bis ${formatSci(FILTER_LIMITS.maxLabSpeed, 1, 'm/s')} liegen.`;
  }

  const updateElectricField = (value) => {
    setElectricFieldInput(value);
    setApplyMessage('');
  };
  const updateMagneticField = (value) => {
    setMagneticFieldInput(value);
    setApplyMessage('');
  };
  const applyVelocity = () => {
    if (!canApply) return;
    if (typeof onApplyVelocity !== 'function') {
      setApplyMessage('Die Übermittlung an das Labor ist nicht verfügbar; die Werte wurden nicht übernommen.');
      return;
    }
    onApplyVelocity({ speed: v, magneticField });
    setApplyMessage(`Übernommen: v = ${formatSci(v, 2, 'm/s')}, B = ${numberFormat(magneticField, 3)} T.`);
  };

  return (
    <ApplicationCard icon={Zap} label="01 / GESCHWINDIGKEITSFILTER" title="Gerade durch E und B">
      <p style={{ ...smallTextStyle, marginTop: '15px' }}>
        Senkrecht zueinander sowie senkrecht zur Flugrichtung stehende elektrische und magnetische
        Felder können die Kräfte auf ein geladenes Teilchen ausgleichen:
        <strong> E = vB</strong>. Die Bedingung für eine geradlinige Bewegung
        mit konstanter Geschwindigkeit lautet v = E/B.
      </p>
      <div style={{ ...gridStyle, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 125px), 1fr))', marginTop: '15px' }}>
        <NumberField
          label="Elektrische Feldstärke E"
          unit="V/m"
          value={electricFieldInput}
          onChange={updateElectricField}
          min={0}
          max={FILTER_LIMITS.maxElectricField}
          hint="Maximum für dieses Labor: 2 × 10⁵ V/m"
        />
        <NumberField
          label="Magnetfeld B"
          unit="T"
          value={magneticFieldInput}
          onChange={updateMagneticField}
          min={FILTER_LIMITS.minMagneticField}
          max={FILTER_LIMITS.maxMagneticField}
          hint="Laborbereich: 0,01 bis 1 T"
        />
      </div>
      <Formula>v = E / B</Formula>
      <p style={{ ...smallTextStyle, marginTop: '10px' }}>
        Laborbereich der Simulation: 1 × 10⁵ bis 1 × 10⁷ m/s. Nur Werte in diesem Bereich werden übernommen.
      </p>
      <div className="application-result" style={resultBoxStyle} aria-live="polite">
        <span>Berechnete Geschwindigkeit</span>
        <output style={{ color: '#35533a', fontSize: '20px', fontWeight: 700 }}>
          {Number.isFinite(v) && v > 0 ? formatSci(v, 2, 'm/s') : '—'}
        </output>
      </div>
      {error && <p role="alert" style={{ ...smallTextStyle, color: '#a76551', marginTop: '10px' }}>{error}</p>}
      <button
        type="button"
        className="primary-button apply-velocity-button"
        onClick={applyVelocity}
        disabled={!canApply}
        style={{ alignSelf: 'start', minHeight: '42px', marginTop: '14px', opacity: canApply ? 1 : 0.55 }}
      >
        <Zap size={16} /> Werte ins Labor übernehmen
      </button>
      {applyMessage && <p role="status" style={{ ...smallTextStyle, color: '#56784a', marginTop: '10px' }}>{applyMessage}</p>}
      <p style={{ ...smallTextStyle, marginTop: '15px' }}>
        <strong>Technik:</strong> Der Filter wird in Teilchenbeschleunigern und Massenspektrometern
        genutzt, um eine bestimmte Geschwindigkeit auszuwählen.
      </p>
    </ApplicationCard>
  );
}

function SpecificChargeCalculator() {
  const [voltageInput, setVoltageInput] = useState('2000');
  const [magneticFieldInput, setMagneticFieldInput] = useState('0.05');
  const [radiusInput, setRadiusInput] = useState('3.0');

  const voltage = parseNumber(voltageInput);
  const magneticField = parseNumber(magneticFieldInput);
  const radiusMm = parseNumber(radiusInput);
  const valid =
    Number.isFinite(voltage) && voltage > 0 &&
    Number.isFinite(magneticField) && magneticField > 0 &&
    Number.isFinite(radiusMm) && radiusMm > 0;
  const specificCharge = valid
    ? calculateSpecificCharge(voltage, magneticField, radiusMm / 1000)
    : NaN;
  const electronReference = Math.abs(PARTICLES.electron.charge) / PARTICLES.electron.mass;
  const deviation = Number.isFinite(specificCharge) && specificCharge > 0
    ? ((specificCharge - electronReference) / electronReference) * 100
    : NaN;

  return (
    <ApplicationCard icon={Calculator} label="02 / MASSENSPEKTROMETRIE" title="e/m-Rechner">
      <p style={{ ...smallTextStyle, marginTop: '15px' }}>
        Geladene Teilchen werden durch U beschleunigt und in B auf eine Kreisbahn gelenkt.
        Aus dem Radius lässt sich die spezifische Ladung e/m bestimmen; in einem
        Massenspektrometer trennt diese Beziehung Ionen nach ihrem Massen-Ladungs-Verhältnis.
      </p>
      <div style={{ ...gridStyle, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 125px), 1fr))', marginTop: '15px' }}>
        <NumberField label="Spannung U" unit="V" value={voltageInput} onChange={setVoltageInput} />
        <NumberField label="Magnetfeld B" unit="T" value={magneticFieldInput} onChange={setMagneticFieldInput} />
        <NumberField
          label="Radius r"
          unit="mm"
          value={radiusInput}
          onChange={setRadiusInput}
          hint="Für die Formel in m umrechnen"
        />
      </div>
      <Formula>e/m = 2U / (B² · r²)</Formula>
      {!valid && <p role="alert" style={{ ...smallTextStyle, color: '#a76551' }}>Bitte U, B und r als positive Zahlen eingeben.</p>}
      <div className="application-result comparison-box" style={resultBoxStyle} aria-live="polite">
        <span>Berechneter Wert</span>
        <output style={{ color: '#35533a', fontSize: '19px', fontWeight: 700 }}>
          {Number.isFinite(specificCharge) && specificCharge > 0 ? formatSci(specificCharge, 3, 'C/kg') : '—'}
        </output>
        <span>Bekannter Elektron-Wert: {formatSci(electronReference, 3, 'C/kg')}</span>
        <strong style={{ fontSize: '12px' }}>
          {Number.isFinite(deviation) ? `Abweichung: ${numberFormat(deviation, 2)} %` : 'Abweichung: —'}
        </strong>
      </div>
      <p style={{ ...smallTextStyle, marginTop: '15px' }}>
        <strong>Technik:</strong> Massenspektrometer identifizieren Isotope und Spurenstoffe;
        bei Elektronen dient dieselbe Grundbeziehung der e/m-Bestimmung.
      </p>
    </ApplicationCard>
  );
}

function HallEffectCalculator() {
  const [currentInput, setCurrentInput] = useState('1');
  const [magneticFieldInput, setMagneticFieldInput] = useState('0.5');
  const [densityInput, setDensityInput] = useState('1e22');
  const [thicknessInput, setThicknessInput] = useState('0.001');

  const current = parseNumber(currentInput);
  const magneticField = parseNumber(magneticFieldInput);
  const density = parseNumber(densityInput);
  const thickness = parseNumber(thicknessInput);
  const elementaryCharge = Math.abs(PARTICLES.electron.charge);
  const valid =
    Number.isFinite(current) && current > 0 &&
    Number.isFinite(magneticField) && magneticField > 0 &&
    Number.isFinite(density) && density > 0 &&
    Number.isFinite(thickness) && thickness > 0;
  const hallVoltage = valid
    ? (current * magneticField) / (density * elementaryCharge * thickness)
    : NaN;
  const resultValid = Number.isFinite(hallVoltage) && hallVoltage >= 0;

  return (
    <ApplicationCard icon={Gauge} label="03 / HALL-EFFEKT" title="Hallspannung berechnen">
      <p style={{ ...smallTextStyle, marginTop: '15px' }}>
        Die magnetische Kraft lenkt die Ladungsträger im stromdurchflossenen Leiter seitlich ab.
        Die daraus entstehende Hallspannung ist proportional zu I und B und umgekehrt
        proportional zur Ladungsträgerdichte n und zur Dicke d.
      </p>
      <div style={{ ...gridStyle, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 125px), 1fr))', marginTop: '15px' }}>
        <NumberField label="Strom I" unit="A" value={currentInput} onChange={setCurrentInput} />
        <NumberField label="Magnetfeld B" unit="T" value={magneticFieldInput} onChange={setMagneticFieldInput} />
        <NumberField
          label="Ladungsträgerdichte n"
          unit="m⁻³"
          value={densityInput}
          onChange={setDensityInput}
          hint="Beispiel: 1 × 10²² m⁻³"
        />
        <NumberField label="Dicke d" unit="m" value={thicknessInput} onChange={setThicknessInput} />
      </div>
      <Formula>U<sub>H</sub> = I · B / (n · q · d)</Formula>
      <p style={{ ...smallTextStyle, fontSize: '10px' }}>
        Für den Betrag wird |q| = e eingesetzt. Das Vorzeichen der Hallspannung hängt von der
        Ladungsträgerart und den Feldrichtungen ab.
      </p>
      {!valid && <p role="alert" style={{ ...smallTextStyle, color: '#a76551' }}>Bitte I, B, n und d als positive Zahlen eingeben.</p>}
      <div className="application-result" style={resultBoxStyle} aria-live="polite">
        <span>Hallspannung |U_H|</span>
        <output style={{ color: '#35533a', fontSize: '20px', fontWeight: 700 }}>
          {resultValid ? formatSci(hallVoltage, 3, 'V') : '—'}
        </output>
      </div>
      <p style={{ ...smallTextStyle, marginTop: '15px' }}>
        <strong>Technik:</strong> Hall-Sensoren messen Magnetfelder und Ströme berührungsarm;
        die Vorzeichenauswertung hilft außerdem bei der Bestimmung von Ladungsträgern.
      </p>
    </ApplicationCard>
  );
}

export function ApplicationsSection({ onApplyVelocity }) {
  return (
    <section id="anwendungen" className="module-section page-width" style={sectionStyle}>
      <SectionHeading
        eyebrow="04 / ANWENDUNGEN"
        title="Drei Anwendungen, drei Rechnungen"
        description="Die Eingaben bleiben lokal; Ergebnisse und Grenzen werden unmittelbar zurückgemeldet."
      />
      <div className="application-grid" style={gridStyle}>
        <VelocityFilterCard onApplyVelocity={onApplyVelocity} />
        <SpecificChargeCalculator />
        <HallEffectCalculator />
      </div>
    </section>
  );
}

const experimentGuides = [
  {
    icon: FlaskConical,
    title: 'Fadenstrahlröhre zur e/m-Bestimmung',
    material: 'Fadenstrahlröhre mit Elektronenkanone, zwei Helmholtzspulen, kalibriertes Netzteil sowie Skala oder Messschiene.',
    steps: [
      'Elektronen durch eine bekannte Beschleunigungsspannung U beschleunigen und das Magnetfeld über die Spulen einstellen.',
      'Den Radius r der leuchtenden Bahn für mehrere Feldstärken ablesen und die Messwerte wiederholen.',
      'Die Spulenkonstante bestimmen und damit das Magnetfeld B aus dem Spulenstrom berechnen; die Messbedingungen dokumentieren.',
    ],
    evaluation: 'Für jeden Messwert e/m = 2U/(B²r²) berechnen, dann Mittelwert und Streuung auswerten und mit dem Literaturwert vergleichen.',
  },
  {
    icon: Gauge,
    title: 'Hall-Messung an einem Probenkörper',
    material: 'Hall-Sensor oder Halbleiterprobe, Stromquelle, Magnetspule oder Permanentmagnet, Voltmeter sowie Dicke und Materialeigenschaften.',
    steps: [
      'Den Strom I durch die Probe senden und B senkrecht zum Strom sowie zur gewünschten Hallspannungsrichtung ausrichten.',
      'Die Hallspannung U_H bei mehreren I- und B-Werten messen; Dicke d und Ladungsträgerdichte n dokumentieren.',
      'Nullpunkt, Polarität und Messreihenfolge kontrollieren, damit Nullpunktversatz und thermodynamische Effekte erkannt werden.',
    ],
    evaluation: 'U_H = IB/(nq d) anwenden oder U_H gegen I·B auftragen; bei bekannter Dicke lässt sich aus der Steigung das Produkt n·q bestimmen. Mit bekanntem q oder n folgt die jeweils andere Größe.',
  },
  {
    icon: Target,
    title: 'Stromdurchflossener Leiter im Magnetfeld',
    material: 'Gerader Leiter, stabilisierte Stromquelle, Magnet oder Spulenanordnung sowie Kraftsensor oder Waage.',
    steps: [
      'Leiter und Magnetfeld so ausrichten, dass I und B einen bekannten Winkel α einschließen.',
      'Strom und Feldstärke verändern und die resultierende Kraft mit dem Sensor messen; Richtung und Vorzeichen notieren.',
      'Messreihe wiederholen und die Ausrichtung sowie den Stromanschluss kontrollieren.',
    ],
    evaluation: 'Mit F = I · L · B · sin α auswerten; aus der Steigung lässt sich die effektive Leiternlänge oder die Feldstärke bestimmen.',
  },
];

function createExampleMeasurement() {
  return {
    voltage: '2000',
    magneticField: '0.05',
    radii: ['2.90', '3.00', '3.10'],
  };
}

function MeasurementLab() {
  const [measurement, setMeasurement] = useState(createExampleMeasurement);

  const voltage = parseNumber(measurement.voltage);
  const magneticField = parseNumber(measurement.magneticField);
  const radiusValues = measurement.radii.map((value) => parseNumber(value));
  const inputsValid =
    Number.isFinite(voltage) && voltage > 0 &&
    Number.isFinite(magneticField) && magneticField > 0 &&
    radiusValues.length === 3 &&
    radiusValues.every((value) => Number.isFinite(value) && value > 0);
  const specificCharges = inputsValid
    ? radiusValues.map((radiusMm) => calculateSpecificCharge(voltage, magneticField, radiusMm / 1000))
    : [];
  const resultsValid =
    inputsValid &&
    specificCharges.length === 3 &&
    specificCharges.every((value) => Number.isFinite(value) && value > 0);

  let mean = NaN;
  let sampleDeviation = NaN;
  let relativeStandardUncertainty = NaN;
  let relativeMeanUncertainty = NaN;
  if (resultsValid) {
    mean = specificCharges.reduce((sum, value) => sum + value, 0) / specificCharges.length;
    sampleDeviation = Math.sqrt(
      specificCharges.reduce((sum, value) => sum + (value - mean) ** 2, 0) /
        (specificCharges.length - 1),
    );
    // Relative Streuung einer einzelnen e/m-Messung.
    relativeStandardUncertainty = (sampleDeviation / Math.abs(mean)) * 100;
    // Für den Mittelwert ist zusätzlich der Faktor 1/sqrt(n) relevant.
    relativeMeanUncertainty =
      ((sampleDeviation / Math.sqrt(specificCharges.length)) / Math.abs(mean)) * 100;
  }

  const updateField = (field, value) => {
    setMeasurement((current) => ({ ...current, [field]: value }));
  };
  const updateRadius = (index, value) => {
    setMeasurement((current) => ({
      ...current,
      radii: current.radii.map((radius, radiusIndex) => radiusIndex === index ? value : radius),
    }));
  };

  return (
    <div className="measurement-lab" style={{ ...cardStyle, marginTop: '18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '11px' }}>
        <Ruler size={22} color="#789c62" />
        <div>
          <span className="eyebrow" style={{ fontSize: '9px' }}>FUNKTIONALE MESSWERTAUSWERTUNG</span>
          <h3 style={{ ...cardTitleStyle, margin: '5px 0 0' }}>e/m aus drei Radien auswerten</h3>
        </div>
      </div>
      <p style={{ ...smallTextStyle, marginTop: '14px' }}>
        <strong>BEISPIELWERTE – Elektron:</strong> U = 2000 V und B = 0,05 T; die drei Radien
        sind in mm eingetragen (etwa 3 mm). Die Werte sind Beispiele, keine Messprotokolle.
      </p>
      <div style={{ ...gridStyle, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 145px), 1fr))', marginTop: '16px' }}>
        <NumberField label="Spannung U" unit="V" value={measurement.voltage} onChange={(value) => updateField('voltage', value)} />
        <NumberField label="Magnetfeld B" unit="T" value={measurement.magneticField} onChange={(value) => updateField('magneticField', value)} />
        {measurement.radii.map((radius, index) => (
          <NumberField
            key={`r${index + 1}`}
            label={`Radius r${index + 1}`}
            unit="mm"
            value={radius}
            onChange={(value) => updateRadius(index, value)}
          />
        ))}
      </div>
      <Formula>e/m = 2U / (B² · r²)</Formula>
      {!resultsValid && (
        <p role="alert" style={{ ...smallTextStyle, color: '#a76551' }}>
          {inputsValid
            ? 'Die eingegebenen Werte liefern kein endliches positives e/m. Bitte die Größen prüfen.'
            : 'Bitte U, B und alle drei Radien als positive, endliche Zahlen eintragen. Leere oder negative Felder sind nicht zulässig.'}
        </p>
      )}
      <div className="measurement-table-wrap" style={{ overflowX: 'auto', marginTop: '14px' }}>
        <table className="measurement-table" style={{ width: '100%', minWidth: '430px', borderCollapse: 'collapse' }}>
          <caption style={{ ...smallTextStyle, textAlign: 'left', marginBottom: '8px' }}>
            Einzelwerte: Der Radius wird von mm in m umgerechnet.
          </caption>
          <thead>
            <tr>
              <th scope="col" style={tableCellStyle}>Messwert</th>
              <th scope="col" style={tableCellStyle}>Radius (mm)</th>
              <th scope="col" style={tableCellStyle}>e/m (C/kg)</th>
            </tr>
          </thead>
          <tbody>
            {radiusValues.map((radius, index) => (
              <tr key={`result-r${index + 1}`}>
                <td style={tableCellStyle}>r{index + 1}</td>
                <td style={tableCellStyle}>{Number.isFinite(radius) ? numberFormat(radius, 2) : '—'}</td>
                <td style={tableCellStyle}>
                  {resultsValid ? formatSci(specificCharges[index], 3, 'C/kg') : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div
        className="measurement-stats"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 170px), 1fr))',
          gap: '12px',
          marginTop: '16px',
        }}
      >
        <div style={{ padding: '12px', borderRadius: '8px', background: '#f5f8f3' }}>
          <span style={smallTextStyle}>Mittelwert x̄</span>
          <strong style={{ display: 'block', marginTop: '5px' }}>{resultsValid ? formatSci(mean, 3, 'C/kg') : '—'}</strong>
        </div>
        <div style={{ padding: '12px', borderRadius: '8px', background: '#f5f8f3' }}>
          <span style={smallTextStyle}>Stichprobenstandardabweichung s</span>
          <strong style={{ display: 'block', marginTop: '5px' }}>{resultsValid ? formatSci(sampleDeviation, 3, 'C/kg') : '—'}</strong>
        </div>
        <div style={{ padding: '12px', borderRadius: '8px', background: '#f5f8f3' }}>
          <span style={smallTextStyle}>relative Standardunsicherheit u_rel</span>
          <strong style={{ display: 'block', marginTop: '5px' }}>{resultsValid ? `${numberFormat(relativeStandardUncertainty, 2)} %` : '—'}</strong>
        </div>
      </div>
      {resultsValid && (
        <p style={{ ...smallTextStyle, marginTop: '12px' }}>
          u_rel = s/|x̄| · 100 % beschreibt hier die relative Streuung einer Einzelmessung.
          Für den Mittelwert beträgt die relative Standardunsicherheit mit s/√n
          {' '}{numberFormat(relativeMeanUncertainty, 2)} %.
        </p>
      )}
      <button
        type="button"
        className="secondary-button reset-measurement-button"
        onClick={() => setMeasurement(createExampleMeasurement())}
        style={{ minHeight: '38px', marginTop: '15px' }}
      >
        <RotateCcw size={15} /> Beispielwerte zurücksetzen
      </button>
    </div>
  );
}

export function ExperimentsSection() {
  return (
    <section id="experimente" className="module-section page-width" style={sectionStyle}>
      <SectionHeading
        eyebrow="05 / EXPERIMENTE"
        title="Simulation ergänzt das reale Labor"
        description="Die digitalen Rechnungen helfen bei der Vorbereitung und Auswertung – sie ersetzen keine Experimente."
      />
      <div className="experiment-note" style={{ ...cardStyle, display: 'flex', alignItems: 'flex-start', gap: '10px', background: '#f2f7ed' }}>
        <Lightbulb size={20} color="#789c62" style={{ flex: '0 0 auto' }} />
        <p style={smallTextStyle}>
          Für belastbare Aussagen sind reale Experimente nötig: Bahnradien und Hallspannungen
          müssen gemessen, Kräfte bestimmt und die Unsicherheiten diskutiert werden.
        </p>
      </div>
      <div className="experiment-grid" style={{ ...gridStyle, marginTop: '16px' }}>
        {experimentGuides.map(({ icon: Icon, title, material, steps, evaluation }) => (
          <article className="experiment-card" style={cardStyle} key={title}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Icon size={21} color="#789c62" />
              <h3 style={{ ...cardTitleStyle, margin: 0 }}>{title}</h3>
            </div>
            <p style={{ ...smallTextStyle, marginTop: '15px' }}><strong>Material:</strong> {material}</p>
            <ol style={{ ...smallTextStyle, paddingLeft: '19px', marginBottom: 0 }}>
              {steps.map((step) => <li key={step} style={{ marginBottom: '7px' }}>{step}</li>)}
            </ol>
            <p style={{ ...smallTextStyle, marginTop: '13px' }}><strong>Auswertung:</strong> {evaluation}</p>
          </article>
        ))}
      </div>
      <MeasurementLab />
    </section>
  );
}

const practiceQuestions = [
  {
    id: 'negative-charge',
    question: 'Ein positiv geladenes Teilchen erfährt bei v ⊥ B eine Lorentzkraft nach rechts. In welche Richtung wirkt die Lorentzkraft auf ein negativ geladenes Teilchen mit derselben Bewegung?',
    options: [
      'Die Kraft zeigt weiterhin nach rechts.',
      'Die Kraft zeigt entgegengesetzt, also nach links.',
      'Die Kraft verschwindet.',
      'Die Kraft zeigt immer nach oben.',
    ],
    correct: 1,
    explanation: 'Das Vorzeichen von q kehrt v × B um. Bei negativer Ladung zeigt F daher entgegengesetzt zur Kraft der positiven Ladung.',
  },
  {
    id: 'proton-force',
    question: 'Ein Proton mit q = 1,602 × 10⁻¹⁹ C bewegt sich mit v = 2 × 10⁶ m/s in B = 0,5 T bei α = 90°. Wie groß ist der Kraftbetrag?',
    options: [
      '8,01 × 10⁻¹⁴ N',
      '1,602 × 10⁻¹³ N',
      '3,204 × 10⁻¹³ N',
      '0 N',
    ],
    correct: 1,
    explanation: '|F| = (1,602 × 10⁻¹⁹ C)(2 × 10⁶ m/s)(0,5 T)sin 90° = 1,602 × 10⁻¹³ N.',
  },
  {
    id: 'double-field',
    question: 'Bei sonst unveränderten klassischen Bedingungen wird B verdoppelt. Wie ändern sich r und T?',
    options: [
      'r und T werden jeweils halbiert.',
      'r wird doppelt so groß, T bleibt unverändert.',
      'r bleibt unverändert, T wird halbiert.',
      'r und T verdoppeln sich.',
    ],
    correct: 0,
    explanation: 'Bei festem v_senkrecht gilt r ∝ 1/B und T ∝ 1/B. Eine Verdopplung von B halbiert daher Radius und Umlaufzeit.',
  },
  {
    id: 'velocity-filter',
    question: 'Ein Geschwindigkeitsfilter nutzt E = 2 × 10⁵ V/m und B = 0,1 T. Welche Geschwindigkeit bleibt auf gerader Bahn?',
    options: [
      '1 × 10⁶ m/s',
      '2 × 10⁵ m/s',
      '2 × 10⁶ m/s',
      '4 × 10⁶ m/s',
    ],
    correct: 2,
    explanation: 'v = E/B = (2 × 10⁵ V/m)/(0,1 T) = 2 × 10⁶ m/s. E und B müssen dabei senkrecht zueinander und zur gewünschten Flugrichtung stehen.',
  },
];

export function PracticeSection() {
  const [answers, setAnswers] = useState({});
  const score = practiceQuestions.reduce(
    (sum, question) => sum + (answers[question.id] === question.correct ? 1 : 0),
    0,
  );
  const answeredCount = practiceQuestions.filter((question) => answers[question.id] !== undefined).length;

  return (
    <section id="uebungen" className="module-section page-width" style={sectionStyle}>
      <SectionHeading
        eyebrow="06 / ÜBUNGEN"
        title="Prüfen, begründen, anwenden"
        description="Bei den Auswahlfragen erscheint die Rückmeldung sofort; der Punktestand aktualisiert sich mit jeder Antwort."
      />
      <div className="practice-score" style={{ ...cardStyle, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', background: '#f5f8f3' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', fontWeight: 600 }}>
          <BookOpen size={18} color="#789c62" /> Punktestand
        </span>
        <strong style={{ fontSize: '22px' }}>{score} / {practiceQuestions.length}</strong>
        <span style={smallTextStyle}>{answeredCount} von {practiceQuestions.length} Fragen beantwortet</span>
        <button
          type="button"
          className="secondary-button reset-practice-button"
          onClick={() => setAnswers({})}
          style={{ minHeight: '36px', marginLeft: 'auto' }}
        >
          <RotateCcw size={14} /> Antworten zurücksetzen
        </button>
      </div>
      <div className="practice-grid" style={{ ...gridStyle, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', marginTop: '16px' }}>
        {practiceQuestions.map((question) => {
          const selected = answers[question.id];
          const answered = selected !== undefined;
          const isCorrect = answered && selected === question.correct;
          return (
            <article className="quiz-card practice-question" style={{ ...cardStyle, minHeight: 0 }} key={question.id}>
              <span className="eyebrow" style={{ fontSize: '9px' }}>AUSWAHLFRAGE</span>
              <h3 style={{ ...cardTitleStyle, marginTop: '12px' }}>{question.question}</h3>
              <div className="quiz-options">
                {question.options.map((option, index) => {
                  const showCorrect = answered && index === question.correct;
                  const showWrong = answered && index === selected && !isCorrect;
                  return (
                    <button
                      type="button"
                      key={option}
                      className={`${answered && index === selected ? 'selected' : ''} ${showCorrect ? 'correct' : ''} ${showWrong ? 'wrong' : ''}`}
                      aria-pressed={selected === index}
                      onClick={() => setAnswers((current) => ({ ...current, [question.id]: index }))}
                    >
                      <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                      <span>{option}</span>
                      {showCorrect && <Check size={17} />}
                    </button>
                  );
                })}
              </div>
              {answered && (
                <div className={`quiz-feedback ${isCorrect ? 'success' : 'try-again'}`} role="status">
                  {isCorrect ? <Check size={18} /> : <Lightbulb size={18} />}
                  <p>
                    <strong>{isCorrect ? 'Richtig!' : `Nicht ganz – richtig ist: ${question.options[question.correct]}`}</strong><br />
                    {question.explanation}
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>
      <div className="open-tasks" style={{ ...gridStyle, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', marginTop: '18px' }}>
        <details className="solution-details" style={cardStyle}>
          <summary style={{ cursor: 'pointer', fontWeight: 700, lineHeight: 1.5 }}>
            Offene Aufgabe 1: Elektron nach U = 2,0 kV und senkrechtem Eintritt in B = 50 mT – Radius berechnen
          </summary>
          <div style={{ marginTop: '15px' }}>
            <p style={smallTextStyle}>
              <strong>Lösung:</strong> Nach der Beschleunigung gilt eU = ½mv². Zusammen mit
              r = mv/(eB) folgt r = √(2U/((e/m)B²)).
            </p>
            <Formula>r = √(2U / ((e/m) · B²))</Formula>
            <p style={smallTextStyle}>
              Mit e/m ≈ 1,7588 × 10¹¹ C/kg, U = 2000 V und B = 0,050 T:
              r ≈ 3,02 × 10⁻³ m = <strong>3,02 mm</strong>.
            </p>
          </div>
        </details>
        <details className="solution-details" style={cardStyle}>
          <summary style={{ cursor: 'pointer', fontWeight: 700, lineHeight: 1.5 }}>
            Offene Aufgabe 2: Warum ist T im klassischen Modell von v unabhängig?
          </summary>
          <div style={{ marginTop: '15px' }}>
            <p style={smallTextStyle}>
              <strong>Lösung:</strong> Aus |q|·v⊥·B = m·v⊥²/r folgt r = m·v⊥/(|q|B). Einsetzen in
              T = 2πr/v⊥ kürzt v⊥:
            </p>
            <Formula>T = 2π · (m·v⊥/(|q|B)) / v⊥ = 2πm/(|q|B)</Formula>
            <p style={smallTextStyle}>
              Bei konstantem q, m und B ist die Umlaufzeit also klassisch geschwindigkeitsunabhängig.
              Relativistische Effekte können diese Näherung bei hohen Geschwindigkeiten verändern.
            </p>
          </div>
        </details>
      </div>
    </section>
  );
}

const curriculumRows = [
  {
    requirement: '3.2.1',
    topic: 'Lorentzkraft vektoriell und als Betrag |F| = |q|vB sin α',
    digital: 'Kraftpfeile, Ladungszeichen und Winkel in der Simulation verändern; Kreuzprodukt mit der Betragsformel vergleichen.',
    practical: 'Stromdurchflossener Leiter im Magnetfeld: Kraft, Richtung und Betrag experimentell untersuchen.',
    practiceStatus: 'practice',
  },
  {
    requirement: '3.2.2',
    topic: 'Kreisbahnen geladener Teilchen und spezifische Ladung e/m',
    digital: 'Aktuelle Werte für r, T und h sowie der e/m-Rechner verbinden Modell und Messgröße.',
    practical: 'Fadenstrahlröhre: Radien bei mehreren U- und B-Werten messen und e/m auswerten.',
    practiceStatus: 'practice',
  },
  {
    requirement: '3.2.2',
    topic: 'Beliebige Eintrittswinkel: senkrechte und parallele Geschwindigkeitskomponenten',
    digital: 'Winkelverstellung und Helix-Ansicht machen v_senkrecht, v_parallel und die Steigung h sichtbar.',
    practical: 'Komponenten und Bahnform an Modell und Experiment vergleichen; Grenzfälle α = 0° und 90° besprechen.',
    practiceStatus: 'practice',
  },
  {
    requirement: '3.2.2',
    topic: 'Elektrisches Längsfeld: Beschleunigung entlang der Feldrichtung',
    digital: 'Der Feldrechner berechnet Beschleunigung, Endgeschwindigkeit und den Energieansatz ½mv² = |q|U.',
    practical: 'Elektronenstrahlröhre unter fachkundiger Anleitung oder eigene Beispielrechnung mit Messwerten auswerten.',
    practiceStatus: 'practice',
  },
  {
    requirement: '3.2.2',
    topic: 'Elektrisches Querfeld: Parabelbahn durch Überlagerung von Bewegungen',
    digital: 'Der Feldrechner verbindet gleichförmige und beschleunigte Bewegung und berechnet Austrittswinkel.',
    practical: 'Ablenkungsversuch an einer geeigneten Demonstrationsanordnung durchführen und Bahnen grafisch auswerten.',
    practiceStatus: 'practice',
  },
  {
    requirement: '3.2.2',
    topic: 'Senkrecht stehende E- und B-Felder / Geschwindigkeitsfilter',
    digital: 'Der Filterrechner berechnet v = E/B und überträgt geprüfte Laborwerte in die Simulation.',
    practical: 'Filterprinzip an einer geeigneten, fachkundig betreuten Demonstrationsanordnung prüfen; fehlende Hochspannungsapparatur nicht selbst aufbauen.',
    practiceStatus: 'practice',
  },
  {
    requirement: '3.2.2',
    topic: 'Hall-Effekt und Hallspannung U_H = IB/(nq d)',
    digital: 'Der Hall-Rechner verändert I, B, n und d; Vorzeichen und Ladungsträgerart werden reflektiert.',
    practical: 'Eigene Hall-Messung mit Sensor oder Halbleiterprobe durchführen und Messreihe auswerten.',
    practiceStatus: 'practice',
  },
  {
    requirement: '3.2.2',
    topic: 'Millikan-Versuch: Ladungsbestimmung im Schwebefall',
    digital: 'Die Schwebefall-Herleitung verbindet |q| · E = m · g mit E = U/d und erläutert die Versuchsfolge.',
    practical: 'Reale Tröpfchenmessung nur mit geeigneter, betreuter Apparatur; Protokoll, Messunsicherheiten und Elementarladungsdiskussion erstellen.',
    practiceStatus: 'practice',
  },
  {
    requirement: '3.2.1',
    topic: 'Vergleich der Feldeigenschaften: Gravitation, elektrisches und magnetisches Feld',
    digital: 'Die Feldübersicht stellt die drei Feldtypen gegenüber und vergleicht Kraft, Wirkungsweise und Arbeitsfähigkeit.',
    practical: 'Feldlinienbilder, Kraftrichtungen und Arbeitsfähigkeit an Skizzen und Demonstrationen vergleichen; das vollständige Gravitationsfeld im Unterricht ergänzen.',
    practiceStatus: 'practice',
  },
  {
    requirement: '3.2.2',
    topic: 'Relativistische Massenzunahme und Grenzen des klassischen Modells',
    digital: 'Simulation und Gammafaktor-Hinweis unterstützen den Vergleich klassischer und relativistischer Betrachtungsweisen.',
    practical: 'Rechenvergleich mit γ = 1/√(1 − v²/c²) und Diskussion der Modellgrenzen; kein Hochenergieexperiment erforderlich.',
    practiceStatus: 'digital',
  },
  {
    requirement: '3.2.1 / 3.2.2',
    topic: 'Messunsicherheiten und Prozesskompetenzen: messen, dokumentieren, auswerten',
    digital: 'Die Messwertauswertung berechnet Einzelwerte, Mittelwert, Stichprobenstandardabweichung und relative Unsicherheit.',
    practical: 'Eigene Messreihe mit wiederholten Messungen, Protokoll und Unsicherheitsbetrachtung erstellen.',
    practiceStatus: 'practice',
  },
];

export function CurriculumMap() {
  return (
    <section id="lehrplan" className="module-section page-width" style={sectionStyle}>
      <div className="section-heading">
        <div>
          <span className="eyebrow"><span className="eyebrow-dot" />07 / LEHRPLAN</span>
          <h2>Orientierung für den Berlin-Leistungskurs</h2>
        </div>
        <button
          type="button"
          className="secondary-button print-curriculum-button"
          onClick={() => {
            if (typeof window !== 'undefined') window.print();
          }}
          style={{ minHeight: '42px' }}
        >
          <Printer size={16} /> Lehrplan drucken
        </button>
      </div>
      <p style={{ ...smallTextStyle, maxWidth: '760px', marginBottom: '17px' }}>
        Matrix zu den Anforderungsbereichen 3.2.1 und 3.2.2. Feldkonzepte und die Lorentzkraft
        werden 3.2.1 zugeordnet; konkrete Teilchenbahnen und der Millikan-Schwebefall 3.2.2.
        Die Kompetenzformulierungen sind sinngemäße Orientierung, keine wörtliche Lehrplanwiedergabe.
      </p>
      <div className="curriculum-table-wrap" style={{ overflowX: 'auto' }}>
        <table
          className="curriculum-table"
          style={{ width: '100%', minWidth: '850px', borderCollapse: 'collapse', background: '#ffffff' }}
        >
          <caption style={{ ...smallTextStyle, textAlign: 'left', marginBottom: '10px' }}>
            Digitale Angebote und praktische Unterrichtsaktivitäten im Vergleich.
          </caption>
          <thead>
            <tr>
              <th scope="col" style={{ ...tableCellStyle, background: '#f2f6ef', color: '#52634f' }}>Anforderung</th>
              <th scope="col" style={{ ...tableCellStyle, background: '#f2f6ef', color: '#52634f' }}>Kompetenzerwartung (sinngemäß)</th>
              <th scope="col" style={{ ...tableCellStyle, background: '#f2f6ef', color: '#52634f' }}>Digitale Unterstützung</th>
              <th scope="col" style={{ ...tableCellStyle, background: '#f2f6ef', color: '#52634f' }}>Praktischer Unterricht / Status</th>
            </tr>
          </thead>
          <tbody>
            {curriculumRows.map((row) => (
              <tr key={row.topic}>
                <td style={{ ...tableCellStyle, fontWeight: 700, whiteSpace: 'nowrap' }}>{row.requirement}</td>
                <td style={tableCellStyle}>{row.topic}</td>
                <td style={tableCellStyle}>
                  <span
                    className="status-badge digital-status"
                    style={{ display: 'inline-block', padding: '4px 7px', borderRadius: '5px', color: '#56784a', background: '#edf5e8', fontSize: '10px', fontWeight: 700 }}
                  >
                    digital unterstützt
                  </span>
                  <p style={{ ...smallTextStyle, marginTop: '7px' }}>{row.digital}</p>
                </td>
                <td style={tableCellStyle}>
                  <span
                    className="status-badge practice-status"
                    style={{ display: 'inline-block', padding: '4px 7px', borderRadius: '5px', color: row.practiceStatus === 'practice' ? '#8b674e' : '#56784a', background: row.practiceStatus === 'practice' ? '#fff3e9' : '#edf5e8', fontSize: '10px', fontWeight: 700 }}
                  >
                    {row.practiceStatus === 'practice' ? 'Praxis nötig' : 'digital unterstützt'}
                  </span>
                  <p style={{ ...smallTextStyle, marginTop: '7px' }}>{row.practical}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="curriculum-note" style={{ ...smallTextStyle, marginTop: '14px', padding: '12px', borderRadius: '8px', background: '#fff7ed', color: '#806149' }}>
        <strong>Ehrlicher Hinweis:</strong> Diese Matrix ist eine Orientierung für Planung und
        Reflexion. Reale Experimente, Unterricht, fachliche Rückmeldung und konkrete
        schulinternen Vorgaben werden dadurch nicht ersetzt.
      </p>
      <div className="lesson-sequence" style={{ ...cardStyle, marginTop: '18px' }}>
        <h3 style={cardTitleStyle}>Optionale 90-Minuten-Lehrersequenz</h3>
        <ol style={{ ...smallTextStyle, paddingLeft: '21px', marginBottom: 0 }}>
          <li style={{ marginBottom: '8px' }}><strong>0–10 min:</strong> Beobachtungsfrage und Sicherheit im Labor klären.</li>
          <li style={{ marginBottom: '8px' }}><strong>10–25 min:</strong> Kreuzprodukt, Kreisbahn und Umlaufzeit gemeinsam herleiten.</li>
          <li style={{ marginBottom: '8px' }}><strong>25–45 min:</strong> Simulation mit Ladungszeichen, Winkel und Helix erkunden.</li>
          <li style={{ marginBottom: '8px' }}><strong>45–65 min:</strong> Reale Experimente oder Messwertaufbereitung in Kleingruppen.</li>
          <li style={{ marginBottom: '8px' }}><strong>65–80 min:</strong> Auswahlfragen und offene Aufgaben bearbeiten.</li>
          <li><strong>80–90 min:</strong> Ergebnisse, Unsicherheiten und Modellgrenzen reflektieren.</li>
        </ol>
      </div>
    </section>
  );
}
