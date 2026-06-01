import logoImg from '@/assets/voidlinks-logo.png';

interface VoidLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'mark' | 'wordmark';
}

const VoidLogo = ({ size = 'md', variant = 'wordmark' }: VoidLogoProps) => {
  const sizes = {
    sm: { img: 'h-7 w-7', name: 'text-sm', sub: 'text-[8px]' },
    md: { img: 'h-9 w-9', name: 'text-base', sub: 'text-[9px]' },
    lg: { img: 'h-12 w-12', name: 'text-xl', sub: 'text-[10px]' },
  };
  const s = sizes[size];

  return (
    <div className="flex items-center gap-3 lux-hover">
      <img src={logoImg} alt="Élanor Caelure" className={`${s.img} object-contain lux-fade`} />
      {variant === 'wordmark' && (
        <div className="flex flex-col leading-none lux-rise">
          <span className={`font-display ${s.name} font-medium tracking-[0.18em] uppercase text-foreground`}>
            Élanor Caelure
          </span>
          <span className={`${s.sub} tracking-[0.4em] uppercase text-muted-foreground mt-1`}>
            by VyoMind
          </span>
        </div>
      )}
    </div>
  );
};

export default VoidLogo;
