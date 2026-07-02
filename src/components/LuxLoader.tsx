import { cn } from '@/lib/utils';

interface LuxLoaderProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  className?: string;
  fullscreen?: boolean;
}

/**
 * Quiet-luxury loader. No spinning circles, no percentages.
 * A hairline champagne arc revolves around a breathing dot —
 * the visual equivalent of a butler saying "a moment, please."
 */
const LuxLoader = ({ size = 'md', label, className, fullscreen = false }: LuxLoaderProps) => {
  const dim = { sm: 22, md: 36, lg: 60 }[size];
  const stroke = size === 'lg' ? 1.25 : 1;
  const r = dim / 2 - stroke;

  const content = (
    <div className={cn('inline-flex flex-col items-center justify-center gap-3', className)}>
      <div className="relative" style={{ width: dim, height: dim }}>
        {/* Outer aura */}
        <span
          aria-hidden
          className="absolute inset-[-30%] rounded-full blur-xl opacity-60"
          style={{
            background:
              'radial-gradient(closest-side, rgba(220,196,140,0.35), transparent 70%)',
          }}
        />
        {/* Revolving hairline arc */}
        <svg
          viewBox={`0 0 ${dim} ${dim}`}
          width={dim}
          height={dim}
          className="relative"
          style={{ animation: 'lux-spin 2.8s cubic-bezier(.6,.05,.4,.95) infinite' }}
        >
          <defs>
            <linearGradient id={`lux-arc-${dim}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(220,196,140,0)" />
              <stop offset="55%" stopColor="rgba(220,196,140,0.35)" />
              <stop offset="100%" stopColor="rgba(220,196,140,1)" />
            </linearGradient>
          </defs>
          <circle
            cx={dim / 2}
            cy={dim / 2}
            r={r}
            fill="none"
            stroke="rgba(220,196,140,0.08)"
            strokeWidth={stroke}
          />
          <circle
            cx={dim / 2}
            cy={dim / 2}
            r={r}
            fill="none"
            stroke={`url(#lux-arc-${dim})`}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * r * 0.35} ${2 * Math.PI * r}`}
          />
        </svg>
        {/* Breathing dot */}
        <span
          aria-hidden
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: Math.max(3, dim * 0.12),
            height: Math.max(3, dim * 0.12),
            background:
              'radial-gradient(closest-side, #f4e6c2 0%, #d4b787 55%, rgba(212,183,135,0) 100%)',
            boxShadow: '0 0 12px rgba(220,196,140,0.7)',
            animation: 'lux-pulse 2.2s ease-in-out infinite',
          }}
        />
      </div>

      {label && (
        <span
          className="text-[10px] uppercase tracking-[0.45em] text-[#d4b787]/80"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {label}
        </span>
      )}

      <style>{`
        @keyframes lux-spin { to { transform: rotate(360deg); } }
        @keyframes lux-pulse {
          0%, 100% { opacity: .55; transform: translate(-50%, -50%) scale(.9); }
          50%      { opacity: 1;   transform: translate(-50%, -50%) scale(1.15); }
        }
      `}</style>
    </div>
  );

  if (!fullscreen) return content;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/85 backdrop-blur-sm"
      role="status"
      aria-live="polite"
    >
      {content}
    </div>
  );
};

export default LuxLoader;
