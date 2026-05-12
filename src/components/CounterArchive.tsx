import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CounterArchive() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.counter-card', {
        scrollTrigger: { trigger: '#counter-archive', start: 'top 75%' },
        y: 60, duration: 1, stagger: 0.2, ease: 'power3.out'
      });
      gsap.from('#counter-archive .section-label, #counter-archive h2, #counter-archive .counter-subtitle', {
        scrollTrigger: { trigger: '#counter-archive', start: 'top 75%' },
        y: 30, duration: 0.9, stagger: 0.1, ease: 'power3.out'
      });
    });
    return () => ctx.revert();
  }, []);

  const pairs = [
    {
      cold: { label: 'What They Said', text: '"Ethiopia is the cradle of mankind but a land of famine."', source: '— Western Documentary, 1984' },
      hot:  { label: 'What We Know', text: 'Ethiopia fed itself for 3,000 years before colonial borders and structural debt rewrote the story.', source: '— ናቶስ Archive' },
      icon: '𓂀', num: '፩'
    },
    {
      cold: { label: 'The Frame', text: '"Ethiopians need our help to develop modern institutions."', source: '— NGO Report, 2012' },
      hot:  { label: 'The Counter', text: 'Axum built an obelisk that stood for 1,700 years. The question is not capacity. The question is who holds the camera.', source: '— ናቶስ Archive' },
      icon: '𓃭', num: '፪'
    },
    {
      cold: { label: 'The Myth', text: '"Ethiopian culture is disappearing and must be preserved."', source: '— Cultural Tourism Report' },
      hot:  { label: 'The Truth', text: 'Culture is not a museum piece. It is a living argument. It evolves or it performs. ናቶስ does not preserve — it asks.', source: '— ናቶስ Archive' },
      icon: '𓅓', num: '፫'
    },
  ];

  return (
    <section className="section poster-section" id="counter-archive" style={{ background: 'linear-gradient(180deg, var(--void), rgba(24,7,7,0.4), var(--void))' }}>
      <div style={{ maxWidth: '1400px', width: '100%', position: 'relative', zIndex: 2 }}>

        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>Chapter 08</div>
          <h2 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(32px, 4vw, 56px)', color: 'var(--parchment)', marginTop: '16px' }}>
            The Counter-Archive
          </h2>
          <p className="counter-subtitle" style={{ color: 'var(--ash)', maxWidth: '600px', margin: '20px auto 0', lineHeight: 1.8, fontSize: '15px' }}>
            For every image built to diminish, ናቶስ places a counter. Not a correction — a revelation.
          </p>
        </div>

        {/* Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {pairs.map((pair, i) => (
            <div key={i} className="counter-card" style={{
              display: 'grid', gridTemplateColumns: '1fr 80px 1fr', gap: '0',
              border: '1px solid rgba(201,144,58,0.08)',
              background: 'rgba(122,26,26,0.03)',
              position: 'relative', overflow: 'hidden',
              transition: 'border-color 0.4s ease'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(232,83,26,0.25)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(201,144,58,0.08)'; }}
            >
              {/* Ember glow on hover */}
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(232,83,26,0.04), transparent 70%)', pointerEvents: 'none' }}></div>

              {/* Cold Side */}
              <div style={{ padding: '48px 40px', background: 'rgba(5,4,7,0.6)', position: 'relative' }}>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: '10px', letterSpacing: '3px', color: 'rgba(196,185,168,0.4)', textTransform: 'uppercase', marginBottom: '20px' }}>{pair.cold.label}</div>
                <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '17px', color: 'rgba(237,229,216,0.6)', lineHeight: 1.8, marginBottom: '24px' }}>{pair.cold.text}</p>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: '10px', color: 'rgba(196,185,168,0.3)', letterSpacing: '1px' }}>{pair.cold.source}</div>
              </div>

              {/* Center Divider */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', background: 'rgba(18,12,10,0.8)' }}>
                <div style={{ width: '1px', flex: 1, background: 'linear-gradient(to bottom, transparent, rgba(232,83,26,0.4), transparent)' }}></div>
                <div style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: '28px', color: 'var(--ember)', margin: '16px 0', textShadow: '0 0 20px rgba(232,83,26,0.4)' }}>{pair.icon}</div>
                <div style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: '18px', color: 'var(--gold)', opacity: 0.5 }}>{pair.num}</div>
                <div style={{ width: '1px', flex: 1, background: 'linear-gradient(to bottom, transparent, rgba(232,83,26,0.4), transparent)' }}></div>
              </div>

              {/* Hot Side */}
              <div style={{ padding: '48px 40px', background: 'rgba(24,7,7,0.4)', position: 'relative' }}>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: '10px', letterSpacing: '3px', color: 'var(--ember)', textTransform: 'uppercase', marginBottom: '20px' }}>{pair.hot.label}</div>
                <p style={{ fontSize: '16px', color: 'var(--parchment)', lineHeight: 1.8, marginBottom: '24px' }}>{pair.hot.text}</p>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: '10px', color: 'var(--gold)', letterSpacing: '1px', opacity: 0.6 }}>{pair.hot.source}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
