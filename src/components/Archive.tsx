import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Archive() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      // Pin and horizontal scroll
      const container = document.querySelector('.archive-cards-container') as HTMLElement;
      if (container) {
        const totalScroll = container.scrollWidth - window.innerWidth + 120; // 60px padding on each side
        
        gsap.to(container, {
          x: () => -totalScroll,
          ease: 'none',
          scrollTrigger: {
            trigger: '.archive-pin-container',
            pin: true,
            scrub: 1,
            start: 'center center',
            end: () => `+=${totalScroll}`
          }
        });
      }
    });

    mm.add('(max-width: 1023px)', () => {
      // Simple fade in on mobile
      gsap.from('.series-card', {
        scrollTrigger: { trigger: '.archive-cards-container', start: 'top 80%' },
        y: 40, duration: 0.8, stagger: 0.1
      });
      
      const container = document.querySelector('.archive-cards-container') as HTMLElement;
      if (container) {
        container.style.overflowX = 'auto';
        container.style.scrollSnapType = 'x mandatory';
        const cards = container.querySelectorAll('.series-card');
        cards.forEach((c: any) => c.style.scrollSnapAlign = 'center');
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section className="archive-section" id="archive">
      <div className="archive-pin-container" style={{ width: '100%', position: 'relative' }}>
        
        <div className="archive-container" style={{ marginBottom: '40px' }}>
          <div className="archive-header">
            <div>
              <div className="section-label">Chapter 05</div>
              <h2 className="archive-title">Content Series</h2>
            </div>
            <div className="archive-subtitle">Recurring formats build habit.<br/>Series build identity.</div>
          </div>
        </div>

        <div className="archive-scroll-wrapper" style={{ overflow: 'hidden', padding: '0 60px' }}>
          <div className="archive-cards-container" style={{ display: 'flex', gap: '30px', width: 'max-content' }}>
            {[
              { num: 'ም', titleAm: 'ምን ሆናችሁ?', freq: 'Weekly', desc: 'What Have You Become? A before/after format. Ethiopian cultural strength placed alongside its modern abandonment.' },
              { num: 'ታ', titleAm: 'የጠፋው ታሪክ', freq: 'Bi-Weekly', desc: 'The Forgotten Archive. Deep historical storytelling. One forgotten Ethiopian figure or movement per episode.' },
              { num: '120', titleAm: '120 ሚሊዮን', freq: 'Weekly', desc: 'Visual storytelling that centers the Ethiopia outside Addis Ababa. Silent, cinematic portraits.' },
              { num: 'ም', titleAm: 'ከምዕራቡ ዓይን', freq: 'Monthly', desc: 'The Western Lens. Deconstruction of how Western media has framed Ethiopia.' },
              { num: 'ጥ', titleAm: 'የጥላው ሥራ', freq: 'Monthly', desc: 'Shadow Work. The parts of national identity that are too painful to examine.' },
              { num: 'ፍ', titleAm: 'ፍቅር ብቻ አይደለም', freq: 'Monthly', desc: 'Love Is Not Enough. When ideas like feminism travel from the West to Ethiopia, what gets distorted?' }
            ].map((card, i) => (
              <div key={i} className="archive-item series-card" style={{ width: '380px', height: '540px', flexShrink: 0 }}>
                <div className="archive-item-symbol">{card.num}</div>
                <div className="archive-item-content">
                  <div className="archive-item-tag">{card.freq}</div>
                  <h3 className="archive-item-title">{card.titleAm}</h3>
                  <p className="archive-item-desc">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
