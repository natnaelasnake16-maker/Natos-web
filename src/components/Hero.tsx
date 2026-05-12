import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP Animations
    const startAnimations = () => {
      gsap.to('.hero-title', { opacity: 1, y: 0, duration: 1.4, ease: 'power3.out', delay: 0.3 });
      gsap.to('.hero-subtitle', { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', delay: 0.7 });
      gsap.to('.hero-tagline', { opacity: 1, duration: 1.3, ease: 'power3.out', delay: 1.1 });
      gsap.to('.scroll-indicator', { opacity: 1, duration: 0.8, delay: 1.8 });
    };

    window.addEventListener('loaderFinished', startAnimations);
    
    // In case loader is already hidden or we missed the event
    if (document.getElementById('loader')?.classList.contains('hidden')) {
      startAnimations();
    }

    gsap.to('.hero-content', {
      scrollTrigger: { trigger: '.hero', start: 'top top', end: '50% top', scrub: true },
      y: -150, opacity: 0
    });

    // 3D Candle
    const cvs = canvasRef.current;
    if (!cvs) return;

    const scn = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    const rnd = new THREE.WebGLRenderer({ canvas: cvs, alpha: true, antialias: true, powerPreference: 'high-performance' });
    rnd.setSize(window.innerWidth, window.innerHeight);
    rnd.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rnd.toneMapping = THREE.ACESFilmicToneMapping;
    rnd.toneMappingExposure = 1.3;

    // Wax body
    const waxGeo = new THREE.CylinderGeometry(0.7, 0.85, 3.5, 48, 8);
    const waxMat = new THREE.MeshStandardMaterial({
      color: 0xEDE5D8, roughness: 0.4, metalness: 0.05,
      emissive: 0x1a0d05, emissiveIntensity: 0.08
    });
    const waxBody = new THREE.Mesh(waxGeo, waxMat);
    waxBody.position.y = -0.5;
    scn.add(waxBody);

    // Melted pool
    const poolGeo = new THREE.CylinderGeometry(0.75, 0.65, 0.15, 48);
    const poolMat = new THREE.MeshStandardMaterial({ color: 0xF0E0CC, roughness: 0.25, metalness: 0.02 });
    const pool = new THREE.Mesh(poolGeo, poolMat);
    pool.position.y = 1.35;
    scn.add(pool);

    // Wick
    const wickGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.5, 8);
    const wickMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
    const wickMesh = new THREE.Mesh(wickGeo, wickMat);
    wickMesh.position.y = 1.65;
    scn.add(wickMesh);

    // Wick glow
    const wickGlowGeo = new THREE.SphereGeometry(0.04, 8, 8);
    const wickGlowMat = new THREE.MeshBasicMaterial({ color: 0xff6600 });
    const wickGlow = new THREE.Mesh(wickGlowGeo, wickGlowMat);
    wickGlow.position.y = 1.9;
    scn.add(wickGlow);

    // Flame shape
    const fShape = new THREE.Shape();
    fShape.moveTo(0, 0);
    fShape.bezierCurveTo(0.18, 0.15, 0.22, 0.45, 0, 1.1);
    fShape.bezierCurveTo(-0.22, 0.45, -0.18, 0.15, 0, 0);
    const fGeo = new THREE.ExtrudeGeometry(fShape, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 4 });

    // Outer flame
    const fMat = new THREE.MeshBasicMaterial({ color: 0xE8531A, transparent: true, opacity: 0.75, side: THREE.DoubleSide });
    const fMesh = new THREE.Mesh(fGeo, fMat);
    fMesh.position.y = 1.85;
    fMesh.scale.set(0.55, 0.55, 0.55);
    scn.add(fMesh);

    // Mid flame
    const fMidGeo = fGeo.clone();
    const fMidMat = new THREE.MeshBasicMaterial({ color: 0xFF6B2C, transparent: true, opacity: 0.6, side: THREE.DoubleSide });
    const fMid = new THREE.Mesh(fMidGeo, fMidMat);
    fMid.position.y = 1.9;
    fMid.scale.set(0.38, 0.48, 0.38);
    scn.add(fMid);

    // Core
    const fCoreGeo = fGeo.clone();
    const fCoreMat = new THREE.MeshBasicMaterial({ color: 0xFFDD88, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
    const fCore = new THREE.Mesh(fCoreGeo, fCoreMat);
    fCore.position.y = 1.95;
    fCore.scale.set(0.22, 0.35, 0.22);
    scn.add(fCore);

    // Glow sprites
    const glowGeo = new THREE.PlaneGeometry(3, 3);
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0xE8531A, transparent: true, opacity: 0.12,
      side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const glowMesh = new THREE.Mesh(glowGeo, glowMat);
    glowMesh.position.y = 2.5;
    glowMesh.lookAt(cam.position);
    scn.add(glowMesh);

    const glow2Mat = new THREE.MeshBasicMaterial({
      color: 0xF5A012, transparent: true, opacity: 0.08,
      side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const glow2Mesh = new THREE.Mesh(glowGeo.clone(), glow2Mat);
    glow2Mesh.scale.set(1.5, 1.5, 1.5);
    glow2Mesh.position.y = 2.3;
    glow2Mesh.lookAt(cam.position);
    scn.add(glow2Mesh);

    // Lights
    const pLight = new THREE.PointLight(0xE8531A, 2.5, 20);
    pLight.position.set(0, 2.4, 0.5);
    scn.add(pLight);
    const pLight2 = new THREE.PointLight(0xFF8800, 1.2, 12);
    pLight2.position.set(0, 2.8, 0);
    scn.add(pLight2);
    const pLight3 = new THREE.PointLight(0xFFCC66, 0.6, 8);
    pLight3.position.set(0.3, 2.2, 0.3);
    scn.add(pLight3);
    const amb = new THREE.AmbientLight(0x07060A, 0.25);
    scn.add(amb);
    const rim = new THREE.DirectionalLight(0x7A1A1A, 0.4);
    rim.position.set(-4, 2, -4);
    scn.add(rim);
    const fill = new THREE.DirectionalLight(0x332211, 0.2);
    fill.position.set(4, 0, 4);
    scn.add(fill);

    cam.position.set(0, 0.8, 5.5);
    cam.lookAt(0, 1.5, 0);

    // Mouse wind
    let windX = 0, windTargetX = 0;
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = cvs.getBoundingClientRect();
      const ndcX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ndcY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      const mouseWorldX = ndcX * 3;
      const mouseWorldY = ndcY * 3;
      const dist = Math.sqrt(mouseWorldX * mouseWorldX + (mouseWorldY - 2) * (mouseWorldY - 2));
      const mouseNearFlame = dist < 2.5;
      windTargetX = mouseNearFlame ? -ndcX * 0.6 : 0;
    };
    
    window.addEventListener('mousemove', handleMouseMove);

    let t = 0;
    let animationFrameId: number;
    
    function animate() {
      t += 0.016;
      windX += (windTargetX - windX) * 0.06;
      const flicker = Math.sin(t * 12) * 0.08 + Math.sin(t * 23.7) * 0.05 + Math.sin(t * 37.3) * 0.03 + Math.sin(t * 51) * 0.02;
      const breathe = Math.sin(t * 1.8) * 0.04;
      const noise = (Math.random() - 0.5) * 0.03;
      const totalSkew = windX + flicker * 0.3;

      fMesh.scale.y = 0.55 + breathe + flicker * 0.5 + noise;
      fMesh.scale.x = 0.55 - flicker * 0.2;
      fMesh.rotation.z = totalSkew * 0.8;
      fMesh.position.x = windX * 0.3;

      fMid.scale.y = 0.48 + breathe * 0.8 + flicker * 0.6;
      fMid.scale.x = 0.38 - flicker * 0.15;
      fMid.rotation.z = totalSkew * 0.9;
      fMid.position.x = windX * 0.25;

      fCore.scale.y = 0.35 + breathe * 0.6 + flicker * 0.4;
      fCore.scale.x = 0.22 - flicker * 0.1;
      fCore.rotation.z = totalSkew * 1.1;
      fCore.position.x = windX * 0.2;

      wickGlow.scale.setScalar(1 + flicker * 0.5);
      wickGlowMat.color.setHSL(0.08 + flicker * 0.02, 1, 0.5 + flicker * 0.1);

      pLight.intensity = 2.5 + flicker * 1.5 + breathe;
      pLight2.intensity = 1.2 + flicker * 0.8;
      pLight3.intensity = 0.6 + flicker * 0.4;

      glowMat.opacity = 0.1 + flicker * 0.05 + breathe * 0.03;
      glow2Mat.opacity = 0.07 + flicker * 0.03;
      glowMesh.scale.setScalar(1 + breathe * 0.1);
      glow2Mesh.scale.setScalar(1.5 + breathe * 0.15);
      glowMesh.lookAt(cam.position);
      glow2Mesh.lookAt(cam.position);

      const hue = 0.05 + Math.sin(t * 2.5) * 0.015 + flicker * 0.01;
      fMat.color.setHSL(hue, 0.92, 0.52);
      fMidMat.color.setHSL(hue + 0.03, 0.9, 0.58);
      fCoreMat.color.setHSL(hue + 0.06, 0.7, 0.75);
      waxMat.emissiveIntensity = 0.08 + flicker * 0.04;

      cam.position.x = Math.sin(t * 0.3) * 0.05;
      cam.position.y = 0.8 + Math.sin(t * 0.5) * 0.03;
      cam.lookAt(0, 1.6, 0);

      rnd.render(scn, cam);
      animationFrameId = requestAnimationFrame(animate);
    }
    animate();

    const handleResize = () => {
      cam.aspect = window.innerWidth / window.innerHeight;
      cam.updateProjectionMatrix();
      rnd.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Particles
    const pContainer = particlesRef.current;
    const pPool: { element: HTMLElement, active: boolean, x?: number, y?: number, vx?: number, vy?: number, life?: number, decay?: number }[] = [];
    const maxP = 25;
    
    function spawnParticle() {
      let p = pPool.find(x => !x.active);
      if (!p) {
        if (pPool.length >= maxP || !pContainer) return;
        const el = document.createElement('div');
        el.className = 'particle';
        pContainer.appendChild(el);
        p = { element: el, active: false };
        pPool.push(p);
      }
      const size = Math.random() * 5 + 2;
      p.element.style.cssText = `position:absolute;width:${size}px;height:${size}px;background:radial-gradient(circle,rgba(232,83,26,${Math.random()*0.5+0.2}),transparent);border-radius:50%;filter:blur(${Math.random()*2+1}px);left:${window.innerWidth/2+(Math.random()-0.5)*50}px;top:${window.innerHeight/2-60}px;`;
      p.x = window.innerWidth / 2 + (Math.random() - 0.5) * 50;
      p.y = window.innerHeight / 2 - 60;
      p.vx = (Math.random() - 0.5) * 0.4;
      p.vy = -Math.random() * 1.2 - 0.3;
      p.life = 1;
      p.decay = Math.random() * 0.008 + 0.004;
      p.active = true;
      p.element.style.display = 'block';
    }

    let particlesRafId: number;
    function updateParticles() {
      let activeCount = 0;
      for (const p of pPool) {
        if (!p.active) continue;
        activeCount++;
        p.x! += p.vx! + Math.sin(Date.now() * 0.001 + pPool.indexOf(p)) * 0.2;
        p.y! += p.vy!;
        p.life! -= p.decay!;
        p.element.style.left = p.x + 'px';
        p.element.style.top = p.y + 'px';
        p.element.style.opacity = p.life!.toString();
        p.element.style.transform = `scale(${p.life})`;
        if (p.life! <= 0) { p.active = false; p.element.style.display = 'none'; }
      }
      if (activeCount < maxP && Math.random() > 0.3) spawnParticle();
      particlesRafId = requestAnimationFrame(updateParticles);
    }
    updateParticles();

    return () => {
      window.removeEventListener('loaderFinished', startAnimations);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      cancelAnimationFrame(particlesRafId);
      rnd.dispose();
    };
  }, []);

  return (
    <section className="hero" id="hero">
      <canvas id="candle-canvas" ref={canvasRef}></canvas>
      <div className="flame-particles" id="flame-particles" ref={particlesRef}></div>
      <div className="hero-content">
        <h1 className="hero-title" id="hero-title">ናቶስ</h1>
        <p className="hero-subtitle" id="hero-subtitle">A Cinematic Ethiopian Archive</p>
        <p className="hero-tagline" id="hero-tagline">"We are not a music channel that talks about Ethiopia. We are Ethiopia — talking to itself."</p>
      </div>
      <div className="scroll-indicator" id="scroll-indicator">
        <span className="scroll-text">Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
}
