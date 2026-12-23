import { useEffect, useRef, useState } from 'react';
import markAsset from '@/assets/caelure-mark.png';

interface VoidLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'mark' | 'wordmark';
  /**
   * Adaptive backdrop mode.
   *  - 'auto'    → sample the nearest opaque ancestor and pick ivory (on dark) or obsidian (on light)
   *  - 'ivory'   → warm ivory disc (for dark surfaces)
   *  - 'obsidian'→ deep near-black disc (for light surfaces)
   *  - 'none'    → no backing plate, only the aura
   */
  backdrop?: 'auto' | 'ivory' | 'obsidian' | 'none';
}

/** Walk up the DOM until we find an ancestor with an opaque background colour. */
const readAncestorBg = (el: HTMLElement | null): { r: number; g: number; b: number } | null => {
  let node: HTMLElement | null = el?.parentElement ?? null;
  while (node && node !== document.documentElement) {
    const bg = getComputedStyle(node).backgroundColor;
    const m = bg.match(/rgba?\(([^)]+)\)/);
    if (m) {
      const parts = (m[1] ?? '').split(',').map((n) => parseFloat(n.trim()));
      const [r = 0, g = 0, b = 0, a = 1] = parts;
      if (a > 0.5) return { r, g, b };
    }
    node = node.parentElement;
  }
  // fall back to <body>
  const bodyBg = getComputedStyle(document.body).backgroundColor;
  const m = bodyBg.match(/rgba?\(([^)]+)\)/);
  if (m) {
    const [r = 0, g = 0, b = 0] = (m[1] ?? '').split(',').map((n) => parseFloat(n.trim()));
    return { r, g, b };
  }
  return null;
};

const relLuminance = ({ r, g, b }: { r: number; g: number; b: number }) => {
  const toLin = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
};

/**
 * The Élanor House Mark.
 *
 * The mark artwork is black. To keep it legible on any surface, a backing
 * disc is placed behind it — ivory on dark surfaces, obsidian on light — so
 * the C✦ never dissolves into its section.
 */
const VoidLogo = ({ size = 'md', variant = 'wordmark', backdrop = 'auto' }: VoidLogoProps) => {
  const sizes = {
    sm: { mark: 'h-8 w-8', title: 'text-[11px]', sub: 'text-[8px]', gap: 'gap-1.5' },
    md: { mark: 'h-11 w-11', title: 'text-[13px]', sub: 'text-[9px]', gap: 'gap-2' },
    lg: { mark: 'h-16 w-16', title: 'text-[16px]', sub: 'text-[10px]', gap: 'gap-3' },
  };
  const s = sizes[size];

  const wrapRef = useRef<HTMLSpanElement>(null);
  const [resolved, setResolved] = useState<'ivory' | 'obsidian' | 'none'>(
    backdrop === 'auto' ? 'ivory' : (backdrop as 'ivory' | 'obsidian' | 'none'),
  );

  useEffect(() => {
    if (backdrop !== 'auto') {
      setResolved(backdrop);
      return;
    }
    const sample = () => {
      const bg = readAncestorBg(wrapRef.current);
      if (!bg) return;
      // Luminance below 0.5 → dark surface → ivory backing. Otherwise obsidian.
      setResolved(relLuminance(bg) < 0.5 ? 'ivory' : 'obsidian');
    };
    sample();
    // Re-sample on theme/resize changes.
    window.addEventListener('resize', sample);
    const obs = new MutationObserver(sample);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme', 'style'] });
    return () => {
      window.removeEventListener('resize', sample);
      obs.disconnect();
    };
  }, [backdrop]);

  const backings = {
    ivory: {
      aura: 'rgba(176,146,96,0.32)',
      plate:
        'radial-gradient(closest-side, hsl(38 40% 96%) 0%, hsl(38 42% 84%) 55%, hsl(38 44% 66%) 88%, transparent 100%)',
      rim: 'inset 0 0 0 1px rgba(156,126,78,0.55)',
      shadow: '0 8px 28px rgba(0,0,0,0.45)',
      invert: false,
    },
    // On light (parchment) surfaces the black mark is already legible — a dark
    // disc only reads as a blot. Use a barely-there warm halo instead.
    obsidian: {
      aura: 'rgba(156,126,78,0.14)',
      plate:
        'radial-gradient(closest-side, rgba(255,252,246,0.85) 0%, rgba(244,237,226,0.45) 62%, transparent 100%)',
      rim: 'inset 0 0 0 1px rgba(156,126,78,0.16)',
      shadow: '0 2px 10px rgba(42,38,34,0.07)',
      invert: false,
    },
    none: null,
  } as const;

  const b = backings[resolved];
  const modes = (['ivory', 'obsidian'] as const);

  const MarkImg = (
    <span ref={wrapRef} className="relative inline-flex items-center justify-center lux-gleam mx-keep-font">
      {resolved !== 'none' && modes.map((mode) => {
        const bb = backings[mode]!;
        const active = resolved === mode;
        return (
          <span key={mode} aria-hidden className="absolute inset-0 pointer-events-none">
            <span
              className="absolute inset-[-40%] rounded-full blur-2xl transition-opacity duration-[900ms] ease-[cubic-bezier(0.22,0.61,0.36,1)]"
              style={{
                background: `radial-gradient(closest-side, ${bb.aura}, transparent 70%)`,
                opacity: active ? 0.8 : 0,
              }}
            />
            <span
              className="absolute inset-[-18%] rounded-full transition-opacity duration-[900ms] ease-[cubic-bezier(0.22,0.61,0.36,1)]"
              style={{
                background: bb.plate,
                boxShadow: `${bb.rim}, ${bb.shadow}`,
                opacity: active ? 1 : 0,
              }}
            />
          </span>
        );
      })}
      <span className="relative inline-block">
        <img
          src={markAsset}
          alt="Caelure mark"
          className={`${s.mark} object-contain block transition-[filter] duration-[900ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
            b && b.invert ? 'invert' : ''
          }`}
          loading="eager"
          decoding="async"
        />
      </span>
    </span>
  );

  if (variant === 'mark') return MarkImg;

  // Word colours follow the same surface reading as the backing plate, so the
  // wordmark never sits pale-on-pale.
  const onDark = resolved === 'ivory';
  const titleColor = onDark ? '#F3EDE2' : '#241F1A';
  const subColor = onDark ? 'rgba(243,237,226,0.62)' : 'rgba(36,31,26,0.55)';

  return (
    <div className={`inline-flex items-center ${s.gap} lux-fade select-none`}>
      {MarkImg}
      <span className="flex flex-col leading-none">
        <span
          className={`${s.title} font-serif-display uppercase transition-colors duration-[900ms]`}
          style={{ letterSpacing: '0.16em', color: titleColor }}
        >
          Élanor Caelure
        </span>
        <span
          className={`${s.sub} uppercase mt-1.5 transition-colors duration-[900ms]`}
          style={{ letterSpacing: '0.32em', color: subColor }}
        >
          by Élanor
        </span>
      </span>
    </div>
  );
};

export default VoidLogo;
