/**
 * MAISON MOTION PRO — Élanor Caelure
 * ----------------------------------------------------------------------
 * Drop-in luxury motion. Import once, use anywhere:
 *
 *   import { MaisonIntro, GoldDust, Magnetic, TiltCard, RevealText,
 *            Unveil, Parallax, CursorHalo, RouteVeil } from '@/components/maison/MaisonMotion';
 *
 * Everything here:
 *   • is purely visual — no API, auth or database code
 *   • respects prefers-reduced-motion (effects simply don't run)
 *   • only runs pointer effects for a real mouse (never on touch)
 *   • pauses when off-screen or when the tab is hidden
 */
import {
  Fragment, useEffect, useLayoutEffect, useRef, useState,
  type CSSProperties, type ElementType, type ReactNode,
} from 'react';
import { useLocation } from '@/lib/router-compat';
import './maison-motion.css';

/* ------------------------------ helpers ------------------------------ */
const canMatch = () => typeof window !== 'undefined' && typeof window.matchMedia === 'function';
export const prefersReducedMotion = () => canMatch() && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasFinePointer = () => canMatch() && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const cx = (...parts: Array<string | false | undefined>) => parts.filter(Boolean).join(' ');

/** Adds `is-in` once the element is visible. Falls back to visible when IntersectionObserver is missing. */
function useInView<T extends HTMLElement>(threshold = 0.3, rootMargin = '0px 0px -8% 0px') {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }),
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin]);
  return { ref, seen };
}

/* --------------------------------------------------------------------
 * 1. MaisonIntro — "The House opens"
 *    Ivory doors, the mark resolves out of a blur, a gold line is drawn,
 *    then the doors part to reveal the page. ~3.4s, once per session,
 *    tap / click / Esc to skip. Never plays for reduced-motion visitors.
 * ------------------------------------------------------------------ */
export const MaisonIntro = ({
  logoSrc, wordmark = 'Élanor Caelure', storageKey = 'caelure:intro', holdMs = 2300, enabled = true, onDone,
}: { logoSrc?: string; wordmark?: string; storageKey?: string; holdMs?: number; enabled?: boolean; onDone?: () => void }) => {
  const [phase, setPhase] = useState<'off' | 'shown' | 'open'>('off');

  useEffect(() => {
    if (!enabled || prefersReducedMotion()) return;
    try { if (sessionStorage.getItem(storageKey)) return; } catch { /* private mode: just play it */ }
    setPhase('shown');
  }, [enabled, storageKey]);

  // While the doors are closed, page entrance animations wait (see .mxp-holding in the CSS)
  useLayoutEffect(() => {
    const html = document.documentElement;
    if (phase === 'shown') html.classList.add('mxp-holding'); else html.classList.remove('mxp-holding');
    return () => html.classList.remove('mxp-holding');
  }, [phase]);

  useEffect(() => {
    if (phase !== 'shown') return;
    try { sessionStorage.setItem(storageKey, '1'); } catch { /* ignore */ }
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    const open = () => setPhase('open');
    const timer = window.setTimeout(open, holdMs);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') open(); };
    window.addEventListener('keydown', onKey);
    return () => { window.clearTimeout(timer); window.removeEventListener('keydown', onKey); html.style.overflow = prev; };
  }, [phase, holdMs, storageKey]);

  useEffect(() => {
    if (phase !== 'open') return;
    const t = window.setTimeout(() => { setPhase('off'); onDone?.(); }, 1400);
    return () => window.clearTimeout(t);
  }, [phase, onDone]);

  if (phase === 'off') return null;
  return (
    <div
      className={cx('mxp-intro', phase === 'open' && 'mxp-intro--open')}
      role="presentation"
      aria-hidden
      onClick={() => setPhase('open')}
    >
      <div className="mxp-panel mxp-panel--l" />
      <div className="mxp-panel mxp-panel--r" />
      <div className="mxp-intro__center">
        {logoSrc && <img src={logoSrc} alt="" className="mxp-intro__mark" />}
        <div className="mxp-intro__line" />
        <div className="mxp-intro__word">{wordmark}</div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------
 * 2. GoldDust — a few dozen motes of gold drifting through the light.
 *    Place inside a `relative overflow-hidden` section.
 * ------------------------------------------------------------------ */
export const GoldDust = ({ density = 1, rgb = '156,126,78', className }: { density?: number; rgb?: string; className?: string }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || prefersReducedMotion()) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const coarse = canMatch() && window.matchMedia('(pointer: coarse)').matches;
    const count = Math.max(8, Math.round((coarse ? 16 : 38) * density));
    type Mote = { x: number; y: number; r: number; vx: number; vy: number; a: number; t: number; s: number; z: number };
    let w = 0, h = 0, raf = 0, visible = true;
    let motes: Mote[] = [];
    let px = 0, py = 0, tx = 0, ty = 0;

    const spawn = (): Mote => ({
      x: Math.random() * w, y: Math.random() * h, r: 0.6 + Math.random() * 1.7,
      vx: (Math.random() - 0.5) * 0.12, vy: -0.05 - Math.random() * 0.16,
      a: 0.2 + Math.random() * 0.5, t: Math.random() * Math.PI * 2, s: 0.006 + Math.random() * 0.014, z: 0.3 + Math.random() * 0.7,
    });
    const resize = () => {
      const box = canvas.getBoundingClientRect();
      w = box.width; h = box.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!motes.length) motes = Array.from({ length: count }, spawn);
    };
    const draw = () => {
      raf = 0;
      if (!visible || document.hidden) return;
      ctx.clearRect(0, 0, w, h);
      px += (tx - px) * 0.04; py += (ty - py) * 0.04;
      for (const m of motes) {
        m.t += m.s;
        m.x += m.vx + px * m.z * 0.35; m.y += m.vy + py * m.z * 0.2;
        if (m.y < -8) { m.y = h + 8; m.x = Math.random() * w; }
        if (m.x < -8) m.x = w + 8; else if (m.x > w + 8) m.x = -8;
        const tw = m.a * (0.55 + 0.45 * Math.sin(m.t));
        ctx.beginPath(); ctx.fillStyle = `rgba(${rgb},${(tw * 0.16).toFixed(3)})`; ctx.arc(m.x, m.y, m.r * 3.4, 0, 6.2832); ctx.fill();
        ctx.beginPath(); ctx.fillStyle = `rgba(${rgb},${tw.toFixed(3)})`; ctx.arc(m.x, m.y, m.r, 0, 6.2832); ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    const kick = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(draw); };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      tx = (e.clientX / window.innerWidth - 0.5) * 2; ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    const io = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      visible = entry.isIntersecting;
      kick();
    });
    io.observe(canvas);
    document.addEventListener('visibilitychange', kick);
    window.addEventListener('pointermove', onMove, { passive: true });
    kick();
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      document.removeEventListener('visibilitychange', kick);
      window.removeEventListener('pointermove', onMove);
    };
  }, [density, rgb]);

  return <canvas ref={ref} aria-hidden className={cx('mxp-dust', className)} />;
};

