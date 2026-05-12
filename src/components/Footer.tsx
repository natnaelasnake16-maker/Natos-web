import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.manifesto-flame', {
        scrollTrigger: { trigger: '#manifesto', start: 'top 80%' },
        y: 20, duration: 1, ease: 'power3.out'
      });
      gsap.to('.manifesto-flame', {
        opacity: 0.5, duration: 2.5, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1
      });
      gsap.from('.manifesto-line', {
        scrollTrigger: { trigger: '#manifesto', start: 'top 70%' },
        y: 30, duration: 1, stagger: 0.18, ease: 'power3.out'
      });
      gsap.from('.footer-bottom-inner', {
        scrollTrigger: { trigger: '.footer-bottom-inner', start: 'top 95%' },
        y: 20, duration: 1, ease: 'power3.out'
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <footer className="footer" id="manifesto" style={{ background: '#050407', position: 'relative', overflow: 'hidden', padding: '140px 60px 50px' }}>
      {/* Ember radial from the bottom */}
      <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '900px', height: '500px', background: 'radial-gradient(ellipse at bottom, rgba(232,83,26,0.14) 0%, transparent 65%)', pointerEvents: 'none' }}></div>
      {/* Noise grain */}
      <div style={{ position: 'absolute', inset: 0.04, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")', backgroundSize: 'cover', pointerEvents: 'none' }}></div>

      <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 2 }}>
        {/* Flame glyph */}
        <div className="manifesto-flame manifesto-line" style={{ fontSize: '32px', marginBottom: '40px', color: 'var(--flame)' }}>𓂀</div>

        <h2 className="manifesto-line" style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(36px, 5vw, 64px)', color: 'var(--parchment)', lineHeight: 1.2, marginBottom: '16px' }}>
          ወደ ጥያቄው ተመለስ።
        </h2>
        <h3 className="manifesto-line" style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: 'clamp(18px, 2.5vw, 28px)', color: 'var(--gold)', marginBottom: '60px' }}>
          Come Back To The Question.
        </h3>

        {/* Divider line */}
        <div className="manifesto-line" style={{ width: '80px', height: '1px', background: 'linear-gradient(90deg, transparent, var(--ember), transparent)', margin: '0 auto 60px' }}></div>

        {/* Manifesto lines */}
        <div style={{ fontSize: '16px', color: 'var(--ash)', lineHeight: 2.2, marginBottom: '70px' }}>
          <p className="manifesto-line" style={{ marginBottom: '12px' }}>ናቶስ will not tell you what to think.</p>
          <p className="manifesto-line" style={{ marginBottom: '12px' }}>It will not decorate the past for comfort.</p>
          <p className="manifesto-line" style={{ marginBottom: '30px' }}>It will not reduce Ethiopia into pride, pain, or politics.</p>
          <p className="manifesto-line" style={{ marginBottom: '12px', color: 'var(--gold)', fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '18px' }}>It will ask.</p>
          <p className="manifesto-line" style={{ marginBottom: '12px', color: 'var(--gold)', fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '18px' }}>It will remember.</p>
          <p className="manifesto-line" style={{ marginBottom: '30px', color: 'var(--gold)', fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '18px' }}>It will hold the mirror still.</p>
          <p className="manifesto-line" style={{ color: 'rgba(196,185,168,0.6)', fontSize: '15px' }}>And if the image is uncomfortable,<br/>that does not mean the mirror is wrong.</p>
        </div>

        {/* CTA Buttons */}
        <div className="manifesto-line" style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', marginBottom: '120px' }}>
          <button style={{
            background: 'var(--parchment)', color: 'var(--void)', border: 'none',
            padding: '18px 44px', fontFamily: "'Cinzel', serif", fontSize: '12px',
            letterSpacing: '3px', textTransform: 'uppercase', cursor: 'pointer',
            transition: 'all 0.4s ease', boxShadow: '0 0 30px rgba(237,229,216,0.1)'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.boxShadow = '0 0 40px rgba(201,144,58,0.3)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--parchment)'; e.currentTarget.style.boxShadow = '0 0 30px rgba(237,229,216,0.1)'; }}>
            Enter The Archive
          </button>
          <button style={{
            background: 'transparent', color: 'var(--ash)', border: '1px solid rgba(196,185,168,0.2)',
            padding: '18px 44px', fontFamily: "'Cinzel', serif", fontSize: '12px',
            letterSpacing: '3px', textTransform: 'uppercase', cursor: 'pointer',
            transition: 'all 0.4s ease'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--ember)'; e.currentTarget.style.color = 'var(--ember)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(196,185,168,0.2)'; e.currentTarget.style.color = 'var(--ash)'; }}>
            Read The Questions
          </button>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="footer-bottom-inner" style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(196,185,168,0.08)', paddingTop: '36px', flexWrap: 'wrap', gap: '24px', position: 'relative', zIndex: 2 }}>
        <div style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: '26px', color: 'var(--parchment)' }}>ናቶስ</div>
        <div style={{ fontSize: '11px', color: 'rgba(196,185,168,0.35)', fontFamily: "'Cinzel', serif", letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', maxWidth: '500px' }}>
          ናቶስ is not here to make Ethiopia look better. It is here to make Ethiopia see itself clearly.
        </div>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          {['IG', 'TT', 'X', 'TG'].map((s) => (
            <a key={s} href="#" style={{ fontFamily: "'Cinzel', serif", fontSize: '11px', color: 'rgba(196,185,168,0.35)', textDecoration: 'none', letterSpacing: '2px', transition: 'color 0.3s' }}
              onMouseEnter={(e) => { (e.target as HTMLElement).style.color = 'var(--ember)'; }}
              onMouseLeave={(e) => { (e.target as HTMLElement).style.color = 'rgba(196,185,168,0.35)'; }}>
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
