'use client';

import { useRef, useEffect } from 'react';
import * as THREE from 'three';

/**
 * SlinkyScene — a real 3D rainbow slinky (helix tube geometry) rendered with three.js.
 *
 * mode="hold" → the slinky tumbles down an endless isometric staircase (idle loop).
 * mode="drop" → released: the top coils collapse and accelerate while the bottom
 *               coil stays floating until the compression wave reaches it. Plays once.
 *
 * Notes:
 * - Orthographic camera at an Escher-ish iso angle for the "impossible stairs" feel.
 *   (A truly impossible Penrose loop is a 2D projection illusion and can't be real
 *   3D geometry — this is a real descending staircase that recycles infinitely.)
 * - Honors prefers-reduced-motion with a single static frame.
 * - three is loaded only on the client (this component is dynamically imported with
 *   ssr:false from the Reto section), so it stays out of the homepage's critical path.
 */

interface Props {
  mode: 'hold' | 'drop';
  dark?: boolean;
}

const COILS = 16;
const COIL_R = 1;
const WIRE_R = 0.075;
const SLINKY_H = 2.4;
const DROP_MS = 1250;

// Build the helix points for a given vertical-compression profile.
// compress(i01) returns the y for the coil fraction i01 ∈ [0,1] (0 = bottom, 1 = top).
function helixCurve(compress: (t: number) => number, segments: number) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;                  // 0 bottom → 1 top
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
    c.setHSL(uv.getX(i) % 1, 0.72, 0.55); // one full rainbow along the spring
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}

export default function SlinkyScene({ mode, dark = false }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let W = mount.clientWidth || 480;
    let H = mount.clientHeight || 320;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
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

    // lights
    scene.add(new THREE.AmbientLight(0xffffff, dark ? 0.55 : 0.75));
    const key = new THREE.DirectionalLight(0xffffff, 1.0);
    key.position.set(4, 8, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(dark ? 0x7fb0e0 : 0xbcd6ef, 0.5);
    rim.position.set(-5, 2, -4);
    scene.add(rim);

    const slinkyMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.3,
      metalness: 0.45,
    });

    // ---- the slinky mesh (rebuildable for the drop) ----
    const segments = COILS * 18;
    const initialGeo = new THREE.TubeGeometry(
      helixCurve((t) => (t - 0.5) * SLINKY_H, segments),
      segments,
      WIRE_R,
      8,
      false,
    );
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

    // ---- the staircase (hold) ----
    const stairGroup = new THREE.Group();
    const STEP_COUNT = 9;
    const STEP = new THREE.Vector3(-1.15, -0.62, -1.15); // descent vector per step
    const stepMat = new THREE.MeshStandardMaterial({
      color: dark ? 0x1a3450 : 0xe7e3dc,
      roughness: 0.9,
      metalness: 0.0,
    });
    const stepGeo = new THREE.BoxGeometry(1.7, 0.34, 1.7);
    const steps: THREE.Mesh[] = [];
    for (let i = 0; i < STEP_COUNT; i++) {
      const m = new THREE.Mesh(stepGeo, stepMat);
      steps.push(m);
      stairGroup.add(m);
    }
    scene.add(stairGroup);

    const placeSteps = (scroll: number) => {
      // scroll ∈ continuous "steps". place each step, recycling so it loops forever.
      for (let i = 0; i < STEP_COUNT; i++) {
        const k = i - ((scroll % 1) + 1) % 1; // sub-step offset
        const idx = k - Math.floor(STEP_COUNT / 2);
        steps[i].position.set(STEP.x * idx, STEP.y * idx, STEP.z * idx);
      }
    };

    const dropStart = performance.now();
    let raf = 0;

    const render = (now: number) => {
      if (mode === 'drop') {
        stairGroup.visible = false;
        const raw = reduced ? 1 : Math.min(1, (now - dropStart) / DROP_MS);
        const p = raw * raw * (3 - 2 * raw); // smoothstep
        const front = 1 - p;                 // collapse front fraction (1 top → 0 bottom)
        // top coils bunch toward the front; coils below the front keep their hang height.
        rebuildSlinky((t) => {
          const hangY = (t - 0.5) * SLINKY_H;
          if (t > front) {
            // collapsed: pull toward the front height, compressed
            const frontY = (front - 0.5) * SLINKY_H;
            const k = (t - front) / Math.max(1e-3, 1 - front);
            return frontY + k * 0.12 * SLINKY_H * (1 - p);
          }
          return hangY; // still floating
        });
        slinkyGroup.position.set(0, 0, 0);
        slinkyGroup.rotation.set(0, now * 0.0002, 0);
      } else {
        stairGroup.visible = true;
        const scroll = reduced ? 0 : now * 0.0005; // steps per ms
        placeSteps(scroll);
        // slinky tumbles in place while the staircase scrolls beneath → walks down
        const tumble = reduced ? 0.4 : now * 0.0016;
        slinkyGroup.position.set(0, Math.sin(now * 0.0016) * 0.12, 0);
        slinkyGroup.rotation.set(tumble, now * 0.0004, 0);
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
  }, [mode, dark]);

  return <div ref={mountRef} aria-hidden style={{ width: '100%', height: '100%', minHeight: 300, maxHeight: '62vh' }} />;
}
