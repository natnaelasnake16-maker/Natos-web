import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Writings() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      gsap.from('.writings-hero > *', { y: 50, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 0.3 });
      gsap.from('.featured-writing', { scrollTrigger: { trigger: '.featured-writing', start: 'top 80%' }, y: 50, duration: 1, ease: 'power3.out' });
      gsap.from('.writing-card', { scrollTrigger: { trigger: '.writings-grid', start: 'top 80%' }, y: 50, duration: 0.9, stagger: 0.12, ease: 'power3.out' });
    });
    return () => ctx.revert();
  }, []);

  const tabs = ['All', 'Essays', 'Poems', 'Cinematic Stories', 'Character Studies', 'Historical Notes', 'Field Notes'];

  const writings = [
    { cat: 'Essay', catAm: 'ድርሰት', title: 'The Poverty Aesthetic Was Never Neutral', titleAm: 'ድህነቱ ምስል ገለልተኛ አልነበረም', excerpt: 'A forensic look at how images trained the world to see us, and how we internalized that gaze to perform for NGOs.', readTime: '12 min', tall: false },
    { cat: 'Poem', catAm: 'ግጥም', title: 'A Poem for the Mothers Who Wait in Silence', titleAm: 'ለሚጠብቁ እናቶች', excerpt: '"She does not call it waiting. / She calls it morning. / She calls it grinding the coffee. / She calls it nothing at all."', readTime: '3 min', tall: false },
    { cat: 'Cinematic Story', catAm: 'ሲኒማዊ ታሪክ', title: 'The Boy at the Bus Stop Who Looked Like Tomorrow', titleAm: 'ነገ የሚመስለው ልጅ', excerpt: 'He carried his future in a black plastic bag. The city did not notice.', readTime: '8 min', tall: true },
    { cat: 'Character Study', catAm: 'ጥናት', title: 'The Mercato Philosopher', titleAm: 'የሜርካቶ ፈላስፋ', excerpt: 'He has no book. No degree. His classroom is the gap between seller and buyer. He has theories about everything, especially silence.', readTime: '6 min', tall: false },
    { cat: 'Historical Note', catAm: 'ታሪካዊ ማስታወሻ', title: 'Queen of Sheba as Memory, Myth, and Mirror', titleAm: 'ንግሥተ ሳባ', excerpt: 'She exists in three places at once: the biblical text, the national mythology, and the mirror we hold up to ourselves.', readTime: '14 min', tall: false },
    { cat: 'Field Note', catAm: 'ማስታወሻ', title: 'Field Note 01: Dust, Tin Roofs, and Afternoon Silence', titleAm: 'ማስታወሻ ፩', excerpt: 'The afternoon does not stop here. It just slows down enough to be witnessed.', readTime: '4 min', tall: false },
    { cat: 'Essay', catAm: 'ድርሰት', title: 'What Happens When a Nation Begins Performing Itself', titleAm: 'ማንነቱን ሲተውን', excerpt: 'There is a difference between being and performing being. Ethiopia is learning both at the same time, in the same body.', readTime: '10 min', tall: false },
    { cat: 'Poem', catAm: 'ግጥም', title: 'The Dust Did Not Forget Your Name', titleAm: 'አቧራው ስምህን አልረሳም', excerpt: '"Even the road remembers / more than the city admits."', readTime: '3 min', tall: false },
    { cat: 'Field Note', catAm: 'ማስታወሻ', title: 'Field Note 02: The Sound of a Minibus at Dawn', titleAm: 'ማስታወሻ ፪', excerpt: 'Every city has a sound that precedes the rest. In Addis Ababa, it is the minibus calling out destinations like small prayers.', readTime: '5 min', tall: false },
  ];

  const catColors: Record<string, string> = {
    'Essay': 'var(--ember)', 'Poem': 'var(--gold)', 'Cinematic Story': 'var(--ash)',
    'Character Study': '#9B8070', 'Historical Note': 'var(--ember)', 'Field Note': 'rgba(196,185,168,0.6)'
  };

  return (
    <>
      <Nav />
      <main style={{ background: 'var(--void)', minHeight: '100vh', paddingTop: '120px' }}>

        {/* Hero */}
        <section style={{ padding: '80px 60px 100px', borderBottom: '1px solid rgba(201,144,58,0.08)', position: 'relative' }}>
          <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '700px', height: '300px', background: 'radial-gradient(ellipse at bottom, rgba(24,7,7,0.5) 0%, transparent 70%)', pointerEvents: 'none' }}></div>
          <div style={{ maxWidth: '900px', margin: '0 auto' }} className="writings-hero">
            <div className="section-label">The Reading Room</div>
            <h1 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(48px, 6vw, 80px)', color: 'var(--parchment)', lineHeight: 1.1, marginTop: '20px', marginBottom: '16px' }}>Writings</h1>
            <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '22px', color: 'var(--gold)', marginBottom: '28px' }}>Not content. Text as witness.</p>
            <p style={{ fontSize: '16px', color: 'var(--ash)', lineHeight: 1.9, maxWidth: '620px' }}>These are not posts arranged for speed. They are fragments of memory, argument, image, and feeling arranged for return.</p>
          </div>
        </section>

        {/* Featured Writing */}
        <section style={{ padding: '80px 60px' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <div className="section-label" style={{ marginBottom: '40px' }}>Featured</div>
            <div className="featured-writing" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0', border: '1px solid rgba(201,144,58,0.1)', background: 'rgba(18,12,10,0.8)', cursor: 'pointer', transition: 'all 0.5s cubic-bezier(0.16,1,0.3,1)' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(232,83,26,0.25)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,144,58,0.1)'; }}>
              <div style={{ padding: '60px', background: 'linear-gradient(135deg, rgba(7,6,10,0.97), rgba(122,26,26,0.3))', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '30px', right: '30px', fontSize: '80px', color: 'var(--flame)', opacity: 0.06, lineHeight: 1 }}>𓏮</div>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: '10px', letterSpacing: '3px', color: 'var(--ember)', textTransform: 'uppercase', marginBottom: '24px' }}>Essay · 12 min read</div>
                <h2 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(24px, 2.5vw, 36px)', color: 'var(--parchment)', lineHeight: 1.2, marginBottom: '12px' }}>The Poverty Aesthetic Was Never Neutral</h2>
                <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '16px', color: 'var(--gold)', marginBottom: '28px' }}>ድህነቱ ምስል ገለልተኛ አልነበረም</p>
                <p style={{ fontSize: '15px', color: 'var(--ash)', lineHeight: 1.8 }}>A forensic look at how images trained the world to see Ethiopia, and how we internalized that gaze to perform for NGOs, for donors, and for ourselves.</p>
              </div>
              <div style={{ position: 'relative', background: 'linear-gradient(to bottom right, rgba(24,7,7,0.9), rgba(40,20,5,0.8))', overflow: 'hidden', minHeight: '400px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '40px' }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 300 300\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.08\'/%3E%3C/svg%3E")', backgroundSize: 'cover', opacity: 0.5 }}></div>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(7,6,10,0.9) 0%, transparent 50%)' }}></div>
                <div style={{ position: 'relative', zIndex: 2 }}>
                  <div style={{ fontFamily: "'Cinzel', serif", fontSize: '10px', letterSpacing: '2px', color: 'rgba(196,185,168,0.4)', textTransform: 'uppercase', marginBottom: '12px' }}>Read on Telegram</div>
                  <div style={{ width: '40px', height: '1px', background: 'var(--ember)' }}></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tabs */}
        <section style={{ padding: '0 60px 40px' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', borderBottom: '1px solid rgba(201,144,58,0.08)', paddingBottom: '24px' }}>
              {tabs.map((tab, i) => (
                <button key={i} style={{ background: i === 0 ? 'rgba(232,83,26,0.1)' : 'transparent', border: '1px solid ' + (i === 0 ? 'rgba(232,83,26,0.3)' : 'rgba(196,185,168,0.12)'), color: i === 0 ? 'var(--ember)' : 'var(--ash)', padding: '7px 18px', fontFamily: "'Cinzel', serif", fontSize: '10px', letterSpacing: '1.5px', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.3s' }}
                onMouseEnter={e => { if (i !== 0) { (e.target as HTMLElement).style.borderColor = 'rgba(232,83,26,0.3)'; (e.target as HTMLElement).style.color = 'var(--parchment)'; }}}
                onMouseLeave={e => { if (i !== 0) { (e.target as HTMLElement).style.borderColor = 'rgba(196,185,168,0.12)'; (e.target as HTMLElement).style.color = 'var(--ash)'; }}}>{tab}</button>
              ))}
            </div>
          </div>
        </section>

        {/* Writing Grid */}
        <section style={{ padding: '20px 60px 120px' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <div className="writings-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
              {writings.map((w, i) => (
                <div key={i} className="writing-card" style={{ gridRow: w.tall ? 'span 2' : 'span 1', background: 'rgba(14,10,9,0.85)', border: '1px solid rgba(201,144,58,0.08)', padding: '36px', position: 'relative', overflow: 'hidden', cursor: 'pointer', transition: 'all 0.5s cubic-bezier(0.16,1,0.3,1)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(232,83,26,0.2)'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.background = 'rgba(20,10,8,0.95)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,144,58,0.08)'; e.currentTarget.style.transform = ''; e.currentTarget.style.background = 'rgba(14,10,9,0.85)'; }}>
                  {/* Glow */}
                  <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 0%, rgba(232,83,26,0.04), transparent 60%)', pointerEvents: 'none' }}></div>
                  <div style={{ position: 'relative', zIndex: 2 }}>
                    <div style={{ marginBottom: '20px' }}>
                      <span style={{ fontFamily: "'Cinzel', serif", fontSize: '9px', letterSpacing: '2px', color: catColors[w.cat] || 'var(--ember)', textTransform: 'uppercase' }}>{w.cat}</span>
                      <span style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: '11px', color: 'rgba(196,185,168,0.3)', marginLeft: '12px' }}>{w.catAm}</span>
                    </div>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: w.tall ? '24px' : '19px', color: 'var(--parchment)', lineHeight: 1.3, marginBottom: '10px' }}>{w.title}</h3>
                    {w.titleAm && <div style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: '14px', color: 'var(--ember)', marginBottom: '20px', opacity: 0.7 }}>{w.titleAm}</div>}
                    <p style={{ fontSize: '13px', color: 'var(--ash)', lineHeight: 1.7, opacity: 0.8 }}>{w.excerpt}</p>
                  </div>
                  <div style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid rgba(196,185,168,0.07)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 2 }}>
                    <span style={{ fontFamily: "'Cinzel', serif", fontSize: '10px', color: 'rgba(196,185,168,0.3)', letterSpacing: '1px' }}>{w.readTime}</span>
                    <span style={{ fontFamily: "'Cinzel', serif", fontSize: '10px', color: 'var(--ember)', letterSpacing: '2px', transition: 'opacity 0.3s' }} className="read-arrow">Read →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cross-link */}
        <section style={{ padding: '60px', borderTop: '1px solid rgba(201,144,58,0.06)', textAlign: 'center' }}>
          <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '18px', color: 'var(--ash)', marginBottom: '28px' }}>Writings and artifacts are part of the same archive.</p>
          <Link to="/artifacts" style={{ fontFamily: "'Cinzel', serif", fontSize: '11px', letterSpacing: '3px', color: 'var(--ember)', textDecoration: 'none', textTransform: 'uppercase', borderBottom: '1px solid rgba(232,83,26,0.3)', paddingBottom: '4px' }}>Enter Artifacts →</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
