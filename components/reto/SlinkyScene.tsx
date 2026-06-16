'use client';

import { useRef, useEffect } from 'react';
import * as THREE from 'three';

/**
 * SlinkyScene — a rainbow spiral slinky.
 *
 * Renders a real 3D helix with three.js when WebGL is available, and gracefully
 * falls back to a 2D-canvas helix (an actual cos/sin spiral with depth shading)
 * when it isn't — so the section works on machines with no GPU / WebGL disabled
 * (common on school Chromebooks), never throwing.
 *
 * mode="hold" → idle: the slinky spins / tumbles down endless stairs.
 * mode="drop" → released: the top collapses while the bottom coil floats. Plays once.
 * Honors prefers-reduced-motion with a static frame.
 */

interface Props {
  mode: 'hold' | 'drop';
  dark?: boolean;
}

const COILS = 16;
const DROP_MS = 1250;

export default function SlinkyScene({ mode, dark = false }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let cleanup: () => void = () => {};
    try {
      cleanup = runWebGL(mount, mode, dark, reduced);
    } catch {
      // WebGL unavailable (no GPU, disabled, sandboxed) — use the 2D spiral.
      cleanup = run2D(mount, mode, reduced);
    }
    return cleanup;
  }, [mode, dark]);

  return <div ref={mountRef} aria-hidden style={{ width: '100%', height: '100%', minHeight: 300, maxHeight: '62vh' }} />;
}

/* ───────────────────────── three.js (WebGL) ───────────────────────── */

const COIL_R = 1;
const WIRE_R = 0.075;
const SLINKY_H = 2.4;

function helixCurve(compress: (t: number) => number, segments: number) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const ang = t * COILS * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(ang) * COIL_R, compress(t), Math.sin(ang) * COIL_R));
  }
  return new THREE.CatmullRomCurve3(pts);
}

function paintRainbow(geo: THREE.BufferGeometry) {
  const uv = geo.attributes.uv;
  const colors = new Float32Array(uv.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < uv.count; i++) {
    c.setHSL(uv.getX(i) % 1, 0.72, 0.55);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}

function runWebGL(mount: HTMLDivElement, mode: 'hold' | 'drop', dark: boolean, reduced: boolean): () => void {
  let W = mount.clientWidth || 480;
  let H = mount.clientHeight || 320;

  // Throws synchronously if a context can't be created → caught by caller.
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, failIfMajorPerformanceCaveat: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(W, H);
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  const FRUSTUM = 6;
  const camera = new THREE.OrthographicCamera(0, 0, 0, 0, 0.1, 100);
  const setCamera = () => {
    const aspect = W / H;
    camera.left = (-FRUSTUM * aspect) / 2;
    camera.right = (FRUSTUM * aspect) / 2;
    camera.top = FRUSTUM / 2;
    camera.bottom = -FRUSTUM / 2;
    camera.updateProjectionMatrix();
  };
  setCamera();
  camera.position.set(6, 5, 6);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.AmbientLight(0xffffff, dark ? 0.55 : 0.75));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.0);
  keyLight.position.set(4, 8, 5);
  scene.add(keyLight);
  const rim = new THREE.DirectionalLight(dark ? 0x7fb0e0 : 0xbcd6ef, 0.5);
  rim.position.set(-5, 2, -4);
  scene.add(rim);

  const slinkyMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.45 });
  const segments = COILS * 18;
  const initialGeo = new THREE.TubeGeometry(helixCurve((t) => (t - 0.5) * SLINKY_H, segments), segments, WIRE_R, 8, false);
  paintRainbow(initialGeo);
  const slinky = new THREE.Mesh(initialGeo, slinkyMat);
  const slinkyGroup = new THREE.Group();
  slinkyGroup.add(slinky);
  scene.add(slinkyGroup);

  const rebuildSlinky = (compress: (t: number) => number) => {
    const next = new THREE.TubeGeometry(helixCurve(compress, segments), segments, WIRE_R, 8, false);
    paintRainbow(next);
    slinky.geometry.dispose();
    slinky.geometry = next;
  };

  const stairGroup = new THREE.Group();
  const STEP_COUNT = 9;
  const STEP = new THREE.Vector3(-1.15, -0.62, -1.15);
  const stepMat = new THREE.MeshStandardMaterial({ color: dark ? 0x1a3450 : 0xe7e3dc, roughness: 0.9 });
  const stepGeo = new THREE.BoxGeometry(1.7, 0.34, 1.7);
  const steps: THREE.Mesh[] = [];
  for (let i = 0; i < STEP_COUNT; i++) {
    const m = new THREE.Mesh(stepGeo, stepMat);
    steps.push(m);
    stairGroup.add(m);
  }
  scene.add(stairGroup);

  const placeSteps = (scroll: number) => {
    for (let i = 0; i < STEP_COUNT; i++) {
      const idx = i - (((scroll % 1) + 1) % 1) - Math.floor(STEP_COUNT / 2);
      steps[i].position.set(STEP.x * idx, STEP.y * idx, STEP.z * idx);
    }
  };

  const dropStart = performance.now();
  let raf = 0;

  const render = (now: number) => {
    if (mode === 'drop') {
      stairGroup.visible = false;
      const raw = reduced ? 1 : Math.min(1, (now - dropStart) / DROP_MS);
      const p = raw * raw * (3 - 2 * raw);
      const front = 1 - p;
      rebuildSlinky((t) => {
        const hangY = (t - 0.5) * SLINKY_H;
        if (t > front) {
          const frontY = (front - 0.5) * SLINKY_H;
          const k = (t - front) / Math.max(1e-3, 1 - front);
          return frontY + k * 0.12 * SLINKY_H * (1 - p);
        }
        return hangY;
      });
      slinkyGroup.position.set(0, 0, 0);
      slinkyGroup.rotation.set(0, now * 0.0002, 0);
    } else {
      stairGroup.visible = true;
      placeSteps(reduced ? 0 : now * 0.0005);
      slinkyGroup.position.set(0, reduced ? 0 : Math.sin(now * 0.0016) * 0.12, 0);
      slinkyGroup.rotation.set(reduced ? 0.4 : now * 0.0016, reduced ? 0 : now * 0.0004, 0);
    }
    renderer.render(scene, camera);
    if (!reduced) raf = requestAnimationFrame(render);
  };
  raf = requestAnimationFrame(render);

  const ro = new ResizeObserver(() => {
    W = mount.clientWidth || W;
    H = mount.clientHeight || H;
    renderer.setSize(W, H);
    setCamera();
    if (reduced) render(performance.now());
  });
  ro.observe(mount);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    renderer.dispose();
    slinky.geometry.dispose();
    slinkyMat.dispose();
    stepGeo.dispose();
    stepMat.dispose();
    if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
  };
}

