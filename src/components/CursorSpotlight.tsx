import { useEffect, useRef } from 'react';

/**
 * A soft champagne pointer glow that follows the cursor with easing.
 * Silent on touch devices. Fixed, non-interactive, blend-mode soft-light.
 */
const CursorSpotlight = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(hover: none)').matches) return;

    const el = dotRef.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      if (!visibleRef.current) {
        el.style.opacity = '1';
        visibleRef.current = true;
      }
    };
    const onLeave = () => {
      el.style.opacity = '0';
      visibleRef.current = false;
    };

    const tick = () => {
      const c = currentRef.current;
      const t = targetRef.current;
      c.x += (t.x - c.x) * 0.14;
      c.y += (t.y - c.y) * 0.14;
      el.style.transform = `translate3d(${c.x - 220}px, ${c.y - 220}px, 0)`;
      rafRef.current = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[9] h-[440px] w-[440px] rounded-full opacity-0 transition-opacity duration-500"
      style={{
        background:
          'radial-gradient(closest-side, rgba(212,183,135,0.16), rgba(212,183,135,0.05) 45%, transparent 70%)',
        mixBlendMode: 'soft-light',
        willChange: 'transform, opacity',
      }}
    />
  );
};

export default CursorSpotlight;
