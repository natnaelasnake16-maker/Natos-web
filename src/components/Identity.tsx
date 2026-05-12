import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Identity() {
  useEffect(() => {
    gsap.from('.identity-text > *', {
      scrollTrigger: { trigger: '#identity', start: 'top 70%', toggleActions: 'play none none none' },
      y: 50, duration: 1, stagger: 0.12, ease: 'power3.out'
    });
    
    const floatingSyms = gsap.utils.toArray('.geez-symbol.floating');
    floatingSyms.forEach((sym: any, i: number) => {
      gsap.to(sym, {
        scrollTrigger: { trigger: '#identity', start: 'top 80%', toggleActions: 'play none none none' }, opacity: 0.12, duration: 1.5, delay: i * 0.1, ease: 'power2.out'
      });
      gsap.to(sym, {
        y: `+=${Math.random()*30-15}`, x: `+=${Math.random()*20-10}`,
        duration: 3 + Math.random() * 2, repeat: -1, yoyo: true, ease: 'sine.inOut'
      });
    });
    
    gsap.from('.geez-symbol.main', {
      scrollTrigger: { trigger: '#identity', start: 'top 60%', toggleActions: 'play none none none' },
      scale: 0.5, duration: 1.5, ease: 'power3.out'
    });
    
    const handleMouseMove = (e: MouseEvent) => {
      const moveX = (e.clientX - window.innerWidth / 2) / 50;
      const moveY = (e.clientY - window.innerHeight / 2) / 50;
      document.querySelectorAll('.geez-symbol.floating').forEach((sym, i) => {
        const depth = (i + 1) * 0.5;
        (sym as HTMLElement).style.transform = `translate(${moveX * depth}px, ${moveY * depth}px)`;
      });
    };
    document.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section className="section identity-section" id="identity">
      <div className="identity-container">
        <div className="identity-text">
          <div className="section-label">Chapter 01</div>
          <h2 className="identity-title">What <span>ናቶስ</span> Actually Is</h2>
          <p className="identity-body">
            ናቶስ is not a media page. It is not a fan channel. It is not content. It is a 
            <strong style={{color: 'var(--ember)'}}> cinematic archive</strong> — a deliberate act of documentation 
            and interrogation of Ethiopian history, culture, memory, identity, and psychological reality.
          </p>
          <p className="identity-body">
            The name exists between languages, between identities, between the modern Ethiopian and the ancient one. That tension is intentional. That tension is the point.
          </p>
          <div className="identity-quote" style={{ borderLeft: '1px solid var(--ember)', color: 'var(--gold)', fontStyle: 'italic', paddingLeft: '24px', marginTop: '40px' }}>
            "We are not a music channel that talks about Ethiopia. We are Ethiopia — talking to itself."
          </div>
        </div>
        <div className="geez-display" id="geez-display" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <div style={{ position: 'absolute', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(232,83,26,0.1) 0%, transparent 70%)', zIndex: 0 }}></div>
          <div className="geez-symbol main" style={{ fontSize: '360px', opacity: 0.08, zIndex: 1, textShadow: '0 0 80px rgba(232,83,26,0.1)' }}>ፊ</div>
        </div>
      </div>
    </section>
  );
}
