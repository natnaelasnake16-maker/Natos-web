import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function RuleWall() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('#rule-wall .section-label, #rule-wall h2, #rule-wall .rule-subtitle', {
        scrollTrigger: { trigger: '#rule-wall', start: 'top 75%' },
        y: 30, duration: 0.9, stagger: 0.1, ease: 'power3.out'
      });
      gsap.from('.rule-card', {
        scrollTrigger: { trigger: '#rule-wall', start: 'top 70%' },
        y: 50, duration: 0.8, stagger: 0.12, ease: 'power3.out'
      });
    });
    return () => ctx.revert();
  }, []);

  const rules = [
    {
      num: 'R.01', numAm: '፩', title: 'No Easy Answers', titleAm: 'ቀላል መልስ የለም',
      desc: 'The audience is old enough to sit with the question. We do not wrap truth in comfort.',
      icon: <path d="M9 9a3 3 0 115 2.5c-.8.5-1.5 1.2-1.5 2.5V15M12 19h.01" stroke="currentColor" fill="none" strokeWidth="1" strokeLinecap="round"/>
    },
    {
      num: 'R.02', numAm: '፪', title: 'No Ethnic Partisanship', titleAm: 'ብሔራዊ ዝምድና የለም',
      desc: 'No group is the hero. No group is the villain. Complexity is the only loyalty we hold.',
      icon: <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="currentColor" fill="none" strokeWidth="1" strokeLinecap="round"/>
    },
    {
      num: 'R.03', numAm: '፫', title: 'The Archive Implicates Itself', titleAm: 'ታሪክ ራሱን ያሳያል',
      desc: 'ናቶስ is not above the culture it documents. It is inside it, implicated in every silence it names.',
      icon: <path d="M12 2v20M8 6h4M8 18h4M16 12H8" stroke="currentColor" fill="none" strokeWidth="1" strokeLinecap="round"/>
    },
    {
      num: 'R.04', numAm: '፬', title: 'Craft Before Speed', titleAm: 'ጥበብ ከፍጥነት በፊት',
      desc: 'A rushed post that does not land is worse than silence. The archive does not chase the algorithm.',
      icon: <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" stroke="currentColor" fill="none" strokeWidth="1" strokeLinecap="round"/>
    },
    {
      num: 'R.05', numAm: '፭', title: 'Amharic Is Not A Subtitle', titleAm: 'አማርኛ ትርጉም አይደለም',
      desc: 'The Amharic carries emotional weight. The English carries argument. Neither is decoration for the other.',
      icon: <path d="M4 6h16M4 12h10M4 18h16" stroke="currentColor" fill="none" strokeWidth="1" strokeLinecap="round"/>
    },
    {
      num: 'R.06', numAm: '፮', title: 'The Flame Burns Independently', titleAm: 'እሳቱ ነፃ ነው',
      desc: 'No party. No NGO voice. No owned mirror. The archive belongs to the question, not to those who fund comfort.',
      icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" fill="none" strokeWidth="1"/>
    },
  ];

  return (
    <section className="section poster-section" id="rule-wall" style={{ background: 'linear-gradient(180deg, var(--void), var(--stone), var(--void))' }}>
      {/* Stone grain texture */}
      <div style={{ position: 'absolute', inset: 0.05, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'1\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")', backgroundSize: 'cover', pointerEvents: 'none' }}></div>
      {/* Ember glow behind */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '800px', height: '400px', background: 'radial-gradient(ellipse, rgba(232,83,26,0.06) 0%, transparent 70%)', pointerEvents: 'none' }}></div>

      <div style={{ maxWidth: '1200px', width: '100%', position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>Chapter 09</div>
          <h2 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(32px, 4vw, 56px)', color: 'var(--parchment)', marginTop: '16px' }}>
            The Rules That Cannot Break
          </h2>
          <p className="rule-subtitle" style={{ color: 'var(--ash)', maxWidth: '600px', margin: '20px auto 0', lineHeight: 1.8, fontSize: '15px' }}>
            Six non-negotiables that govern everything ናቶስ publishes, no matter the platform, pressure, or audience.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
          {rules.map((rule, i) => (
            <div key={i} className="rule-card geez-card" style={{ textAlign: 'left', cursor: 'default' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(232,83,26,0.25)';
                e.currentTarget.style.transform = 'translateY(-6px)';
                const glow = e.currentTarget.querySelector('.rule-glow') as HTMLElement;
                if (glow) glow.style.opacity = '1';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(201,144,58,0.08)';
                e.currentTarget.style.transform = '';
                const glow = e.currentTarget.querySelector('.rule-glow') as HTMLElement;
                if (glow) glow.style.opacity = '0';
              }}
            >
              {/* Glow overlay */}
              <div className="rule-glow" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(232,83,26,0.08), transparent 70%)', transition: 'opacity 0.5s', pointerEvents: 'none' }}></div>
              {/* Faint Ge'ez number watermark */}
              <div style={{ position: 'absolute', bottom: '-10px', right: '10px', fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: '120px', color: 'var(--flame)', opacity: 0.06, lineHeight: 1, pointerEvents: 'none', userSelect: 'none' }}>{rule.numAm}</div>

              {/* Top row: code + icon */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px', position: 'relative', zIndex: 2 }}>
                <span style={{ fontFamily: "'Cinzel', serif", fontSize: '11px', color: 'var(--gold)', letterSpacing: '3px' }}>{rule.num}</span>
                <svg width="22" height="22" viewBox="0 0 24 24" style={{ color: 'var(--ember)', flexShrink: 0 }}>
                  {rule.icon}
                </svg>
              </div>

              <div className="geez-card-title" style={{ position: 'relative', zIndex: 2, textAlign: 'left' }}>{rule.title}</div>
              <div className="geez-card-title-am" style={{ position: 'relative', zIndex: 2, textAlign: 'left' }}>{rule.titleAm}</div>
              <div className="geez-card-desc" style={{ position: 'relative', zIndex: 2, textAlign: 'left', opacity: 1, transform: 'none', marginTop: '16px' }}>{rule.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
