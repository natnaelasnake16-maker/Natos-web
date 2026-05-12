import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Mirror() {
  useEffect(() => {
    gsap.from('.mirror-content > *', {
      scrollTrigger: { trigger: '#mirror', start: 'top 70%', toggleActions: 'play none none none' },
      y: 40, duration: 1.2, stagger: 0.15, ease: 'power3.out'
    });

    gsap.to('.mirror-flame-line', {
      scrollTrigger: { trigger: '#mirror', start: 'top 60%', toggleActions: 'play none none none' },
      width: '100px', duration: 1.5, ease: 'power3.out', delay: 0.6
    });

    // Slow flicker
    gsap.to('.mirror-flame-line', {
      opacity: 0.5, duration: 2, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2
    });

    return () => { ScrollTrigger.getAll().filter(t => t.vars?.trigger?.closest && (t.vars.trigger.closest(`#${file.replace(".tsx","")}`)) ).forEach(t => t.kill()); };
  }, []);

  return (
    <section className="section mirror-section" id="mirror">
      <div className="mirror-container">
        <div className="section-label" style={{ justifyContent: 'center' }}>Chapter 06</div>
        <h2 className="mirror-title">ጥያቄው — The Question</h2>
        <p style={{ color: 'var(--ash)', maxWidth: '700px', margin: '0 auto', lineHeight: 1.8, fontSize: '16px', marginBottom: '80px' }}>
          These are the weekly provocation posts. No answer is provided. The question is the content. 
          Each one is designed to sit in the viewer's mind long after the video stops.
        </p>

        <div className="mirror-content" style={{ textAlign: 'center', maxWidth: '800px', width: '100%', margin: '0 auto', position: 'relative', zIndex: 2, padding: '40px 0' }}>
          <h3 style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif", fontSize: 'clamp(40px, 6vw, 80px)', color: 'var(--parchment)', lineHeight: 1.2, textShadow: '0 0 40px rgba(232,83,26,0.1)' }}>በምን ቋንቋ ነው ሕልምህ?</h3>
          
          <div className="mirror-flame-line" style={{ width: '0px', height: '1px', background: 'var(--ember)', margin: '40px auto', boxShadow: '0 0 10px var(--flame)' }}></div>
          
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(16px, 2vw, 22px)', color: 'var(--gold)', fontStyle: 'italic', lineHeight: 1.6, maxWidth: '600px', margin: '0 auto' }}>
            What language do you dream in? And what does it mean if it is no longer your mother tongue?
          </p>
        </div>
      </div>
    </section>
  );
}
