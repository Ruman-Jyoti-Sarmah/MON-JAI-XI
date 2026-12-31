import { useEffect, useRef, useState } from 'react';
import jerseyFront from '../assets/jersey/jersey-front.png';
import jerseyBack from '../assets/jersey/jersey-back.png';

const CLOTH_W = 2.35;
const CLOTH_H = 2.95;
const SEG_X = 36;
const SEG_Y = 44;

// Real 3D jersey rendered with WebGL (three.js).
// A curved cloth mesh carries the front image on one side and the back image on the other.
// Drag to rotate. Pass `progress` (a framer-motion MotionValue) to spin it with page scroll.
// three.js is loaded on demand, so other pages stay light.
export default function Jersey3D({ progress = null, side = 'front', interactive = true, className = '' }) {
  const mountRef = useRef(null);
  const sideRef = useRef(side);
  const progressRef = useRef(progress);
  const interactiveRef = useRef(interactive);
  const [failed, setFailed] = useState(false);

  sideRef.current = side;
  progressRef.current = progress;
  interactiveRef.current = interactive;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let cleanup = () => {};
    let disposed = false;

    import('three')
      .then((THREE) => {
        if (disposed) return;
        cleanup = startScene(THREE, mount);
      })
      .catch(() => {
        if (!disposed) setFailed(true);
      });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  function startScene(THREE, mount) {
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (err) {
      setFailed(true);
      return () => {};
    }

    const width = mount.clientWidth || 400;
    const height = mount.clientHeight || 500;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.className = 'jersey-canvas-el';
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', '3D model of the MON-JAI-XI cricket jersey');
    mount.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 60);
    camera.position.set(0, 0.02, 6.6);

    scene.add(new THREE.HemisphereLight(0xdfe9ff, 0x1b2440, 1.0));
    const key = new THREE.DirectionalLight(0xffffff, 1.7);
    key.position.set(3.5, 5, 7);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x9db8ff, 0.5);
    fill.position.set(-4, 2, 3);
    scene.add(fill);
    const rimGold = new THREE.PointLight(0xffc24a, 28, 14, 2);
    rimGold.position.set(-3.6, 1.6, 3.4);
    scene.add(rimGold);
    const rimBlue = new THREE.PointLight(0x3b82f6, 22, 14, 2);
    rimBlue.position.set(3.8, -1.8, 3.2);
    scene.add(rimBlue);

    // Cloth mesh
    const geometry = new THREE.PlaneGeometry(CLOTH_W, CLOTH_H, SEG_X, SEG_Y);
    const posAttr = geometry.attributes.position;
    const base = Float32Array.from(posAttr.array);

    const loader = new THREE.TextureLoader();
    const frontTex = loader.load(jerseyFront);
    const backTex = loader.load(jerseyBack);
    for (const tex of [frontTex, backTex]) {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    }

    const clothMaterial = {
      transparent: true,
      alphaTest: 0.25,
      roughness: 0.6,
      metalness: 0.04,
      sheen: 0.9,
      sheenRoughness: 0.5,
      sheenColor: new THREE.Color(0x6ea8ff),
      clearcoat: 0.28,
      clearcoatRoughness: 0.5,
    };
    const frontMat = new THREE.MeshPhysicalMaterial({ map: frontTex, ...clothMaterial });
    const backMat = new THREE.MeshPhysicalMaterial({ map: backTex, ...clothMaterial });

    const group = new THREE.Group();
    const front = new THREE.Mesh(geometry, frontMat);
    front.position.z = 0.012;
    const back = new THREE.Mesh(geometry, backMat);
    back.position.z = -0.012;
    back.rotation.y = Math.PI;
    group.add(front, back);
    scene.add(group);

    const updateCloth = (t) => {
      const arr = posAttr.array;
      for (let i = 0; i < posAttr.count; i += 1) {
        const j = i * 3;
        const x = base[j];
        const y = base[j + 1];
        const nx = x / (CLOTH_W / 2);
        const ny = y / (CLOTH_H / 2);
        const dome = 0.44 * Math.cos(nx * 1.32) * Math.cos(ny * 1.18);
        const wave =
          0.045 * Math.sin(x * 2.4 + t * 1.7) * Math.cos(y * 1.9 - t * 1.2) +
          0.028 * Math.sin(y * 2.8 - t * 2.1 + x * 1.3) +
          0.012 * Math.sin(x * 5.1 - t * 3.0);
        arr[j + 2] = dome + wave;
      }
      posAttr.needsUpdate = true;
      geometry.computeVertexNormals();
    };

    // Interaction state
    const state = {
      drag: false,
      lastX: 0,
      lastY: 0,
      dragY: 0,
      dragX: 0,
      base: sideRef.current === 'back' ? Math.PI : 0,
      hoverX: 0,
      hoverY: 0,
    };

    const onDown = (e) => {
      if (!interactiveRef.current) return;
      state.drag = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      canvas.style.cursor = 'grabbing';
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch (err) {
        /* ignore */
      }
    };
    const onMove = (e) => {
      if (!interactiveRef.current) return;
      if (state.drag) {
        state.dragY += (e.clientX - state.lastX) * 0.012;
        state.dragX = Math.max(-0.55, Math.min(0.55, state.dragX + (e.clientY - state.lastY) * 0.008));
        state.lastX = e.clientX;
        state.lastY = e.clientY;
        return;
      }
      const r = mount.getBoundingClientRect();
      if (!r.width || !r.height) return;
      state.hoverX = ((e.clientX - r.left) / r.width - 0.5) * 2;
      state.hoverY = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onUp = (e) => {
      state.drag = false;
      state.dragX *= 0.4;
      canvas.style.cursor = 'grab';
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch (err) {
        /* ignore */
      }
    };
    const onLeave = () => {
      state.drag = false;
      state.hoverX = 0;
      state.hoverY = 0;
    };

    if (interactiveRef.current) {
      canvas.style.cursor = 'grab';
      canvas.style.touchAction = 'pan-y';
      canvas.addEventListener('pointerdown', onDown);
      canvas.addEventListener('pointermove', onMove);
      canvas.addEventListener('pointerup', onUp);
      canvas.addEventListener('pointercancel', onUp);
      canvas.addEventListener('pointerleave', onLeave);
    }

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wrapAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();
      updateCloth(reduce ? 0 : t);

      const p = progressRef.current ? progressRef.current.get() : null;
      const target = p !== null ? -p * Math.PI : sideRef.current === 'back' ? Math.PI : 0;
      state.base += wrapAngle(target - state.base) * 0.1;

      const sway = reduce ? 0 : Math.sin(t * (p !== null ? 0.6 : 0.8)) * (p !== null ? 0.1 : 0.22);
      group.rotation.y = state.base + state.dragY + sway + state.hoverX * 0.28;
      group.rotation.x = -state.hoverY * 0.16 + state.dragX;
      group.position.y = reduce ? 0 : Math.sin(t * 1.1) * 0.05;

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('pointerleave', onLeave);
      geometry.dispose();
      frontMat.dispose();
      backMat.dispose();
      frontTex.dispose();
      backTex.dispose();
      renderer.dispose();
      if (canvas.parentNode === mount) mount.removeChild(canvas);
    };
  }

  if (failed) {
    return (
      <img
        src={side === 'back' ? jerseyBack : jerseyFront}
        alt="MON-JAI-XI jersey"
        className={`jersey-canvas ${className}`}
      />
    );
  }

  return <div ref={mountRef} className={`jersey-canvas ${className}`} />;
}