/* ───────────────────────── 2D canvas fallback (no WebGL) ───────────────────────── */

function run2D(mount: HTMLDivElement, mode: 'hold' | 'drop', reduced: boolean): () => void {
  const canvas = document.createElement('canvas');
  canvas.style.display = 'block';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  mount.appendChild(canvas);
  const ctx = canvas.getContext('2d')!;

  let W = 0;
  let H = 0;
  const resize = () => {
    const rect = mount.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = rect.width || 480;
    H = rect.height || 320;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  const dropStart = performance.now();
  let raf = 0;

  const N2 = 9; // coils in the 2D spring — few enough that each loop reads as an ellipse

  // yAxis(t) is the coil-centre height for fraction t (0 top → 1 bottom); the sin term
  // turns each coil into a vertical ellipse so it reads as an actual coiled spring.
  const drawHelix = (cx: number, yAxis: (t: number) => number, Rx: number, ry: number, phase: number) => {
    const STEPS = N2 * 48;
    const segs: { x0: number; y0: number; x1: number; y1: number; depth: number; hue: number }[] = [];
    let prev: { x: number; y: number; ang: number } | null = null;
    for (let i = 0; i <= STEPS; i++) {
      const t = i / STEPS;
      const ang = t * N2 * Math.PI * 2 + phase;
      const x = cx + Math.cos(ang) * Rx;
      const y = yAxis(t) + Math.sin(ang) * ry;
      if (prev) segs.push({ x0: prev.x, y0: prev.y, x1: x, y1: y, depth: Math.sin((ang + prev.ang) / 2), hue: t });
      prev = { x, y, ang };
    }
    segs.sort((a, b) => a.depth - b.depth); // far coils first so near ones occlude them
    for (const s of segs) {
      const front = (s.depth + 1) / 2; // 0 back → 1 front
      ctx.beginPath();
      ctx.moveTo(s.x0, s.y0);
      ctx.lineTo(s.x1, s.y1);
      ctx.strokeStyle = `hsl(${(s.hue * 320 + 5) % 360} 78% ${30 + front * 32}%)`;
      ctx.lineWidth = 3 + front * 4.5;
      ctx.globalAlpha = 0.38 + front * 0.62;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };

  const frame = (now: number) => {
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2;
    const pitch = Math.max(14, (H * 0.8) / (N2 + 1)); // vertical gap between coils
    const ry = pitch * 0.62;                          // coil ellipse half-height (< pitch → distinct coils)
    const Rx = Math.min(pitch * 2.6, W * 0.34);       // coil half-width
    const len = pitch * (N2 - 1);                     // spring axis length

    if (mode === 'drop') {
      const top = H * 0.12;
      const raw = reduced ? 1 : Math.min(1, (now - dropStart) / DROP_MS);
      const p = raw * raw * (3 - 2 * raw);
      const front = p; // collapse front travels top → bottom
      const frontY = top + front * len;
      const yAxis = (t: number) => {
        if (t <= front) return frontY - (front - t) * len * 0.2 * (1 - p); // bunched above the front
        return top + t * len; // still floating below it
      };
      drawHelix(cx, yAxis, Rx, ry, 0);
    } else {
      const top = (H - len) / 2 + (reduced ? 0 : Math.sin(now * 0.0015) * 6);
      const phase = reduced ? 0 : now * 0.0024;
      drawHelix(cx, (t) => top + t * len, Rx, ry, phase);
    }

    if (!reduced) raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  const ro = new ResizeObserver(() => {
    resize();
    if (reduced) frame(performance.now());
  });
  ro.observe(mount);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    if (canvas.parentNode === mount) mount.removeChild(canvas);
  };
}
