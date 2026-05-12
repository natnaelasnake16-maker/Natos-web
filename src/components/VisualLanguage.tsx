import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function VisualLanguage() {
  useEffect(() => {
    gsap.from('.vis-lang-text > *', {
      scrollTrigger: { trigger: '#visual-language', start: 'top 75%', toggleActions: 'play none none none' },
      y: 40, duration: 1, stagger: 0.15, ease: 'power3.out'
    });

    gsap.from('.vis-lang-divider', {
      scrollTrigger: { trigger: '#visual-language', start: 'top 60%', toggleActions: 'play none none none' },
      scaleY: 0, duration: 1.5, ease: 'power3.out', transformOrigin: 'top center'
    });

    gsap.to('.vis-img', {
      scrollTrigger: { trigger: '#visual-language', start: 'top bottom', end: 'bottom top', scrub: 1 },
      y: (i) => (i % 2 === 0 ? -60 : 40),
      rotateZ: (i) => (i % 2 === 0 ? 2 : -2),
      ease: 'none'
    });

    return () => { ScrollTrigger.getAll().filter(t => t.vars?.trigger?.closest && (t.vars.trigger.closest(`#${file.replace(".tsx","")}`)) ).forEach(t => t.kill()); };
  }, []);

  return (
    <section className="section" id="visual-language" style={{ background: 'var(--void)', minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '120px 60px' }}>
      <div style={{ maxWidth: '1400px', width: '100%', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '60px', alignItems: 'center' }}>
        
        {/* Left: Text */}
        <div className="vis-lang-text">
          <div className="section-label" style={{ color: 'var(--ash)' }}>VISUAL DIRECTION</div>
          <h2 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(32px, 4vw, 56px)', color: 'var(--parchment)', marginTop: '20px', lineHeight: 1.2 }}>
            The Aesthetic Is Remembered.<br/>Not Designed.
          </h2>
          <div style={{ marginTop: '40px', color: 'var(--ash)', fontSize: '15px', lineHeight: 1.8 }}>
            <p style={{ marginBottom: '20px' }}>ናቶስ looks like something recovered from fire.</p>
            <p style={{ marginBottom: '10px' }}>A photograph found in a drawer.</p>
            <p style={{ marginBottom: '10px' }}>A name carved into stone.</p>
            <p style={{ marginBottom: '10px' }}>A candle in a room no one wanted to enter.</p>
            <p style={{ marginBottom: '20px' }}>A face that refuses to become a symbol.</p>
            <p>The visual language is built from darkness, amber, blood, ash, parchment, grain, and silence.</p>
          </div>
        </div>

        {/* Center: Divider */}
        <div className="vis-lang-divider" style={{ width: '1px', height: '100%', minHeight: '400px', background: 'linear-gradient(to bottom, transparent, var(--ember), transparent)', opacity: 0.6, filter: 'drop-shadow(0 0 10px rgba(232,83,26,0.8))' }}></div>

        {/* Right: Collage */}
        <div style={{ position: 'relative', height: '600px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {[
            { top: '10%', left: '10%', width: '220px', height: '280px', zIndex: 1, rot: '-4deg' },
            { top: '30%', left: '40%', width: '260px', height: '320px', zIndex: 3, rot: '2deg' },
            { top: '50%', left: '0%', width: '200px', height: '200px', zIndex: 2, rot: '6deg' },
            { top: '20%', left: '70%', width: '180px', height: '240px', zIndex: 2, rot: '-3deg' },
            { top: '65%', left: '50%', width: '240px', height: '180px', zIndex: 4, rot: '-1deg' }
          ].map((pos, i) => (
            <div key={i} className="vis-img" style={{
              position: 'absolute',
              top: pos.top, left: pos.left, width: pos.width, height: pos.height, zIndex: pos.zIndex,
              transform: `rotate(${pos.rot})`,
              background: '#0a0a0a',
              border: '1px solid rgba(237,229,216,0.10)',
              borderRadius: '14px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
              overflow: 'hidden'
            }}>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(232,83,26,0.1), transparent)', mixBlendMode: 'overlay' }}></div>
              <div style={{ position: 'absolute', inset: 0.5, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
