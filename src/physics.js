export const PARTICLES = {
  electron: {
    key: 'electron',
    name: 'Elektron',
    symbol: 'e⁻',
    charge: -1.602176634e-19,
    mass: 9.1093837015e-31,
  },
  proton: {
    key: 'proton',
    name: 'Proton',
    symbol: 'p⁺',
    charge: 1.602176634e-19,
    mass: 1.67262192369e-27,
  },
};

export const numberFormat = (value, digits = 2) =>
  new Intl.NumberFormat('de-DE', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);

const superscript = (value) =>
  String(value)
    .replaceAll('-', '⁻')
    .replaceAll('0', '⁰')
    .replaceAll('1', '¹')
    .replaceAll('2', '²')
    .replaceAll('3', '³')
    .replaceAll('4', '⁴')
    .replaceAll('5', '⁵')
    .replaceAll('6', '⁶')
    .replaceAll('7', '⁷')
    .replaceAll('8', '⁸')
    .replaceAll('9', '⁹');

export function formatSci(value, digits = 2, unit = '') {
  if (!Number.isFinite(value)) return `∞${unit ? ` ${unit}` : ''}`;
  if (value === 0) return `0${unit ? ` ${unit}` : ''}`;
  const exponent = Math.floor(Math.log10(Math.abs(value)));
  const mantissa = value / 10 ** exponent;
  return `${numberFormat(mantissa, digits)} × 10${superscript(exponent)}${unit ? ` ${unit}` : ''}`;
}

export function formatLength(value) {
  if (!Number.isFinite(value)) return '∞';
  if (value === 0) return '0 m';
  if (Math.abs(value) >= 0.01 && Math.abs(value) < 1000) return `${numberFormat(value, 3)} m`;
  if (Math.abs(value) < 0.000001) return formatSci(value * 1000000000, 2, 'nm');
  if (Math.abs(value) < 0.001) return formatSci(value * 1000000, 2, 'µm');
  if (Math.abs(value) < 0.01) return formatSci(value * 1000, 2, 'mm');
  return formatSci(value, 2, 'm');
}

export function formatTime(value) {
  if (!Number.isFinite(value)) return '∞';
  if (value === 0) return '0 s';
  if (Math.abs(value) >= 1e-6 && Math.abs(value) < 1) return `${numberFormat(value * 1e6, 2)} µs`;
  if (Math.abs(value) >= 1e-9 && Math.abs(value) < 1e-6) return `${numberFormat(value * 1e9, 2)} ns`;
  return formatSci(value, 2, 's');
}

export function calculatePhysics({
  particleKey = 'electron',
  speed = 2e6,
  magneticField = 0.65,
  angle = 90,
  reverseCharge = false,
}) {
  const particle = PARTICLES[particleKey] ?? PARTICLES.electron;
  const q = particle.charge * (reverseCharge ? -1 : 1);
  const absoluteQ = Math.abs(q);
  const alpha = (angle * Math.PI) / 180;
  const rawSin = Math.sin(alpha);
  const rawCos = Math.cos(alpha);
  const sinAlpha = Math.abs(rawSin) < 1e-12 ? 0 : rawSin;
  const cosAlpha = Math.abs(rawCos) < 1e-12 ? 0 : rawCos;
  const velocityPerpendicular = speed * Math.abs(sinAlpha);
  const velocityParallel = speed * cosAlpha;
  const hasMagneticForce = magneticField > 0.00001 && sinAlpha !== 0;
  const force = absoluteQ * speed * magneticField * Math.abs(sinAlpha);
  const radius = hasMagneticForce
    ? (particle.mass * velocityPerpendicular) / (absoluteQ * magneticField)
    : Infinity;
  const period = hasMagneticForce
    ? (2 * Math.PI * particle.mass) / (absoluteQ * magneticField)
    : Infinity;
  const pitch = Number.isFinite(period) ? velocityParallel * period : Infinity;

  return {
    particle,
    q,
    absoluteQ,
    alpha,
    sinAlpha: Math.abs(sinAlpha),
    cosAlpha,
    speed,
    magneticField,
    angle,
    reverseCharge,
    velocityPerpendicular,
    velocityParallel,
    force,
    radius,
    period,
    pitch,
    specificCharge: absoluteQ / particle.mass,
    hasMagneticForce,
    chargeSign: Math.sign(q),
  };
}

export function calculateSpecificCharge(voltage, magneticField, radius) {
  if (!(voltage > 0 && magneticField > 0 && radius > 0)) return NaN;
  return (2 * voltage) / (magneticField ** 2 * radius ** 2);
}

export function calculateElectricMotion({
  particleKey = 'electron',
  mode = 'longitudinal',
  voltage,
  distance,
  length,
  initialSpeed,
}) {
  const particle = PARTICLES[particleKey] ?? PARTICLES.electron;
  if (!['longitudinal', 'transverse'].includes(mode)) return { valid: false, particle };
  const q = Math.abs(particle.charge);
  const validBase = Number.isFinite(voltage) && voltage > 0 && Number.isFinite(distance) && distance > 0;
  const valid = validBase && (mode === 'longitudinal' || (
    Number.isFinite(length) && length > 0 && Number.isFinite(initialSpeed) && initialSpeed > 0
  ));
  if (!valid) return { valid: false, particle };

  const fieldStrength = voltage / distance;
  if (mode === 'longitudinal') {
    const acceleration = (q * fieldStrength) / particle.mass;
    const finalSpeed = Math.sqrt((2 * q * voltage) / particle.mass);
    return {
      valid: true,
      particle,
      mode,
      fieldStrength,
      acceleration,
      finalSpeed,
      travelTime: finalSpeed / acceleration,
    };
  }

  const travelTime = length / initialSpeed;
  const verticalSpeed = (q * fieldStrength * travelTime) / particle.mass;
  const deflection = (0.5 * (q * fieldStrength / particle.mass)) * travelTime ** 2;
  return {
    valid: true,
    particle,
    mode,
    fieldStrength,
    travelTime,
    verticalSpeed,
    deflection,
    exitAngle: (Math.atan2(verticalSpeed, initialSpeed) * 180) / Math.PI,
  };
}
