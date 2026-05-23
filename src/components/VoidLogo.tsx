import logoImg from '@/assets/voidlinks-logo.png';

interface VoidLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'mark' | 'wordmark';
}

const VoidLogo = ({ size = 'md', variant = 'wordmark' }: VoidLogoProps) => {
  const sizes = {
    sm: { img: 'h-7 w-7', text: 'text-base' },
    md: { img: 'h-9 w-9', text: 'text-xl' },
    lg: { img: 'h-12 w-12', text: 'text-2xl' },
  };
  const s = sizes[size];

  return (
    <div className="flex items-center gap-2.5">
      <img
        src={logoImg}
        alt="VoidLinks"
        className={`${s.img} object-contain dark:invert`}
        style={{ filter: 'var(--logo-filter, none)' }}
      />
      {variant === 'wordmark' && (
        <span
          className={`font-display ${s.text} font-medium tracking-tight text-foreground`}
        >
          VoidLinks
        </span>
      )}
    </div>
  );
};

export default VoidLogo;