/* --------------------------------------------------------------------
 * 3. Magnetic — buttons lean toward the cursor, then settle back.
 *    Wrap a button/link. Use className="block w-full sm:w-auto" to keep layouts.
 * ------------------------------------------------------------------ */
export const Magnetic = ({ children, strength = 0.3, reach = 80, className }: { children: ReactNode; strength?: number; reach?: number; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !hasFinePointer() || prefersReducedMotion()) return;
    let raf = 0, x = 0, y = 0, tx = 0, ty = 0;
    const loop = () => {
      x += (tx - x) * 0.16; y += (ty - y) * 0.16;
      el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
      raf = Math.abs(tx - x) > 0.05 || Math.abs(ty - y) > 0.05 ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      const cxp = r.left + r.width / 2 - x, cyp = r.top + r.height / 2 - y; // base centre, minus current pull
      const dx = e.clientX - cxp, dy = e.clientY - cyp;
      const inside = Math.hypot(dx, dy) < Math.max(r.width, r.height) / 2 + reach;
      tx = inside ? dx * strength : 0; ty = inside ? dy * strength : 0;
      kick();
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); el.style.transform = ''; };
  }, [strength, reach]);
  return <span ref={ref} className={cx('mxp-magnetic', className)}>{children}</span>;
};

/* --------------------------------------------------------------------
 * 4. TiltCard — gentle 3D tilt with a moving champagne glare.
 * ------------------------------------------------------------------ */
export const TiltCard = ({ children, max = 5, glare = true, className }: { children: ReactNode; max?: number; glare?: boolean; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !hasFinePointer() || prefersReducedMotion()) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.transition = 'transform .12s linear';
      el.style.transform = `perspective(900px) rotateX(${((0.5 - py) * max * 2).toFixed(2)}deg) rotateY(${((px - 0.5) * max * 2).toFixed(2)}deg)`;
      if (glareRef.current) { glareRef.current.style.setProperty('--gx', `${px * 100}%`); glareRef.current.style.setProperty('--gy', `${py * 100}%`); }
    };
    const onLeave = () => { el.style.transition = 'transform .9s cubic-bezier(.16,.84,.24,1)'; el.style.transform = ''; };
    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave);
    return () => { el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerleave', onLeave); };
  }, [max]);
  return (
    <div ref={ref} className={cx('mxp-tilt', className)}>
      {children}
      {glare && <div ref={glareRef} aria-hidden className="mxp-tilt__glare" />}
    </div>
  );
};

/* --------------------------------------------------------------------
 * 5. RevealText — words (or letters) rise out of a mask, un-blurring,
 *    the moment the heading scrolls into view.
 *    <RevealText as="h2" text="A workshop of considered details." />
 * ------------------------------------------------------------------ */
