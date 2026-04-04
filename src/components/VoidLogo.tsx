import logoImg from '@/assets/logo.jpg';

interface VoidLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

const VoidLogo = ({ size = 'md' }: VoidLogoProps) => {
  const sizes = {
    sm: { img: 'h-7 w-7', text: 'text-lg' },
    md: { img: 'h-9 w-9', text: 'text-xl' },
    lg: { img: 'h-14 w-14', text: 'text-3xl' },
  };

  const s = sizes[size];

  return (
    <div className="flex items-center gap-2.5 animate-fade-up" style={{ animationDelay: '0.1s' }}>
      <img 
        src={logoImg} 
        alt="VoidLinks" 
        className={`${s.img} rounded-full object-cover ring-2 ring-primary/40`} 
      />
      <span className={`font-display ${s.text} font-bold tracking-tight`}>
        <span className="text-foreground">Void</span>
        <span className="text-primary">Links</span>
      </span>
    </div>
  );
};

export default VoidLogo;
