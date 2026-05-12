import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Voice() {
  useEffect(() => {
    gsap.from('.voice-title', {
      scrollTrigger: { trigger: '#voice', start: 'top 70%', toggleActions: 'play none none none' },
      y: 40, duration: 1.2, ease: 'power3.out'
    });
    
    gsap.from('.platform-card', {
      scrollTrigger: { trigger: '.voice-grid', start: 'top 80%', toggleActions: 'play none none none' },
      y: 50, duration: 1, stagger: 0.15, ease: 'power3.out'
    });

    return () => { ScrollTrigger.getAll().filter(t => t.vars?.trigger?.closest && (t.vars.trigger.closest(`#${file.replace(".tsx","")}`)) ).forEach(t => t.kill()); };
  }, []);

  return (
    <section className="section voice-section" id="voice">
      <div className="voice-container" style={{ maxWidth: '1400px', width: '100%', margin: '0 auto' }}>
        <div className="section-label" style={{ justifyContent: 'center' }}>Chapter 08</div>
        <h2 className="voice-title" style={{ textAlign: 'center', marginBottom: '80px' }}>How ናቶስ Speaks</h2>
        
        <div className="platform-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '20px'
        }}>
          {[
            { name: 'TikTok', temp: 'The Spark', desc: 'Short cinematic provocation designed to stop the scroll.', freq: '3–5 videos / week', lineType: 'spark' },
            { name: 'Instagram', temp: 'The Archive Wall', desc: 'Carousels, portraits, visual statements, and grid-based memory.', freq: '4–5 posts / week', lineType: 'steady' },
            { name: 'X / Twitter', temp: 'The Shrapnel', desc: 'Sharp lines, threads, and contradictions stated without decoration.', freq: 'Daily lines + weekly thread', lineType: 'broken' },
            { name: 'Telegram', temp: 'The Chamber', desc: 'Long essays, documents, context, and raw thought.', freq: '2–3 essays / week', lineType: 'glow' },
            { name: 'LinkedIn', temp: 'The Reckoning', desc: 'Structured analysis for diaspora professionals, institutions, and serious discourse.', freq: '2 posts / week', lineType: 'structured' }
          ].map((plat, i) => (
            <div key={i} className="platform-card" style={{
              background: 'rgba(237,229,216,0.03)',
              border: '1px solid rgba(196,185,168,0.10)',
              borderRadius: '12px',
              padding: '30px 24px',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex', flexDirection: 'column',
              transition: 'all 0.4s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(232,83,26,0.4)';
              e.currentTarget.style.background = 'rgba(232,83,26,0.05)';
              const glow = e.currentTarget.querySelector('.plat-glow') as HTMLElement;
              if(glow) glow.style.opacity = '1';
              const line = e.currentTarget.querySelector('.temp-line-anim') as HTMLElement;
              if(line) line.style.transform = 'translateY(0)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(196,185,168,0.10)';
              e.currentTarget.style.background = 'rgba(237,229,216,0.03)';
              const glow = e.currentTarget.querySelector('.plat-glow') as HTMLElement;
              if(glow) glow.style.opacity = '0';
              const line = e.currentTarget.querySelector('.temp-line-anim') as HTMLElement;
              if(line) line.style.transform = 'translateY(100%)';
            }}>
              <div className="plat-glow" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at bottom, rgba(232,83,26,0.1) 0%, transparent 70%)', transition: 'opacity 0.4s ease', pointerEvents: 'none' }}></div>
              
              <div style={{ display: 'flex', gap: '16px', flex: 1 }}>
                <div style={{ position: 'relative', width: '2px', background: 'rgba(196,185,168,0.1)', overflow: 'hidden' }}>
                  <div className="temp-line-anim" style={{
                    position: 'absolute', bottom: 0, left: 0, width: '100%', height: '100%',
                    background: plat.lineType === 'spark' ? 'linear-gradient(to top, transparent, var(--flame))' :
                                plat.lineType === 'steady' ? 'var(--ember)' :
                                plat.lineType === 'broken' ? 'repeating-linear-gradient(to top, var(--ember) 0, var(--ember) 4px, transparent 4px, transparent 8px)' :
                                plat.lineType === 'glow' ? 'linear-gradient(to top, var(--blood), var(--flame))' :
                                'linear-gradient(to top, var(--gold), transparent)',
                    transform: 'translateY(100%)', transition: 'transform 0.6s cubic-bezier(0.16,1,0.3,1)'
                  }}></div>
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: '13px', letterSpacing: '2px', color: 'var(--parchment)', textTransform: 'uppercase' }}>{plat.name}</h3>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '16px', color: 'var(--gold)', marginTop: '8px' }}>{plat.temp}</h4>
                  <p style={{ fontSize: '13px', color: 'var(--ash)', lineHeight: 1.6, marginTop: '20px', flex: 1 }}>{plat.desc}</p>
                  <div style={{ marginTop: '24px', fontSize: '10px', fontFamily: "'Cinzel', serif", color: 'var(--ember)', textTransform: 'uppercase', letterSpacing: '1px' }}>{plat.freq}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
