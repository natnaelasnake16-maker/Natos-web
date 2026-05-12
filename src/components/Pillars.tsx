import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Pillars() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Subtle lift only — no opacity:0 so cards are always visible
      gsap.from('#pillars .section-label, #pillars h2, #pillars > div > div:first-child p', {
        scrollTrigger: { trigger: '#pillars', start: 'top 80%' },
        y: 30, duration: 0.9, stagger: 0.1, ease: 'power3.out'
      });
      gsap.from('#pillars .geez-card', {
        scrollTrigger: { trigger: '#pillars .cards-grid', start: 'top 90%' },
        y: 40, duration: 0.7, stagger: 0.06, ease: 'power3.out'
      });
    });

    const cards = document.querySelectorAll('#pillars .geez-card');
    const handleMouseMove = (e: MouseEvent) => {
      const card = e.currentTarget as HTMLElement;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      card.style.transform = `translateY(-8px) scale(1.02) perspective(800px) rotateX(${-y * 0.03}deg) rotateY(${x * 0.03}deg)`;
    };
    const handleMouseLeave = (e: MouseEvent) => { (e.currentTarget as HTMLElement).style.transform = ''; };
    cards.forEach(card => {
      card.addEventListener('mousemove', handleMouseMove as EventListener);
      card.addEventListener('mouseleave', handleMouseLeave as EventListener);
    });

    return () => {
      cards.forEach(card => {
        card.removeEventListener('mousemove', handleMouseMove as EventListener);
        card.removeEventListener('mouseleave', handleMouseLeave as EventListener);
      });
      ctx.revert();
    };
  }, []);

  return (
    <>
      <section className="section poster-section" id="pillars">
        <div style={{ maxWidth: '1400px', width: '100%', position: 'relative', zIndex: 2 }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>Chapter 03</div>
            <h2 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(32px, 4vw, 56px)', marginTop: '16px' }}>The Eight Pillars</h2>
            <p style={{ color: 'var(--ash)', maxWidth: '600px', margin: '20px auto 0', lineHeight: 1.8, fontSize: '15px' }}>
              Every post, reel, thread, or visual belongs to one or more of these content territories.
              They are not categories — they are temperatures. Different heats for different truths.
            </p>
          </div>
          <div className="cards-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {[
              { num: '፩', title: 'The Forgotten Archive', titleAm: 'የጠፋው ታሪክ', desc: 'History without perfume. Memory without mythology.', icon: <path d="M4 6h16M4 12h10M4 18h16" stroke="currentColor" fill="none" strokeWidth="1"/> },
              { num: '፪', title: 'The Western Lens', titleAm: 'የምዕራቡ ዓይን', desc: 'How the world framed Ethiopia, and how we began to believe the frame.', icon: <path d="M12 5c-7 0-10 7-10 7s3 7 10 7 10-7 10-7-3-7-10-7zm0 10a3 3 0 110-6 3 3 0 010 6z" stroke="currentColor" fill="none" strokeWidth="1"/> },
              { num: '፫', title: 'The Mirror', titleAm: 'መስተዋቱ', desc: 'The contradictions we inherited, performed, and refused to name.', icon: <path d="M12 2v20M8 6h4M8 18h4" stroke="currentColor" fill="none" strokeWidth="1"/> },
              { num: '፬', title: '120 Million', titleAm: '120 ሚሊዮን', desc: 'The Ethiopia outside the Addis Ababa algorithm.', icon: <path d="M12 2a6 6 0 00-6 6c0 5 6 12 6 12s6-7 6-12a6 6 0 00-6-6zm0 8a2 2 0 110-4 2 2 0 010 4z" stroke="currentColor" fill="none" strokeWidth="1"/> },
              { num: '፭', title: 'Mindset & Mentality', titleAm: 'አስተሳሰብ', desc: 'The psychology behind silence, shame, obedience, and fear.', icon: <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" fill="none" strokeWidth="1"/> },
              { num: '፮', title: 'Cultural Memory', titleAm: 'ባሕላዊ ትውስታ', desc: 'The rituals and symbols disappearing while we scroll.', icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" fill="none" strokeWidth="1"/> },
              { num: '፯', title: 'Revolutionary Figures', titleAm: 'አብዮተኞቹ', desc: 'People who asked dangerous questions before we learned to avoid them.', icon: <path d="M12 12a4 4 0 100-8 4 4 0 000 8zm-8 8s1-4 8-4 8 4 8 4" stroke="currentColor" fill="none" strokeWidth="1"/> },
              { num: '፰', title: 'The Question', titleAm: 'ጥያቄው', desc: 'A question placed like a knife on the table.', icon: <path d="M9 9a3 3 0 115 2.5c-.8.5-1.5 1.2-1.5 2.5V15M12 19h.01" stroke="currentColor" fill="none" strokeWidth="1" strokeLinecap="round"/> }
            ].map((p, i) => (
              <div key={i} className="geez-card">
                <span className="geez-card-corner">0{i + 1}</span>
                <div className="geez-card-number">{p.num}</div>
                <div style={{ position: 'relative', zIndex: 2 }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" style={{ color: 'var(--gold)', marginBottom: '16px' }}>{p.icon}</svg>
                </div>
                <div className="geez-card-title">{p.title}</div>
                <div className="geez-card-title-am">{p.titleAm}</div>
                <div className="geez-card-desc">{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
