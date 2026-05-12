import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Nav() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    // On non-home pages, nav is always visible
    if (!isHome) {
      nav.classList.add('visible');
      return;
    }

    // On home, show after scrolling past hero
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: '#identity',
        start: 'top 85%',
        onEnter: () => nav.classList.add('visible'),
        onLeaveBack: () => nav.classList.remove('visible')
      });
    });

    const links = nav.querySelectorAll('.nav-link');
    const handleMouseMove = (e: MouseEvent) => {
      const link = e.currentTarget as HTMLElement;
      const rect = link.getBoundingClientRect();
      link.style.transform = `translate(${(e.clientX - rect.left - rect.width / 2) * 0.25}px, ${(e.clientY - rect.top - rect.height / 2) * 0.25}px)`;
    };
    const handleMouseLeave = (e: MouseEvent) => {
      (e.currentTarget as HTMLElement).style.transform = '';
    };
    links.forEach(link => {
      link.addEventListener('mousemove', handleMouseMove as EventListener);
      link.addEventListener('mouseleave', handleMouseLeave as EventListener);
    });

    return () => {
      links.forEach(link => {
        link.removeEventListener('mousemove', handleMouseMove as EventListener);
        link.removeEventListener('mouseleave', handleMouseLeave as EventListener);
      });
      ctx.revert();
    };
  }, [isHome]);

  return (
    <nav className="nav" id="nav" ref={navRef}>
      <Link to="/" className="nav-logo" style={{ textDecoration: 'none' }}>ናቶስ</Link>
      <ul className="nav-links">
        {isHome ? (
          <>
            <li><a href="#identity" className="nav-link">Identity</a></li>
            <li><a href="#pillars" className="nav-link">Pillars</a></li>
            <li><a href="#mirror" className="nav-link">Mirror</a></li>
            <li><a href="#archive" className="nav-link">Archive</a></li>
          </>
        ) : null}
        <li><Link to="/artifacts" className="nav-link">Artifacts</Link></li>
        <li><Link to="/writings" className="nav-link">Writings</Link></li>
        <li>
          <Link to="/coming-soon" className="nav-link" style={{ position: 'relative' }}>
            Soon
            <span style={{
              display: 'inline-block', width: '4px', height: '4px',
              background: 'var(--ember)', borderRadius: '50%',
              position: 'absolute', top: '2px', right: '-8px',
              boxShadow: '0 0 6px var(--flame)', animation: 'loadPulse 2s ease-in-out infinite'
            }}></span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
