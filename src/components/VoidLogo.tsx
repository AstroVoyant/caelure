import wordmarkAsset from '@/assets/elanor-wordmark.png.asset.json';
import markImg from '@/assets/voidlinks-logo.png';

interface VoidLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'mark' | 'wordmark';
}

const VoidLogo = ({ size = 'md', variant = 'wordmark' }: VoidLogoProps) => {
  const sizes = {
    sm: { mark: 'h-7 w-7', word: 'h-5', sub: 'text-[8px]' },
    md: { mark: 'h-9 w-9', word: 'h-6', sub: 'text-[9px]' },
    lg: { mark: 'h-12 w-12', word: 'h-9', sub: 'text-[10px]' },
  };
  const s = sizes[size];

  if (variant === 'mark') {
    return (
      <img
        src={markImg}
        alt="Élanor Caelure"
        className={`${s.mark} object-contain lux-fade`}
      />
    );
  }

  return (
    <div className="flex flex-col items-start leading-none lux-fade">
      <img
        src={wordmarkAsset.url}
        alt="Élanor Caelure"
        className={`${s.word} w-auto object-contain dark:invert`}
      />
      <span className={`${s.sub} tracking-[0.4em] uppercase text-muted-foreground mt-1.5 pl-px`}>
        by VyoMind
      </span>
    </div>
  );
};

export default VoidLogo;
