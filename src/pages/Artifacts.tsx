import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Artifacts() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      gsap.from('.artifacts-hero-text > *', { y: 50, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 0.3 });
      gsap.from('.artifact-category-card', { scrollTrigger: { trigger: '.artifact-categories', start: 'top 80%' }, y: 40, duration: 0.8, stagger: 0.1, ease: 'power3.out' });
      gsap.from('.artifact-featured-card', { scrollTrigger: { trigger: '.artifact-featured', start: 'top 80%' }, y: 60, duration: 1, stagger: 0.15, ease: 'power3.out' });
      gsap.from('.era-band', { scrollTrigger: { trigger: '.era-section', start: 'top 80%' }, y: 40, duration: 0.9, stagger: 0.2, ease: 'power3.out' });
    });
    return () => ctx.revert();
  }, []);

  const categories = [
    { icon: '𓂀', label: 'Cinematic Stories', desc: 'Narrative fragments in motion' },
    { icon: '𓏮', label: 'Poems', desc: 'Language as wound and witness' },
    { icon: '𓃭', label: 'Characters', desc: 'Figures the archive holds' },
    { icon: '𓁿', label: 'Historical Figures', desc: 'Names buried under comfort' },
    { icon: '𓆣', label: 'Ancient Figures', desc: 'Memory older than the frame' },
    { icon: '𓅓', label: 'Visual Fragments', desc: 'Images that refuse to explain' },
    { icon: '𓎛', label: 'Archive Notes', desc: 'Field observations, unfinished' },
    { icon: '𓊪', label: 'Visual Essays', desc: 'Argument through image and text' },
  ];

  const featured = [
    { type: 'Ancient Figure', typeAm: 'ጥንታዊ ሰው', title: 'Queen of Sheba', titleAm: 'ንግሥተ ሳባ', desc: 'Not the myth. Not the gold. The woman who negotiated power before the word was invented.', era: 'Ancient', bg: 'linear-gradient(135deg, rgba(24,7,7,0.95), rgba(60,35,5,0.9))', accent: 'var(--gold)', wide: true },
    { type: 'Historical Figure', typeAm: 'ታሪካዊ ሰው', title: 'Empress Taytu Betul', titleAm: 'እቴጌ ጣይቱ ብጡል', desc: 'Sharp, commanding. She was not beside power — she was part of its architecture.', era: 'Historical', bg: 'linear-gradient(135deg, rgba(7,6,10,0.97), rgba(122,26,26,0.4))', accent: 'var(--ember)', wide: false },
    { type: 'Character', typeAm: 'ገጸ ባህሪ', title: 'The Boy Who Forgot His Village', titleAm: 'መንደሩን የረሳ ልጅ', desc: 'He speaks Addis Ababa. His grandmother speaks what he no longer hears.', era: 'Recent', bg: 'linear-gradient(135deg, rgba(18,12,10,0.95), rgba(24,7,7,0.85))', accent: 'var(--ash)', wide: false },
    { type: 'Poem', typeAm: 'ግጥም', title: 'A Poem for a City That Outgrew Its Memory', titleAm: 'ትውስታዋን ለዘበረች ከተማ', desc: '"The road remembers / what the building forgot. / Under every concrete pour / a name."', era: 'Modern', bg: 'linear-gradient(135deg, rgba(12,10,8,0.98), rgba(40,28,8,0.7))', accent: 'var(--gold)', wide: false },
    { type: 'Visual Fragment', typeAm: 'ምስል', title: 'A Stone That Still Remembers the Footstep', titleAm: 'እርምጃውን የሚያስታውስ ድንጋይ', desc: 'Lalibela surface. Twelve centuries of weight. No plaque. No explanation.', era: 'Ancient', bg: 'linear-gradient(135deg, rgba(20,14,10,0.97), rgba(80,50,10,0.3))', accent: 'var(--gold)', wide: false },
  ];

  const eras = [
    { label: 'Recent', labelAm: 'የቅርብ ጊዜ', items: ['The Mercato Philosopher', 'The Girl Who Speaks Two Futures', 'Field Note 01'] },
    { label: 'Modern', labelAm: 'ዘመናዊ', items: ['What Memory Does in the City', 'A Poem for the Mothers Who Wait'] },
    { label: 'Historical', labelAm: 'ታሪካዊ', items: ['Empress Taytu Betul', 'The Battle of Adwa as Wound'] },
    { label: 'Ancient', labelAm: 'ጥንታዊ', items: ['ንግሥተ ሳባ — Queen of Sheba', 'The Aksumite Obelisk as Language'] },
  ];

  return (
    <>
      <Nav />
      <main style={{ background: 'var(--void)', minHeight: '100vh', paddingTop: '120px' }}>

        {/* Hero */}
        <section style={{ padding: '80px 60px 120px', borderBottom: '1px solid rgba(201,144,58,0.08)', position: 'relative' }}>
          <div style={{ position: 'absolute', top: 0, right: 0, width: '600px', height: '100%', background: 'radial-gradient(ellipse at right, rgba(232,83,26,0.05) 0%, transparent 65%)', pointerEvents: 'none' }}></div>
          <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
            <div className="artifacts-hero-text">
              <div className="section-label">The Archive</div>
              <h1 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(48px, 6vw, 80px)', color: 'var(--parchment)', lineHeight: 1.1, marginTop: '20px', marginBottom: '24px' }}>Artifacts</h1>
              <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '22px', color: 'var(--gold)', marginBottom: '24px', lineHeight: 1.6 }}>Fragments of memory, figure, language, image, and time.</p>
              <p style={{ fontSize: '16px', color: 'var(--ash)', lineHeight: 1.9, maxWidth: '520px' }}>This is the archive table of ናቶስ. Not all memory arrives as history. Some arrive as character. Some as poem. Some as wound. Some as image.</p>
            </div>
            <div style={{ position: 'relative', height: '380px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ position: 'absolute', fontSize: '220px', fontFamily: "'Noto Sans Ethiopic', sans-serif", color: 'var(--flame)', opacity: 0.05, lineHeight: 1, userSelect: 'none' }}>𓂀</div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: '11px', letterSpacing: '4px', color: 'rgba(196,185,168,0.3)', textTransform: 'uppercase', position: 'relative', zIndex: 2, textAlign: 'center' }}>Memory does not expire.<br/>It waits.</div>
            </div>
          </div>
        </section>

        {/* Category Cards */}
        <section style={{ padding: '100px 60px' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <div className="section-label" style={{ marginBottom: '12px' }}>Browse By Type</div>
            <h2 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(28px, 3vw, 42px)', color: 'var(--parchment)', marginBottom: '60px' }}>What The Archive Holds</h2>
            <div className="artifact-categories" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
              {categories.map((cat, i) => (
                <div key={i} className="artifact-category-card" style={{ background: 'rgba(18,12,10,0.8)', border: '1px solid rgba(201,144,58,0.08)', padding: '32px 24px', cursor: 'pointer', position: 'relative', overflow: 'hidden', transition: 'all 0.5s cubic-bezier(0.16,1,0.3,1)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(232,83,26,0.3)'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.background = 'rgba(24,7,7,0.6)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,144,58,0.08)'; e.currentTarget.style.transform = ''; e.currentTarget.style.background = 'rgba(18,12,10,0.8)'; }}>
                  <div style={{ fontSize: '30px', marginBottom: '18px', opacity: 0.7 }}>{cat.icon}</div>
                  <div style={{ fontFamily: "'Cinzel', serif", fontSize: '11px', letterSpacing: '2px', color: 'var(--parchment)', textTransform: 'uppercase', marginBottom: '10px' }}>{cat.label}</div>
                  <div style={{ fontSize: '13px', color: 'var(--ash)', lineHeight: 1.6 }}>{cat.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured */}
        <section style={{ padding: '20px 60px 100px', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '800px', height: '600px', background: 'radial-gradient(ellipse, rgba(24,7,7,0.5) 0%, transparent 70%)', pointerEvents: 'none' }}></div>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <div className="section-label" style={{ marginBottom: '12px' }}>Selected Entries</div>
            <h2 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(28px, 3vw, 42px)', color: 'var(--parchment)', marginBottom: '60px' }}>Featured Artifacts</h2>
            <div className="artifact-featured" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
              {featured.filter(f => f.wide).map((item, i) => (
                <div key={i} className="artifact-featured-card" style={{ gridColumn: '1 / 3', background: item.bg, border: '1px solid rgba(201,144,58,0.1)', padding: '56px', position: 'relative', overflow: 'hidden', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', cursor: 'pointer', transition: 'all 0.5s cubic-bezier(0.16,1,0.3,1)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(232,83,26,0.25)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,144,58,0.1)'; e.currentTarget.style.transform = ''; }}>
                  <div style={{ position: 'absolute', top: '40px', right: '40px', fontSize: '100px', opacity: 0.07, color: item.accent, lineHeight: 1 }}>𓁿</div>
                  <div style={{ fontFamily: "'Cinzel', serif", fontSize: '10px', letterSpacing: '3px', color: item.accent, textTransform: 'uppercase', marginBottom: '16px' }}>{item.era} · {item.type}</div>
                  <h3 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(28px, 3.5vw, 48px)', color: 'var(--parchment)', lineHeight: 1.1, marginBottom: '8px' }}>{item.title}</h3>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '18px', color: item.accent, marginBottom: '20px' }}>{item.titleAm}</div>
                  <p style={{ fontSize: '15px', color: 'var(--ash)', lineHeight: 1.7, maxWidth: '560px' }}>{item.desc}</p>
                </div>
              ))}
              {featured.filter(f => !f.wide).map((item, i) => (
                <div key={i} className="artifact-featured-card" style={{ background: item.bg, border: '1px solid rgba(201,144,58,0.08)', padding: '40px', position: 'relative', overflow: 'hidden', minHeight: '260px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', cursor: 'pointer', transition: 'all 0.5s cubic-bezier(0.16,1,0.3,1)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(232,83,26,0.25)'; e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 30px 60px rgba(0,0,0,0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,144,58,0.08)'; e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
                  <div style={{ fontFamily: "'Cinzel', serif", fontSize: '10px', letterSpacing: '3px', color: item.accent, textTransform: 'uppercase', marginBottom: '12px', opacity: 0.8 }}>{item.era} · {item.type}</div>
                  <h3 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: '20px', color: 'var(--parchment)', lineHeight: 1.2, marginBottom: '8px' }}>{item.title}</h3>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '14px', color: item.accent, marginBottom: '14px', opacity: 0.8 }}>{item.titleAm}</div>
                  <p style={{ fontSize: '13px', color: 'var(--ash)', lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Era Bands */}
        <section className="era-section" style={{ padding: '60px 60px 100px', borderTop: '1px solid rgba(201,144,58,0.06)' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <div className="section-label" style={{ marginBottom: '12px' }}>Time & Memory</div>
            <h2 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(28px, 3vw, 42px)', color: 'var(--parchment)', marginBottom: '60px' }}>Browse By Era</h2>
            {eras.map((era, i) => (
              <div key={i} className="era-band" style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: '40px', padding: '36px 0', borderBottom: '1px solid rgba(196,185,168,0.07)', transition: 'background 0.4s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(232,83,26,0.02)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = ''; }}>
                <div>
                  <div style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: '26px', color: 'var(--ember)' }}>{era.label}</div>
                  <div style={{ fontSize: '13px', color: 'var(--ash)', marginTop: '4px', opacity: 0.6 }}>{era.labelAm}</div>
                </div>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                  {era.items.map((item, j) => (
                    <span key={j} style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '14px', color: 'var(--ash)', padding: '8px 18px', border: '1px solid rgba(201,144,58,0.1)', cursor: 'pointer', transition: 'all 0.3s', background: 'rgba(18,12,10,0.4)' }}
                    onMouseEnter={e => { (e.target as HTMLElement).style.borderColor = 'rgba(232,83,26,0.4)'; (e.target as HTMLElement).style.color = 'var(--parchment)'; }}
                    onMouseLeave={e => { (e.target as HTMLElement).style.borderColor = 'rgba(201,144,58,0.1)'; (e.target as HTMLElement).style.color = 'var(--ash)'; }}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Cross-link */}
        <section style={{ padding: '60px', borderTop: '1px solid rgba(201,144,58,0.06)', textAlign: 'center' }}>
          <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '18px', color: 'var(--ash)', marginBottom: '28px' }}>The archive also writes. Read the essays, poems, and field notes.</p>
          <Link to="/writings" style={{ fontFamily: "'Cinzel', serif", fontSize: '11px', letterSpacing: '3px', color: 'var(--ember)', textDecoration: 'none', textTransform: 'uppercase', borderBottom: '1px solid rgba(232,83,26,0.3)', paddingBottom: '4px' }}>Enter Writings →</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
