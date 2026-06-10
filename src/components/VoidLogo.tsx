import wordmarkAsset from '@/assets/elanor-wordmark-gold.png.asset.json';
import markAsset from '@/assets/caelure-mark.png.asset.json';

interface VoidLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'mark' | 'wordmark';
}

const VoidLogo = ({ size = 'md', variant = 'wordmark' }: VoidLogoProps) => {
  const sizes = {
    sm: { mark: 'h-7 w-7', word: 'h-6', sub: 'text-[8px]' },
    md: { mark: 'h-10 w-10', word: 'h-8', sub: 'text-[9px]' },
    lg: { mark: 'h-14 w-14', word: 'h-12', sub: 'text-[10px]' },
  };
  const s = sizes[size];

  if (variant === 'mark') {
    return (
      <img
        src={markAsset.url}
        alt="Caelure"
        className={`${s.mark} object-contain lux-fade dark:invert`}
      />
    );
  }

  return (
    <div className="flex flex-col items-center leading-none lux-fade">
      <img
        src={wordmarkAsset.url}
        alt="Élanor Caelure"
        className={`${s.word} w-auto object-contain drop-shadow-[0_0_18px_rgba(220,196,140,0.18)]`}
        loading="eager"
      />
      <span className={`${s.sub} tracking-[0.5em] uppercase text-muted-foreground mt-2`}>
        by Élanor
      </span>
    </div>
  );
};

export default VoidLogo;
