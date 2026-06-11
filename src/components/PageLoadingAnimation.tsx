import { useState, useEffect } from 'react';
import markAsset from '@/assets/caelure-mark.png.asset.json';

interface PageLoadingAnimationProps {
  onComplete: () => void;
  minDuration?: number;
}

/**
 * Quiet luxury loader. No spinners, no percentages screamed at the user.
 * A single hairline draws across the page while the mark breathes.
 */
const PageLoadingAnimation = ({ onComplete, minDuration = 1800 }: PageLoadingAnimationProps) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setFadeOut(true);
      window.setTimeout(onComplete, 700);
    }, minDuration);
    return () => window.clearTimeout(t);
  }, [minDuration, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#0a0a0a] text-[#efe8d8] transition-opacity duration-700 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Atmospheric halo */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(212,183,135,0.10) 0%, transparent 55%)',
        }}
      />

      {/* Mark with slow gleam */}
      <div className="relative mb-10 lux-gleam">
        <div className="absolute inset-[-30%] rounded-full lux-breath" style={{ background: 'radial-gradient(closest-side, rgba(220,196,140,0.22), transparent 70%)' }} />
        <img
          src={markAsset.url}
          alt=""
          className="relative h-16 w-16 object-contain invert"
          style={{ animation: 'lux-fade 1.4s cubic-bezier(.2,.7,.2,1) both' }}
        />
      </div>

      {/* Wordmark, hand-set */}
      <div
        className="text-[11px] uppercase mb-1"
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          color: '#d4b787',
          opacity: 0.85,
          animation: 'lux-letter 1.6s .2s cubic-bezier(.16,.84,.24,1) both',
        }}
      >
        Élanor&nbsp;Caelure
      </div>
      <div
        className="text-[9px] uppercase tracking-[0.5em] text-[#efe8d8]/45"
        style={{ fontFamily: "'Space Grotesk', sans-serif", animation: 'lux-fade 1.4s .5s both' }}
      >
        by Élanor
      </div>

      {/* Hairline progress — a single line drawing across */}
      <div className="relative mt-16 h-px w-56 overflow-hidden bg-[#d4b787]/10">
        <span
          className="absolute inset-y-0 left-0 w-full origin-left bg-gradient-to-r from-transparent via-[#d4b787] to-transparent"
          style={{ animation: `lux-hairline ${minDuration}ms cubic-bezier(.4,0,.2,1) forwards` }}
        />
      </div>
      <style>{`
        @keyframes lux-hairline {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>

      <p className="mt-8 text-[10px] uppercase tracking-[0.45em] text-[#efe8d8]/35" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
        a moment, please
      </p>
    </div>
  );
};

export default PageLoadingAnimation;
