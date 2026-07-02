import markAsset from '@/assets/caelure-mark.png.asset.json';

interface VoidLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'mark' | 'wordmark';
}

/**
 * The Élanor House Mark.
 *
 * One symbol everywhere: the C✦ Caelure mark, optionally accompanied by an
 * editorial signature ("ÉLANOR CAELURE · by Élanor"). No external wordmark
 * image — the typography IS the wordmark, hand-set in our house serif.
 */
const VoidLogo = ({ size = 'md', variant = 'wordmark' }: VoidLogoProps) => {
  const sizes = {
    sm: { mark: 'h-8 w-8', title: 'text-[11px]', sub: 'text-[8px]', gap: 'gap-1.5' },
    md: { mark: 'h-11 w-11', title: 'text-[13px]', sub: 'text-[9px]', gap: 'gap-2' },
    lg: { mark: 'h-16 w-16', title: 'text-[16px]', sub: 'text-[10px]', gap: 'gap-3' },
  };
  const s = sizes[size];

  const MarkImg = (
    <span className="relative inline-flex items-center justify-center lux-gleam">
      {/* Outer champagne aura */}
      <span
        aria-hidden
        className="absolute inset-[-35%] rounded-full opacity-70 blur-2xl"
        style={{
          background:
            'radial-gradient(closest-side, rgba(220,196,140,0.28), transparent 70%)',
        }}
      />
      {/* Luminous backing plate — lets a dark mark read on dark surfaces */}
      <span
        aria-hidden
        className="absolute inset-[-14%] rounded-full"
        style={{
          background:
            'radial-gradient(closest-side, hsl(36 32% 94% / 0.96) 0%, hsl(38 40% 80% / 0.9) 55%, hsl(38 42% 64% / 0.72) 85%, transparent 100%)',
          boxShadow:
            'inset 0 0 0 1px rgba(220,196,140,0.55), 0 6px 24px rgba(0,0,0,0.35)',
        }}
      />
      <img
        src={markAsset.url}
        alt="Caelure mark"
        className={`${s.mark} object-contain relative`}
        loading="eager"
        decoding="async"
      />
    </span>
  );

  if (variant === 'mark') return MarkImg;

  return (
    <div className={`inline-flex items-center ${s.gap} lux-fade select-none`}>
      {MarkImg}
      <span className="flex flex-col leading-none">
        <span
          className={`${s.title} font-serif-display tracking-[0.22em] uppercase text-foreground`}
          style={{
            background:
              'linear-gradient(180deg, hsl(36 30% 92%) 0%, hsl(38 38% 70%) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Élanor Caelure
        </span>
        <span className={`${s.sub} tracking-[0.5em] uppercase text-muted-foreground/70 mt-1.5`}>
          by Élanor
        </span>
      </span>
    </div>
  );
};

export default VoidLogo;
