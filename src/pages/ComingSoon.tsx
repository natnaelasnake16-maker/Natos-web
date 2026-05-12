import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ComingSoon() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      gsap.from('.coming-hero > *', { y: 40, duration: 1, stagger: 0.2, ease: 'power3.out', delay: 0.4 });
      gsap.to('.ember-pulse', { opacity: 0.6, duration: 2.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.from('.preview-card', { scrollTrigger: { trigger: '.preview-grid', start: 'top 80%' }, y: 50, duration: 0.9, stagger: 0.12, ease: 'power3.out' });
      gsap.from('.building-item', { scrollTrigger: { trigger: '.building-section', start: 'top 80%' }, x: -30, duration: 0.7, stagger: 0.1, ease: 'power3.out' });
    });
    return () => ctx.revert();
  }, []);

  const previews = [
    { title: 'Oral Histories', titleAm: 'የቃል ታሪኮች', desc: 'Voice recordings from across Ethiopia. Memory spoken, not written.', status: 'Collecting' },
    { title: 'Film Notes', titleAm: 'የፊልም ማስታወሻ', desc: 'Cinematic analysis of how Ethiopia has been filmed, by whom, and for whom.', status: 'In Development' },
    { title: 'Artifact Dossiers', titleAm: 'ዶሲዬዎች', desc: 'Deep-read profiles of selected figures, symbols, and cultural objects.', status: 'Curating' },
    { title: 'Longform Essays', titleAm: 'ረጅም ድርሰቶች', desc: 'Extended arguments that require more than a feed can hold.', status: 'In Development' },
    { title: 'Archive Maps', titleAm: 'የታሪክ ካርታዎች', desc: 'Visual and geographic mapping of cultural memory across regions.', status: 'Opening Soon' },
    { title: 'Thematic Collections', titleAm: 'ስብስቦች', desc: 'Curated groupings of artifacts, writings, and figures around a single wound or question.', status: 'Opening Soon' },
  ];

  const statusColors: Record<string, string> = {
    'Collecting': 'rgba(196,185,168,0.4)',
    'In Development': 'rgba(232,83,26,0.6)',
    'Curating': 'var(--gold)',
    'Opening Soon': 'var(--ember)',
  };

  const building = [
    'Deeper figure dossiers with primary and secondary sources',
    'Longform writing collections, structured as sequences not feeds',
    'Themed memory collections — a single wound examined from multiple angles',
    'Cinematic archive drops — one subject, one month, full immersion',
    'Bilingual essays where neither language is a translation of the other',
    'Story cycles — connected characters, one city, one decade',
    'Visual poetry sequences for screen and print',
    'Audio archive — field recordings, oral histories, ambient memory',
  ];

  return (
    <>
      <Nav />
      <main style={{ background: 'var(--void)', minHeight: '100vh', paddingTop: '120px' }}>

        {/* Hero */}
        <section style={{ padding: '100px 60px 120px', minHeight: '70vh', display: 'flex', alignItems: 'center', position: 'relative' }}>
          <div style={{ position: 'absolute', bottom: '0', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '400px', background: 'radial-gradient(ellipse at bottom, rgba(232,83,26,0.08) 0%, transparent 65%)', pointerEvents: 'none' }}></div>
          {/* Very faint background glyph */}
          <div style={{ position: 'absolute', top: '50%', right: '5%', transform: 'translateY(-50%)', fontSize: '400px', fontFamily: "'Noto Sans Ethiopic', sans-serif", color: 'var(--flame)', opacity: 0.03, lineHeight: 1, userSelect: 'none', pointerEvents: 'none' }}>𓂀</div>

          <div style={{ maxWidth: '800px', margin: '0 auto' }} className="coming-hero">
            <div className="section-label" style={{ marginBottom: '20px' }}>The Archive Is Expanding</div>
            <h1 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(48px, 7vw, 90px)', color: 'var(--parchment)', lineHeight: 1.05, marginBottom: '30px' }}>Coming<br/>Soon</h1>
            <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '22px', color: 'var(--gold)', marginBottom: '24px', lineHeight: 1.6 }}>The archive is still being assembled.</p>
            <p style={{ fontSize: '16px', color: 'var(--ash)', lineHeight: 1.9, maxWidth: '560px' }}>
              Some parts of ናቶስ are still under excavation.<br/>Not unfinished. Unfolding.
            </p>
            {/* Ember dot */}
            <div className="ember-pulse" style={{ width: '6px', height: '6px', background: 'var(--ember)', borderRadius: '50%', marginTop: '48px', boxShadow: '0 0 12px var(--flame)', opacity: 0.2 }}></div>
          </div>
        </section>

        {/* Preview Cards */}
        <section style={{ padding: '60px 60px 100px', borderTop: '1px solid rgba(201,144,58,0.07)' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <div className="section-label" style={{ marginBottom: '12px' }}>Previewing</div>
            <h2 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(28px, 3vw, 42px)', color: 'var(--parchment)', marginBottom: '60px' }}>What Is Being Built</h2>
            <div className="preview-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
              {previews.map((item, i) => (
                <div key={i} className="preview-card" style={{
                  background: 'rgba(14,10,9,0.7)', border: '1px solid rgba(201,144,58,0.07)',
                  padding: '36px', position: 'relative', overflow: 'hidden',
                  transition: 'all 0.5s cubic-bezier(0.16,1,0.3,1)'
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(232,83,26,0.15)'; e.currentTarget.style.background = 'rgba(20,10,8,0.9)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,144,58,0.07)'; e.currentTarget.style.background = 'rgba(14,10,9,0.7)'; }}>
                  {/* Partial veil overlay — feeling "not yet revealed" */}
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, rgba(7,6,10,0.3) 100%)', pointerEvents: 'none' }}></div>
                  <div style={{ position: 'absolute', top: '16px', right: '20px' }}>
                    <span style={{ fontFamily: "'Cinzel', serif", fontSize: '9px', letterSpacing: '1px', color: statusColors[item.status] || 'var(--ash)', textTransform: 'uppercase', borderBottom: '1px solid ' + (statusColors[item.status] || 'var(--ash)'), paddingBottom: '2px', opacity: 0.8 }}>{item.status}</span>
                  </div>
                  <div style={{ position: 'relative', zIndex: 2 }}>
                    <h3 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: '22px', color: 'var(--parchment)', marginBottom: '8px', marginTop: '20px' }}>{item.title}</h3>
                    <div style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: '13px', color: 'var(--ember)', marginBottom: '20px', opacity: 0.6 }}>{item.titleAm}</div>
                    <p style={{ fontSize: '14px', color: 'var(--ash)', lineHeight: 1.7, opacity: 0.75 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What is being built list */}
        <section className="building-section" style={{ padding: '60px 60px 100px', borderTop: '1px solid rgba(201,144,58,0.06)' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div className="section-label" style={{ marginBottom: '12px' }}>In The Room</div>
            <h2 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(28px, 3vw, 40px)', color: 'var(--parchment)', marginBottom: '60px' }}>Shapes of What Is Coming</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {building.map((item, i) => (
                <div key={i} className="building-item" style={{ padding: '22px 0', borderBottom: '1px solid rgba(196,185,168,0.06)', display: 'flex', alignItems: 'flex-start', gap: '24px', transition: 'background 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.paddingLeft = '12px'; e.currentTarget.style.background = 'rgba(232,83,26,0.02)'; }}
                onMouseLeave={e => { e.currentTarget.style.paddingLeft = '0'; e.currentTarget.style.background = ''; }}>
                  <div style={{ width: '6px', height: '6px', background: 'var(--ember)', borderRadius: '50%', flexShrink: 0, marginTop: '8px', opacity: 0.5 }}></div>
                  <p style={{ fontSize: '15px', color: 'var(--ash)', lineHeight: 1.7 }}>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA — back into the site */}
        <section style={{ padding: '80px 60px', borderTop: '1px solid rgba(201,144,58,0.06)', textAlign: 'center' }}>
          <p style={{ fontFamily: "'Cinzel', serif", fontSize: '11px', letterSpacing: '4px', color: 'rgba(196,185,168,0.3)', textTransform: 'uppercase', marginBottom: '40px' }}>While it unfolds</p>
          <h3 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(24px, 3vw, 36px)', color: 'var(--parchment)', marginBottom: '50px' }}>Return to the archive that is already open.</h3>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <Link to="/" style={{ fontFamily: "'Cinzel', serif", fontSize: '11px', letterSpacing: '3px', color: 'var(--parchment)', textDecoration: 'none', textTransform: 'uppercase', border: '1px solid rgba(237,229,216,0.2)', padding: '14px 32px', transition: 'all 0.3s' }}
            onMouseEnter={e => { (e.target as HTMLElement).style.borderColor = 'rgba(237,229,216,0.5)'; }}
            onMouseLeave={e => { (e.target as HTMLElement).style.borderColor = 'rgba(237,229,216,0.2)'; }}>
              Back to Home
            </Link>
            <Link to="/artifacts" style={{ fontFamily: "'Cinzel', serif", fontSize: '11px', letterSpacing: '3px', color: 'var(--ember)', textDecoration: 'none', textTransform: 'uppercase', border: '1px solid rgba(232,83,26,0.3)', padding: '14px 32px', transition: 'all 0.3s' }}
            onMouseEnter={e => { (e.target as HTMLElement).style.borderColor = 'rgba(232,83,26,0.6)'; (e.target as HTMLElement).style.background = 'rgba(232,83,26,0.05)'; }}
            onMouseLeave={e => { (e.target as HTMLElement).style.borderColor = 'rgba(232,83,26,0.3)'; (e.target as HTMLElement).style.background = ''; }}>
              Explore Artifacts
            </Link>
            <Link to="/writings" style={{ fontFamily: "'Cinzel', serif", fontSize: '11px', letterSpacing: '3px', color: 'var(--gold)', textDecoration: 'none', textTransform: 'uppercase', border: '1px solid rgba(201,144,58,0.3)', padding: '14px 32px', transition: 'all 0.3s' }}
            onMouseEnter={e => { (e.target as HTMLElement).style.borderColor = 'rgba(201,144,58,0.6)'; }}
            onMouseLeave={e => { (e.target as HTMLElement).style.borderColor = 'rgba(201,144,58,0.3)'; }}>
              Read Writings
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
