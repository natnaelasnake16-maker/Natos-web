import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function LatestArchive() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('#latest-archive .section-label, #latest-archive h2, #latest-archive .latest-subtitle', {
        scrollTrigger: { trigger: '#latest-archive', start: 'top 75%' },
        y: 30, duration: 0.9, stagger: 0.1, ease: 'power3.out'
      });
      gsap.from('.latest-card', {
        scrollTrigger: { trigger: '.latest-grid', start: 'top 80%' },
        y: 60, duration: 1, stagger: 0.15, ease: 'power3.out'
      });
    });
    return () => ctx.revert();
  }, []);

  const items = [
    {
      type: 'question', typeAm: 'ጥያቄ', symbol: '𓂀',
      title: 'በምን ቋንቋ ነው ሕልምህ?',
      titleEn: 'What language do you dream in?',
      desc: 'Language is not grammar. It is where the deepest self lives. If it is no longer your mother tongue, what does that mean?',
      heat: 'The Question', featured: true
    },
    {
      type: 'mirror', typeAm: 'መስተዋቱ', symbol: '𓃭',
      title: 'Lalibela ሠራን። ዛሬ እምነት እናስገባለን።',
      titleEn: 'We Built Lalibela. Now We Import Belief.',
      desc: 'A mirror on craftsmanship, dependence, and the psychology of waiting for outside validation.',
      heat: 'The Mirror', featured: false
    },
    {
      type: 'portrait', typeAm: 'ምስል', symbol: '𓅓',
      title: 'አፋር ዳራ አይደለም።',
      titleEn: 'Afar Is Not A Background.',
      desc: 'A silent portrait from the Ethiopia outside the capital\'s feed and the algorithm\'s imagination.',
      heat: '120 Million', featured: false
    },
    {
      type: 'essay', typeAm: 'ድርሰት', symbol: '𓏮',
      title: 'ድህነቱ ምስል ገለልተኛ አልነበረም',
      titleEn: 'The Poverty Aesthetic Was Never Neutral',
      desc: 'A forensic look at how images trained the world to see us, and how we internalized that gaze to perform for NGOs.',
      heat: 'The Western Lens', featured: false
    },
  ];

  return (
    <section className="section" id="latest-archive" style={{ background: 'var(--void)', position: 'relative' }}>
      {/* Deep blood radial behind */}
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '900px', height: '400px', background: 'radial-gradient(ellipse at top, rgba(24,7,7,0.6) 0%, transparent 70%)', pointerEvents: 'none' }}></div>

      <div style={{ maxWidth: '1400px', width: '100%', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '70px' }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>Chapter 10</div>
          <h2 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(32px, 4vw, 56px)', color: 'var(--parchment)', marginTop: '16px' }}>
            Latest From The Archive
          </h2>
          <p className="latest-subtitle" style={{ color: 'var(--ash)', maxWidth: '600px', margin: '20px auto 0', lineHeight: 1.8, fontSize: '15px' }}>
            The archive is alive. These are its most recent entries — questions, mirrors, portraits, and essays.
          </p>
        </div>

        <div className="latest-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gridTemplateRows: 'auto', gap: '24px' }}>
          {/* Featured large card */}
          {items.filter(c => c.featured).map((card, i) => (
            <div key={i} className="latest-card" style={{
              gridColumn: '1 / -1',
              position: 'relative', overflow: 'hidden',
              background: 'rgba(122,26,26,0.05)',
              border: '1px solid rgba(201,144,58,0.08)',
              padding: '60px',
              display: 'flex', alignItems: 'center', gap: '60px',
              transition: 'all 0.6s cubic-bezier(0.16,1,0.3,1)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(232,83,26,0.25)';
              e.currentTarget.style.transform = 'translateY(-4px)';
              const sym = e.currentTarget.querySelector('.card-symbol') as HTMLElement;
              if (sym) { sym.style.opacity = '0.25'; sym.style.transform = 'scale(1.1)'; }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(201,144,58,0.08)';
              e.currentTarget.style.transform = '';
              const sym = e.currentTarget.querySelector('.card-symbol') as HTMLElement;
              if (sym) { sym.style.opacity = '0.1'; sym.style.transform = ''; }
            }}>
              <div className="card-symbol" style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: '120px', color: 'var(--flame)', opacity: 0.1, flexShrink: 0, transition: 'all 0.6s ease', lineHeight: 1 }}>{card.symbol}</div>
              <div>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: '10px', color: 'var(--ember)', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>
                  {card.heat} · <span style={{ color: 'var(--gold)' }}>{card.typeAm}</span>
                </div>
                <h3 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(28px, 3vw, 42px)', color: 'var(--parchment)', lineHeight: 1.2, marginBottom: '12px' }}>{card.title}</h3>
                <h4 style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '18px', color: 'var(--gold)', marginBottom: '20px' }}>{card.titleEn}</h4>
                <p style={{ fontSize: '15px', color: 'var(--ash)', lineHeight: 1.7 }}>{card.desc}</p>
              </div>
            </div>
          ))}

          {/* Smaller cards */}
          {items.filter(c => !c.featured).map((card, i) => (
            <div key={i} className="latest-card" style={{
              position: 'relative', overflow: 'hidden',
              background: 'rgba(18,12,10,0.6)',
              border: '1px solid rgba(201,144,58,0.08)',
              padding: '40px',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              minHeight: '340px',
              transition: 'all 0.6s cubic-bezier(0.16,1,0.3,1)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(232,83,26,0.25)';
              e.currentTarget.style.transform = 'translateY(-6px)';
              e.currentTarget.style.boxShadow = '0 30px 60px rgba(232,83,26,0.07)';
              const sym = e.currentTarget.querySelector('.card-symbol') as HTMLElement;
              if (sym) { sym.style.opacity = '0.2'; }
              const desc = e.currentTarget.querySelector('.card-desc') as HTMLElement;
              if (desc) { desc.style.opacity = '1'; desc.style.transform = 'translateY(0)'; }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(201,144,58,0.08)';
              e.currentTarget.style.transform = '';
              e.currentTarget.style.boxShadow = '';
              const sym = e.currentTarget.querySelector('.card-symbol') as HTMLElement;
              if (sym) { sym.style.opacity = '0.08'; }
              const desc = e.currentTarget.querySelector('.card-desc') as HTMLElement;
              if (desc) { desc.style.opacity = '0'; desc.style.transform = 'translateY(8px)'; }
            }}>
              {/* Glow */}
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(232,83,26,0.05), transparent 70%)', pointerEvents: 'none' }}></div>
              {/* Symbol watermark */}
              <div className="card-symbol" style={{ position: 'absolute', bottom: '-10px', right: '10px', fontSize: '100px', color: 'var(--flame)', opacity: 0.08, transition: 'opacity 0.5s', pointerEvents: 'none', lineHeight: 1 }}>{card.symbol}</div>

              <div style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: '10px', color: 'var(--ember)', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '20px' }}>
                  {card.heat} · <span style={{ color: 'var(--gold)' }}>{card.typeAm}</span>
                </div>
                <h3 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: '22px', color: 'var(--parchment)', lineHeight: 1.3, marginBottom: '10px' }}>{card.title}</h3>
                <h4 style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '15px', color: 'var(--gold)', marginBottom: '0' }}>{card.titleEn}</h4>
              </div>

              <div style={{ position: 'relative', zIndex: 2 }}>
                <p className="card-desc" style={{ fontSize: '14px', color: 'var(--ash)', lineHeight: 1.7, transform: 'translateY(8px)', transition: 'all 0.4s ease', marginBottom: '20px' }}>{card.desc}</p>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: '10px', color: 'rgba(196,185,168,0.4)', letterSpacing: '2px', textTransform: 'uppercase' }}>Enter The Archive →</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
