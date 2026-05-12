import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ArchiveHolds() {
  useEffect(() => {
    gsap.from('.archive-holds-header > *', {
      scrollTrigger: { trigger: '#archive-holds', start: 'top 75%', toggleActions: 'play none none none' },
      y: 40, duration: 0.9, stagger: 0.1, ease: 'power3.out'
    });

    gsap.from('.archive-tablet', {
      scrollTrigger: { trigger: '.archive-tablet-grid', start: 'top 85%', toggleActions: 'play none none none' },
      y: 60, duration: 0.8, stagger: 0.15, ease: 'power3.out'
    });

    return () => { ScrollTrigger.getAll().filter(t => t.vars?.trigger?.closest && (t.vars.trigger.closest(`#${file.replace(".tsx","")}`)) ).forEach(t => t.kill()); };
  }, []);

  const cards = [
    {
      num: '01',
      amharic: 'ትውስታ',
      english: 'Memory',
      desc: 'The rituals, songs, faces, gestures, places, and silences Ethiopia is slowly forgetting.'
    },
    {
      num: '02',
      amharic: 'ተቃርኖ',
      english: 'Contradiction',
      desc: 'The gap between what we say we are and what our lives reveal we have become.'
    },
    {
      num: '03',
      amharic: 'ታሪክ',
      english: 'History',
      desc: 'Buried figures, interrupted movements, erased women, unfinished revolutions, and inherited myths.'
    },
    {
      num: '04',
      amharic: 'ጥያቄው',
      english: 'The Question',
      desc: 'The uncomfortable thing left on the table. No answer given. No escape offered.'
    }
  ];

  return (
    <section className="section" id="archive-holds" style={{ background: 'var(--void)' }}>
      <div style={{ maxWidth: '1400px', width: '100%' }}>
        <div className="archive-holds-header" style={{ textAlign: 'center', marginBottom: '80px' }}>
          <div className="section-label" style={{ justifyContent: 'center', color: 'var(--ember)' }}>ARCHIVE TERRITORIES</div>
          <h2 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(32px, 4vw, 56px)', color: 'var(--parchment)', marginTop: '16px' }}>What The Archive Holds</h2>
          <p style={{ color: 'var(--ash)', marginTop: '16px', fontStyle: 'italic', fontSize: '15px' }}>Not categories. Not topics. Wounds with names.</p>
        </div>

        <div className="archive-tablet-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '30px'
        }}>
          {cards.map((card, idx) => (
            <div key={idx} className="archive-tablet" style={{
              background: '#120C0A',
              borderRadius: '20px',
              border: '1px solid rgba(196,185,168,0.12)',
              padding: '40px 30px',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: 'inset 0 0 40px rgba(0,0,0,0.5)',
              transition: 'all 0.4s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.borderColor = 'var(--ember)';
              e.currentTarget.style.boxShadow = 'inset 0 0 40px rgba(0,0,0,0.5), 0 20px 40px rgba(232,83,26,0.08)';
              const glow = e.currentTarget.querySelector('.tablet-glow') as HTMLElement;
              if (glow) glow.style.opacity = '1';
              const patterns = e.currentTarget.querySelectorAll('.tillet-pattern') as NodeListOf<HTMLElement>;
              patterns.forEach(p => p.style.opacity = '0.15');
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.borderColor = 'rgba(196,185,168,0.12)';
              e.currentTarget.style.boxShadow = 'inset 0 0 40px rgba(0,0,0,0.5)';
              const glow = e.currentTarget.querySelector('.tablet-glow') as HTMLElement;
              if (glow) glow.style.opacity = '0';
              const patterns = e.currentTarget.querySelectorAll('.tillet-pattern') as NodeListOf<HTMLElement>;
              patterns.forEach(p => p.style.opacity = '0');
            }}>
              <div className="tablet-glow" style={{
                position: 'absolute', bottom: 0, left: '20%', right: '20%', height: '40px',
                background: 'radial-gradient(ellipse at bottom, rgba(232,83,26,0.3) 0%, transparent 70%)', transition: 'opacity 0.4s ease', pointerEvents: 'none'
              }}></div>
              
              {/* Tillet patterns (placeholder SVG lines) */}
              <svg className="tillet-pattern" width="40" height="40" viewBox="0 0 40 40" style={{ position: 'absolute', top: '15px', left: '15px', transition: 'opacity 0.4s ease' }}>
                <path d="M0,0 L20,0 L20,20 L0,20 Z" fill="none" stroke="var(--gold)" strokeWidth="1" strokeDasharray="2,2"/>
                <path d="M5,5 L15,5 L15,15 L5,15 Z" fill="none" stroke="var(--ember)" strokeWidth="1"/>
              </svg>
              <svg className="tillet-pattern" width="40" height="40" viewBox="0 0 40 40" style={{ position: 'absolute', bottom: '15px', right: '15px', transition: 'opacity 0.4s ease', transform: 'rotate(180deg)' }}>
                <path d="M0,0 L20,0 L20,20 L0,20 Z" fill="none" stroke="var(--gold)" strokeWidth="1" strokeDasharray="2,2"/>
                <path d="M5,5 L15,5 L15,15 L5,15 Z" fill="none" stroke="var(--ember)" strokeWidth="1"/>
              </svg>

              <div style={{
                fontFamily: "'Cinzel', serif", fontSize: '14px', color: 'var(--gold)', marginBottom: '30px'
              }}>{card.num}</div>
              
              <h3 style={{
                fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: '32px', color: 'var(--parchment)', marginBottom: '8px'
              }}>{card.amharic}</h3>
              
              <h4 style={{
                fontFamily: "'Cinzel', serif", fontSize: '12px', letterSpacing: '2px', color: 'var(--ash)', textTransform: 'uppercase', marginBottom: '24px'
              }}>{card.english}</h4>
              
              <p style={{
                fontSize: '14px', color: 'var(--ash)', lineHeight: 1.7
              }}>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
