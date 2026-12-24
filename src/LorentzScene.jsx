import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { PARTICLES } from './physics.js';

const COLORS = {
  background: '#101b26',
  grid: '#29404d',
  field: '#70d6e5',
  path: '#67818a',
  trail: '#c7f36b',
  velocity: '#f4f7ee',
  force: '#ff9277',
  particle: '#c7f36b',
};
const TRAIL_SAMPLES = 300;

function makeLine(points, color, opacity = 1, dashed = false) {
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const material = dashed
    ? new THREE.LineDashedMaterial({ color, transparent: true, opacity, dashSize: 0.16, gapSize: 0.12 })
    : new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity });
  const line = new THREE.Line(geometry, material);
  if (dashed) line.computeLineDistances();
  return line;
}

function makeFieldSymbols(fieldDirection) {
  const group = new THREE.Group();
  const symbolMaterial = new THREE.MeshBasicMaterial({
    color: COLORS.field,
    transparent: true,
    opacity: 0.52,
    side: THREE.DoubleSide,
  });

  for (let x = -4; x <= 4; x += 2) {
    for (let y = -3; y <= 3; y += 2) {
      if (Math.abs(x) < 1 && Math.abs(y) < 1) continue;
      const symbol = new THREE.Group();
      symbol.position.set(x, y, -1.65);
      symbol.add(new THREE.Mesh(new THREE.RingGeometry(0.105, 0.14, 24), symbolMaterial));

      if (fieldDirection === -1) {
        symbol.add(
          makeLine([new THREE.Vector3(-0.09, -0.09, 0), new THREE.Vector3(0.09, 0.09, 0)], COLORS.field, 0.58),
          makeLine([new THREE.Vector3(-0.09, 0.09, 0), new THREE.Vector3(0.09, -0.09, 0)], COLORS.field, 0.58),
        );
      } else {
        const dot = new THREE.Mesh(new THREE.CircleGeometry(0.055, 20), symbolMaterial);
        dot.position.z = 0.002;
        symbol.add(dot);
      }
      group.add(symbol);
    }
  }

  group.add(makeLine([
    new THREE.Vector3(-5.2, -4.1, -1.7),
    new THREE.Vector3(5.2, -4.1, -1.7),
    new THREE.Vector3(5.2, 4.1, -1.7),
    new THREE.Vector3(-5.2, 4.1, -1.7),
    new THREE.Vector3(-5.2, -4.1, -1.7),
  ], '#36515e', 0.42));
  return group;
}

function createTrajectory({ particleKey, speed, magneticField, angle, fieldDirection, reverseCharge }) {
  const particle = PARTICLES[particleKey] ?? PARTICLES.electron;
  const q = particle.charge * (reverseCharge ? -1 : 1);
  const alpha = (angle * Math.PI) / 180;
  const rawSin = Math.abs(Math.sin(alpha));
  const rawCos = Math.cos(alpha);
  const sinAlpha = rawSin < 1e-12 ? 0 : rawSin;
  const cosAlpha = Math.abs(rawCos) < 1e-12 ? 0 : rawCos;
  const straight = magneticField < 0.00001 || sinAlpha === 0;
  const velocityUnit = new THREE.Vector3(sinAlpha, 0, cosAlpha * fieldDirection).normalize();

  if (straight) {
    const points = [];
    for (let i = 0; i <= TRAIL_SAMPLES; i += 1) {
      const u = i / TRAIL_SAMPLES;
      points.push(velocityUnit.clone().multiplyScalar((u - 0.5) * 10));
    }
    return {
      points,
      duration: 6,
      kind: 'straight',
      pointAt(u) {
        return velocityUnit.clone().multiplyScalar((u - 0.5) * 10);
      },
      velocityAt() {
        return velocityUnit.clone();
      },
      forceAt() {
        return null;
      },
    };
  }

  // The drawn path is automatically scaled to remain visible. All numerical
  // readouts in the lab use the unmodified SI values from physics.js.
  const rawRadius = (particle.mass * speed * sinAlpha) / (Math.abs(q) * magneticField);
  const visualRadius = THREE.MathUtils.clamp(
    1.35 + Math.log10(Math.max(rawRadius, 1e-12) / 1e-5) * 0.32,
    0.75,
    3.45,
  );
  const signedOmega = -Math.sign(q) * fieldDirection * magneticField;
  const direction = Math.sign(signedOmega) || 1;
  const signedRadius = direction * visualRadius;
  const hasParallel = Math.abs(cosAlpha) > 1e-8;
  const turns = hasParallel ? 2 : 1;
  const pitchRatio = cosAlpha / Math.max(sinAlpha, 0.001);
  const zSpan = THREE.MathUtils.clamp(Math.abs(pitchRatio) * 4.5, 0, 5.6);
  const zDirection = (Math.sign(cosAlpha) || 1) * fieldDirection;
  const duration = THREE.MathUtils.clamp(4.7 / (magneticField + 0.25), 3.2, 10) * (turns === 2 ? 1.5 : 1);

  function pointAt(u) {
    const currentAngle = direction * Math.PI * 2 * turns * u;
    const x = signedRadius * Math.sin(currentAngle);
    const y = -signedRadius * Math.cos(currentAngle);
    const z = hasParallel ? zDirection * (zSpan * u - zSpan / 2) : 0;
    return new THREE.Vector3(x, y, z);
  }

  const points = Array.from({ length: TRAIL_SAMPLES + 1 }, (_, index) => pointAt(index / TRAIL_SAMPLES));

  return {
    points,
    duration,
    kind: hasParallel ? 'helix' : 'circle',
    pointAt,
    velocityAt(u) {
      const currentAngle = direction * Math.PI * 2 * turns * u;
      return new THREE.Vector3(
        sinAlpha * Math.cos(currentAngle),
        sinAlpha * Math.sin(currentAngle),
        cosAlpha * fieldDirection,
      ).normalize();
    },
    forceAt(u) {
      const position = pointAt(u);
      const force = new THREE.Vector3(-position.x, -position.y, 0);
      return force.lengthSq() < 0.0001 ? null : force.normalize();
    },
  };
}

