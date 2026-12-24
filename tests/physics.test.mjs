import test from 'node:test';
import assert from 'node:assert/strict';
import { PARTICLES, calculateElectricMotion, calculatePhysics, calculateSpecificCharge } from '../src/physics.js';

const close = (actual, expected, tolerance = 1e-10) => {
  assert.ok(Math.abs(actual - expected) <= tolerance * Math.max(1, Math.abs(expected)), `${actual} != ${expected}`);
};

test('Lorentzkraft für senkrechten Eintritt', () => {
  const result = calculatePhysics({ particleKey: 'electron', speed: 2e6, magneticField: 0.65, angle: 90 });
  close(result.force, Math.abs(PARTICLES.electron.charge) * 2e6 * 0.65);
  close(result.velocityPerpendicular, 2e6);
  close(result.velocityParallel, 0);
});

test('Bahnradius und Umlaufzeit mit SI-Werten', () => {
  const result = calculatePhysics({ particleKey: 'proton', speed: 2e6, magneticField: 0.65, angle: 90 });
  close(result.radius, (PARTICLES.proton.mass * 2e6) / (Math.abs(PARTICLES.proton.charge) * 0.65));
  close(result.period, (2 * Math.PI * PARTICLES.proton.mass) / (Math.abs(PARTICLES.proton.charge) * 0.65));
});

test('Parallel und antiparallel zum Feld bedeutet keine magnetische Kraft', () => {
  for (const angle of [0, 180]) {
    const result = calculatePhysics({ particleKey: 'electron', speed: 2e6, magneticField: 0.65, angle });
    assert.equal(result.force, 0);
    assert.equal(result.radius, Infinity);
    assert.equal(result.hasMagneticForce, false);
  }
});

test('Beliebiger Winkel zerlegt Geschwindigkeit und Vorzeichen der Helixsteigung', () => {
  const result = calculatePhysics({ particleKey: 'electron', speed: 2e6, magneticField: 0.5, angle: 30 });
  close(result.velocityPerpendicular, 1e6);
  close(result.velocityParallel, Math.sqrt(3) * 1e6);
  assert.ok(result.pitch > 0);
  const reverse = calculatePhysics({ particleKey: 'electron', speed: 2e6, magneticField: 0.5, angle: 150 });
  assert.ok(reverse.pitch < 0);
});

test('Ladungsumkehr ändert das Vorzeichen, nicht den Kraftbetrag', () => {
  const normal = calculatePhysics({ particleKey: 'electron', speed: 2e6, magneticField: 0.5, angle: 90 });
  const reversed = calculatePhysics({ particleKey: 'electron', speed: 2e6, magneticField: 0.5, angle: 90, reverseCharge: true });
  assert.equal(normal.chargeSign, -1);
  assert.equal(reversed.chargeSign, 1);
  close(normal.force, reversed.force);
});

test('Spezifische Ladung aus Beschleunigungsspannung und Radius', () => {
  close(calculateSpecificCharge(2000, 0.05, 0.003), (2 * 2000) / (0.05 ** 2 * 0.003 ** 2));
  assert.ok(Number.isNaN(calculateSpecificCharge(0, 0.05, 0.003)));
});

test('Elektrisches Längsfeld: Energieansatz und Beschleunigung', () => {
  const result = calculateElectricMotion({ particleKey: 'electron', mode: 'longitudinal', voltage: 100, distance: 0.02 });
  assert.equal(result.valid, true);
  close(result.fieldStrength, 5000);
  close(result.finalSpeed, Math.sqrt((2 * Math.abs(PARTICLES.electron.charge) * 100) / PARTICLES.electron.mass));
  close(result.travelTime, result.finalSpeed / result.acceleration);
});

test('Elektrisches Querfeld: Parabel und Austrittswinkel', () => {
  const result = calculateElectricMotion({ particleKey: 'proton', mode: 'transverse', voltage: 100, distance: 0.02, length: 0.05, initialSpeed: 1e6 });
  assert.equal(result.valid, true);
  close(result.travelTime, 0.05 / 1e6);
  close(result.deflection, (0.5 * (Math.abs(PARTICLES.proton.charge) * 5000 / PARTICLES.proton.mass)) * result.travelTime ** 2);
  assert.ok(result.exitAngle > 0);
});

test('Offene Übungsaufgabe: Elektronradius nach 2 kV in 50 mT', () => {
  const specificCharge = Math.abs(PARTICLES.electron.charge) / PARTICLES.electron.mass;
  const radius = Math.sqrt((2 * 2000) / (specificCharge * 0.05 ** 2));
  close(radius, 0.00302, 0.001);
});

test('Elektrische Rechner validieren ungültige Eingaben', () => {
  assert.equal(calculateElectricMotion({ voltage: 0, distance: 0.02 }).valid, false);
  assert.equal(calculateElectricMotion({ mode: 'transverse', voltage: 100, distance: 0.02, length: 0, initialSpeed: 1e6 }).valid, false);
  assert.equal(calculateElectricMotion({ mode: 'unknown', voltage: 100, distance: 0.02 }).valid, false);
});
