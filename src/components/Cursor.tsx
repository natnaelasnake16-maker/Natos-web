import { useEffect, useRef } from 'react';

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    let mx = 0, my = 0, cx = 0, cy = 0, fx = 0, fy = 0;
    let animationFrameId: number;

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };

    document.addEventListener('mousemove', onMouseMove);

    const loopCursor = () => {
      cx += (mx - cx) * 0.18; 
      cy += (my - cy) * 0.18;
      fx += (mx - fx) * 0.1; 
      fy += (my - fy) * 0.1;
      
      cursor.style.left = cx - 10 + 'px'; 
      cursor.style.top = cy - 10 + 'px';
      follower.style.left = fx - 3 + 'px'; 
      follower.style.top = fy - 3 + 'px';
      
      animationFrameId = requestAnimationFrame(loopCursor);
    };

    loopCursor();

    const addHover = () => cursor.classList.add('hover');
    const removeHover = () => cursor.classList.remove('hover');

    const attachHoverEvents = () => {
      document.querySelectorAll('a, button, .geez-card, .archive-item, .mirror-item, .geez-symbol').forEach(el => {
        el.addEventListener('mouseenter', addHover);
        el.addEventListener('mouseleave', removeHover);
      });
    };

    const observer = new MutationObserver(() => {
      attachHoverEvents();
    });
    
    observer.observe(document.body, { childList: true, subtree: true });
    attachHoverEvents();

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      document.querySelectorAll('a, button, .geez-card, .archive-item, .mirror-item, .geez-symbol').forEach(el => {
        el.removeEventListener('mouseenter', addHover);
        el.removeEventListener('mouseleave', removeHover);
      });
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="cursor"></div>
      <div ref={followerRef} className="cursor-follower"></div>
    </>
  );
}