const LorentzScene = forwardRef(function LorentzScene(
  {
    particleKey,
    speed,
    magneticField,
    angle,
    fieldDirection,
    reverseCharge,
    running,
    resetSignal,
    restartSignal,
  },
  ref,
) {
  const mountRef = useRef(null);
  const apiRef = useRef(null);
  const runningRef = useRef(running);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    runningRef.current = running;
  }, [running]);

  useImperativeHandle(ref, () => ({
    resetCamera: () => apiRef.current?.resetCamera(),
  }), []);

  useEffect(() => {
    if (resetSignal > 0) apiRef.current?.resetCamera();
  }, [resetSignal]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch {
      setWebglError(true);
      return undefined;
    }

    setWebglError(false);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(COLORS.background);
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    const homePosition = new THREE.Vector3(0, 1.1, 13.2);
    camera.position.copy(homePosition);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.setAttribute('aria-label', 'Interaktive 3D-Simulation der Lorentzkraft');
    renderer.domElement.setAttribute('role', 'img');
    mount.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 7;
    controls.maxDistance = 23;
    controls.target.set(0, 0, 0);
    controls.update();

    const resetCamera = () => {
      camera.position.copy(homePosition);
      controls.target.set(0, 0, 0);
      controls.update();
    };
    apiRef.current = { resetCamera };

    scene.add(new THREE.AmbientLight('#d9f4ff', 1.25));
    const keyLight = new THREE.DirectionalLight('#ffffff', 2.3);
    keyLight.position.set(4, 6, 8);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(COLORS.field, 18, 20);
    rimLight.position.set(-5, -2, 4);
    scene.add(rimLight);

    const grid = new THREE.GridHelper(14, 14, COLORS.grid, COLORS.grid);
    grid.rotation.x = Math.PI / 2;
    grid.position.z = -1.8;
    grid.material.transparent = true;
    grid.material.opacity = 0.28;
    scene.add(grid);
    scene.add(makeFieldSymbols(fieldDirection));

    const trajectory = createTrajectory({
      particleKey,
      speed,
      magneticField,
      angle,
      fieldDirection,
      reverseCharge,
    });
    if (trajectory.kind !== 'circle') {
      homePosition.set(4.2, 2.6, 12.4);
      camera.position.copy(homePosition);
      controls.update();
    }
    scene.add(makeLine(trajectory.points, COLORS.path, 0.68, true));

    const trailPositions = new Float32Array((TRAIL_SAMPLES + 2) * 3);
    const trailGeometry = new THREE.BufferGeometry();
    trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
    trailGeometry.setDrawRange(0, 0);
    const trail = new THREE.Line(
      trailGeometry,
      new THREE.LineBasicMaterial({ color: COLORS.trail, transparent: true, opacity: 0.95 }),
    );
    scene.add(trail);

    const particle = new THREE.Mesh(
      new THREE.SphereGeometry(0.19, 28, 28),
      new THREE.MeshStandardMaterial({
        color: COLORS.particle,
        emissive: COLORS.particle,
        emissiveIntensity: 0.45,
        roughness: 0.25,
        metalness: 0.1,
      }),
    );
    scene.add(particle);
    const particleHalo = new THREE.Mesh(
      new THREE.SphereGeometry(0.29, 20, 20),
      new THREE.MeshBasicMaterial({ color: COLORS.particle, transparent: true, opacity: 0.12 }),
    );
    scene.add(particleHalo);

    const velocityArrow = new THREE.ArrowHelper(
      new THREE.Vector3(1, 0, 0), new THREE.Vector3(), 1.35, COLORS.velocity, 0.32, 0.15,
    );
    scene.add(velocityArrow);
    const forceArrow = new THREE.ArrowHelper(
      new THREE.Vector3(0, 1, 0), new THREE.Vector3(), 1.2, COLORS.force, 0.32, 0.15,
    );
    scene.add(forceArrow);
    const parallelArrow = new THREE.ArrowHelper(
      new THREE.Vector3(0, 0, 1), new THREE.Vector3(), 0.9, COLORS.field, 0.25, 0.12,
    );
    scene.add(parallelArrow);

    const radiusLine = makeLine([new THREE.Vector3(), new THREE.Vector3()], '#58727b', 0.55, true);
    scene.add(radiusLine);
    const axes = new THREE.AxesHelper(0.75);
    axes.position.set(-5.25, -3.35, 0.1);
    scene.add(axes);

    let simulationTime = 0;
    let previousTime = performance.now();
    let animationFrame;

    function updateTrail(u, currentPosition) {
      const count = Math.max(2, Math.floor(u * TRAIL_SAMPLES) + 1);
      for (let i = 0; i < count; i += 1) {
        const point = trajectory.pointAt(i / TRAIL_SAMPLES);
        trailPositions[i * 3] = point.x;
        trailPositions[i * 3 + 1] = point.y;
        trailPositions[i * 3 + 2] = point.z;
      }
      const lastIndex = count * 3;
      trailPositions[lastIndex] = currentPosition.x;
      trailPositions[lastIndex + 1] = currentPosition.y;
      trailPositions[lastIndex + 2] = currentPosition.z;
      trailGeometry.setDrawRange(0, count + 1);
      trailGeometry.attributes.position.needsUpdate = true;
    }

    function updateScene(u) {
      const position = trajectory.pointAt(u);
      particle.position.copy(position);
      particleHalo.position.copy(position);

      velocityArrow.position.copy(position);
      velocityArrow.setDirection(trajectory.velocityAt(u));
      velocityArrow.visible = true;

      const force = trajectory.forceAt(u);
      forceArrow.visible = Boolean(force);
      if (force) {
        forceArrow.position.copy(position);
        forceArrow.setDirection(force);
      }

      const alpha = (angle * Math.PI) / 180;
      const parallelVisible = Math.abs(Math.cos(alpha)) > 1e-8 && trajectory.kind === 'helix';
      parallelArrow.visible = parallelVisible;
      if (parallelVisible) {
        parallelArrow.position.copy(position);
        parallelArrow.setDirection(new THREE.Vector3(0, 0, Math.sign(Math.cos(alpha)) * fieldDirection));
        parallelArrow.setLength(0.35 + Math.abs(Math.cos(alpha)) * 0.8, 0.22, 0.1);
      }

      const radiusPositions = radiusLine.geometry.attributes.position;
      radiusPositions.setXYZ(0, 0, 0, trajectory.kind === 'helix' ? position.z : 0);
      radiusPositions.setXYZ(1, position.x, position.y, position.z);
      radiusPositions.needsUpdate = true;
      radiusLine.visible = trajectory.kind !== 'straight';
      updateTrail(u, position);
    }

    function resize() {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();
    updateScene(0);

    function animate(now) {
      const delta = Math.min((now - previousTime) / 1000, 0.05);
      previousTime = now;
      if (runningRef.current) simulationTime += delta;
      updateScene((simulationTime / trajectory.duration) % 1);
      controls.update();
      renderer.render(scene, camera);
      animationFrame = requestAnimationFrame(animate);
    }
    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      controls.dispose();
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
      apiRef.current = null;
    };
  }, [particleKey, speed, magneticField, angle, fieldDirection, reverseCharge, restartSignal]);

  return (
    <div className="scene-mount" ref={mountRef}>
      {webglError && <div className="webgl-error">Dein Browser kann die 3D-Ansicht leider nicht darstellen. Aktiviere WebGL und lade die Seite neu.</div>}
    </div>
  );
});

export default LorentzScene;
