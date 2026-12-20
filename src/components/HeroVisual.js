import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

// Wireframe icosahedron inside two tilted orbit rings, with a shell of
// points — closer to an instrument diagram than a particle starfield.
// Eases toward the cursor, pauses off-screen / when the tab is hidden,
// and renders one still frame if the visitor prefers reduced motion.
function HeroVisual() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
      });
    } catch (err) {
      setFailed(true);
      return undefined;
    }

    const INK = 0x1b1712;
    const ACCENT = 0xc24e1d;
    const TEAL = 0x175e57;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 9;

    const group = new THREE.Group();
    scene.add(group);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.9, 1),
      new THREE.MeshBasicMaterial({
        color: INK,
        wireframe: true,
        transparent: true,
        opacity: 0.55,
      })
    );
    group.add(core);

    // faint solid inside, so the wireframe has something to sit on
    const inner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.55, 0),
      new THREE.MeshBasicMaterial({
        color: ACCENT,
        transparent: true,
        opacity: 0.14,
      })
    );
    group.add(inner);

    // point shell
    const shellCount = 420;
    const positions = new Float32Array(shellCount * 3);
    for (let i = 0; i < shellCount; i += 1) {
      const r = 2.7 + Math.random() * 0.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const shellGeo = new THREE.BufferGeometry();
    shellGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const shell = new THREE.Points(
      shellGeo,
      new THREE.PointsMaterial({
        color: TEAL,
        size: 0.045,
        transparent: true,
        opacity: 0.75,
      })
    );
    group.add(shell);

    function makeRing(radius, color, tiltX, tiltZ) {
      const ringGroup = new THREE.Group();
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.012, 8, 160),
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.8,
        })
      );
      ringGroup.add(ring);
      const satellite = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 20, 20),
        new THREE.MeshBasicMaterial({ color })
      );
      ringGroup.add(satellite);
      ringGroup.rotation.x = tiltX;
      ringGroup.rotation.z = tiltZ;
      group.add(ringGroup);
      return { group: ringGroup, satellite, radius };
    }
    const ringA = makeRing(3.05, ACCENT, Math.PI / 2.35, 0.35);
    const ringB = makeRing(3.45, TEAL, Math.PI / 1.75, -0.5);

    function placeSatellite(ring, angle) {
      ring.satellite.position.set(
        Math.cos(angle) * ring.radius,
        Math.sin(angle) * ring.radius,
        0
      );
    }

    function resize() {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      group.scale.setScalar(w < 420 ? 0.78 : 1);
    }
    resize();
    window.addEventListener('resize', resize);

    // cursor parallax, eased
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    function onPointerMove(e) {
      targetY = (e.clientX / window.innerWidth - 0.5) * 0.55;
      targetX = (e.clientY / window.innerHeight - 0.5) * 0.4;
    }
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!reducedMotion && finePointer) {
      window.addEventListener('pointermove', onPointerMove);
    }

    let heroVisible = true;
    let rafId = null;
    const clock = new THREE.Clock();

    function tick() {
      rafId = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();

      core.rotation.y = t * 0.16;
      core.rotation.x = Math.sin(t * 0.22) * 0.25;
      inner.rotation.y = -t * 0.1;
      inner.rotation.z = t * 0.06;
      shell.rotation.y = t * 0.045;
      placeSatellite(ringA, t * 0.55);
      placeSatellite(ringB, -t * 0.38 + 2.1);
      group.position.y = Math.sin(t * 0.8) * 0.12;

      currentX += (targetX - currentX) * 0.045;
      currentY += (targetY - currentY) * 0.045;
      group.rotation.x = currentX;
      group.rotation.y = currentY;

      renderer.render(scene, camera);
    }

    function syncLoop() {
      const shouldRun = heroVisible && !document.hidden && !reducedMotion;
      if (shouldRun && rafId === null) {
        rafId = requestAnimationFrame(tick);
      } else if (!shouldRun && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    let observer = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        heroVisible = entries[0].isIntersecting;
        syncLoop();
      });
      observer.observe(wrap);
    }
    document.addEventListener('visibilitychange', syncLoop);

    if (reducedMotion) {
      core.rotation.set(0.4, 0.7, 0);
      placeSatellite(ringA, 0.8);
      placeSatellite(ringB, 3.4);
      renderer.render(scene, camera);
    } else {
      syncLoop();
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', syncLoop);
      if (observer) observer.disconnect();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) obj.material.dispose();
      });
      renderer.dispose();
    };
  }, []);

  return (
    <div
      className={failed ? 'hero-visual no-webgl' : 'hero-visual'}
      aria-hidden="true"
      ref={wrapRef}
    >
      {!failed && <canvas className="hero-canvas" ref={canvasRef} />}
      <p className="hero-visual-caption">Move your cursor — it follows.</p>
    </div>
  );
}

export default HeroVisual;