export const RevealText = ({
  text, as: Tag = 'h2', chars = false, stagger, delay = 0, accent, accentClassName = 'italic text-[#9C7E4E]', className, style,
}: {
  text: string; as?: ElementType; chars?: boolean; stagger?: number; delay?: number;
  /** words to set in the accent style, e.g. accent={['considered']} */
  accent?: string[]; accentClassName?: string; className?: string; style?: CSSProperties;
}) => {
  const { ref, seen } = useInView<HTMLElement>(0.35);
  let n = 0;
  const step = stagger ?? (chars ? 28 : 70);
  return (
    <Tag
      ref={ref}
      aria-label={text}
      className={cx('mxp-split', seen && 'is-in', className)}
      style={{ '--stagger': `${step}ms`, '--delay': `${delay}ms`, ...style } as CSSProperties}
    >
      {text.split(' ').map((word, wi, all) => {
        const Wrap: ElementType = accent?.includes(word.replace(/[.,;:!?]+$/, '')) ? 'em' : 'span';
        return (
          <Fragment key={`${word}-${wi}`}>
            <Wrap className={cx('mxp-word', Wrap === 'em' && accentClassName)} aria-hidden>
              {(chars ? Array.from(word) : [word]).map((piece, ci) => (
                <span key={ci} className="mxp-w"><span style={{ '--i': n++ } as CSSProperties}>{piece}</span></span>
              ))}
            </Wrap>
            {wi < all.length - 1 ? ' ' : ''}
          </Fragment>
        );
      })}
    </Tag>
  );
};

/* --------------------------------------------------------------------
 * 6. Unveil — an image or card is revealed like a curtain rising,
 *    while its content settles from a slight zoom.
 * ------------------------------------------------------------------ */
export const Unveil = ({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) => {
  const { ref, seen } = useInView<HTMLDivElement>(0.2);
  return (
    <div ref={ref} className={cx('mxp-unveil', seen && 'is-in', className)} style={{ '--delay': `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
};

/* --------------------------------------------------------------------
 * 7. Parallax — decorative depth. speed 0.1 = subtle, negative = opposite.
 * ------------------------------------------------------------------ */
export const Parallax = ({ children, speed = 0.12, className }: { children: ReactNode; speed?: number; className?: string }) => {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = outer.current, layer = inner.current;
    if (!box || !layer || prefersReducedMotion()) return;
    let raf = 0, near = true;
    const update = () => {
      raf = 0;
      if (!near) return;
      const r = box.getBoundingClientRect();
      const offset = (r.top + r.height / 2 - window.innerHeight / 2) * -speed;
      layer.style.transform = `translate3d(0,${offset.toFixed(1)}px,0)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const io = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      near = entry.isIntersecting;
      onScroll();
    }, { rootMargin: '20% 0px' });
    io.observe(box);
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, [speed]);
  return <div ref={outer} className={className}><div ref={inner} className="mxp-parallax">{children}</div></div>;
};

/* --------------------------------------------------------------------
 * 8. CursorHalo — a small gold point and a lagging ring that blooms over
 *    links and buttons. Desktop mouse only; the real cursor stays visible.
 *    Mount once (e.g. in App.tsx).
 * ------------------------------------------------------------------ */
export const CursorHalo = () => {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const r = ring.current, d = dot.current;
    if (!r || !d || !hasFinePointer() || prefersReducedMotion()) return;
    let raf = 0, x = 0, y = 0, rx = 0, ry = 0, started = false;
    const loop = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      r.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX; y = e.clientY;
      d.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (!started) { started = true; rx = x; ry = y; r.classList.add('is-on'); d.classList.add('is-on'); raf = requestAnimationFrame(loop); }
      const link = (e.target as HTMLElement | null)?.closest('a, button, [role="button"], [data-cursor]');
      r.classList.toggle('is-link', !!link);
    };
    const hide = () => { r.classList.remove('is-on'); d.classList.remove('is-on'); cancelAnimationFrame(raf); started = false; };
    const down = () => r.classList.add('is-down');
    const up = () => r.classList.remove('is-down');
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', down); window.addEventListener('pointerup', up);
    document.documentElement.addEventListener('mouseleave', hide);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', down); window.removeEventListener('pointerup', up);
      document.documentElement.removeEventListener('mouseleave', hide);
    };
  }, []);
  return (<><div ref={ring} aria-hidden className="mxp-cursor"><i /></div><div ref={dot} aria-hidden className="mxp-cursor-dot" /></>);
};

/* --------------------------------------------------------------------
 * 9. RouteVeil — moving between pages dips through the House's own
 *    background colour with a single gold line drawn across.
 *    Mount once INSIDE <BrowserRouter>. Skips the first load.
 * ------------------------------------------------------------------ */
export const RouteVeil = ({ ignore }: { ignore?: (pathname: string) => boolean }) => {
  const { pathname } = useLocation();
  const first = useRef(true);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (prefersReducedMotion() || ignore?.(pathname)) return;
    setTick((t) => t + 1);
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!tick) return null;
  return <div key={tick} aria-hidden className="mxp-veil" onAnimationEnd={(e) => { if (e.target === e.currentTarget) setTick(0); }} />;
};
