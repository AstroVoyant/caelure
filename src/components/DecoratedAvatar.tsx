import type { AvatarDecoration } from '@/types/database';

interface DecoratedAvatarProps {
  url?: string | null;
  name: string;
  decoration?: AvatarDecoration | null;
  size?: 'sm' | 'md' | 'lg';
}

const DecoratedAvatar = ({ url, name, decoration = 'none', size = 'lg' }: DecoratedAvatarProps) => {
  const sizeClasses = {
    sm: 'h-16 w-16',
    md: 'h-24 w-24',
    lg: 'h-32 w-32',
  };

  const getDecorationElement = () => {
    switch (decoration) {
      case 'glow':
        return (
          <div className="absolute -inset-2 rounded-full bg-gradient-glow opacity-50 blur-lg animate-pulse-glow" />
        );
      case 'ring':
        return (
          <div className="absolute -inset-2 rounded-full border-4 border-primary animate-spin-slow" 
            style={{ borderStyle: 'dashed' }} />
        );
      case 'hearts':
        return (
          <>
            <span className="absolute -top-2 -right-1 text-lg animate-float-heart">💖</span>
            <span className="absolute -bottom-1 -left-2 text-sm animate-float-heart-delayed">💕</span>
            <span className="absolute top-1/2 -right-4 text-xs animate-float-heart">❤️</span>
          </>
        );
      case 'stars':
        return (
          <>
            <span className="absolute -top-1 -right-2 text-lg animate-twinkle">⭐</span>
            <span className="absolute -bottom-2 left-0 text-sm animate-twinkle-delayed">✨</span>
            <span className="absolute top-0 -left-3 text-xs animate-twinkle">🌟</span>
          </>
        );
      case 'lightning':
        return (
          <>
            <span className="absolute -top-3 right-2 text-xl animate-flash">⚡</span>
            <span className="absolute -bottom-2 -left-1 text-lg animate-flash-delayed">⚡</span>
          </>
        );
      case 'crown':
        return (
          <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-2xl animate-bounce-slow">👑</span>
        );
      case 'fire-ring':
        return (
          <>
            <div className="absolute -inset-3 rounded-full animate-spin-slow">
              <span className="absolute top-0 left-1/2 -translate-x-1/2 text-xl animate-flicker">🔥</span>
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 text-xl animate-flicker" style={{ animationDelay: '0.2s' }}>🔥</span>
              <span className="absolute left-0 top-1/2 -translate-y-1/2 text-xl animate-flicker" style={{ animationDelay: '0.4s' }}>🔥</span>
              <span className="absolute right-0 top-1/2 -translate-y-1/2 text-xl animate-flicker" style={{ animationDelay: '0.6s' }}>🔥</span>
            </div>
          </>
        );
      case 'rainbow-ring':
        return (
          <div className="absolute -inset-3 rounded-full border-4 border-transparent animate-spin-slow"
            style={{ 
              background: 'linear-gradient(45deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #4b0082, #9400d3)',
              WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }} 
          />
        );
      case 'pulse':
        return (
          <div className="absolute -inset-4 rounded-full bg-primary/30 animate-ping" />
        );
      case 'snowflakes':
        return (
          <>
            <span className="absolute -top-2 -right-1 text-lg animate-snowfall">❄️</span>
            <span className="absolute -top-1 -left-2 text-sm animate-snowfall" style={{ animationDelay: '0.3s' }}>❄️</span>
            <span className="absolute top-1/3 -right-4 text-xs animate-snowfall" style={{ animationDelay: '0.6s' }}>❄️</span>
            <span className="absolute top-1/2 -left-3 text-sm animate-snowfall" style={{ animationDelay: '0.9s' }}>❄️</span>
          </>
        );
      case 'bubbles':
        return (
          <>
            <span className="absolute -bottom-2 -right-1 text-lg animate-bubble">🫧</span>
            <span className="absolute -bottom-1 left-0 text-sm animate-bubble" style={{ animationDelay: '0.5s' }}>🫧</span>
            <span className="absolute bottom-1/3 -left-3 text-xs animate-bubble" style={{ animationDelay: '1s' }}>🫧</span>
          </>
        );
      case 'music-notes':
        return (
          <>
            <span className="absolute -top-2 -right-2 text-lg animate-music-float">🎵</span>
            <span className="absolute top-1/2 -left-4 text-sm animate-music-float" style={{ animationDelay: '0.3s' }}>🎶</span>
            <span className="absolute -bottom-1 right-0 text-xs animate-music-float" style={{ animationDelay: '0.6s' }}>🎵</span>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative">
      {getDecorationElement()}
      <div className={`relative ${sizeClasses[size]} rounded-full overflow-hidden gradient-border animate-pulse-glow`}>
        {url ? (
          <img 
            src={url} 
            alt={name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-gradient-void flex items-center justify-center">
            <span className="text-4xl font-display font-bold text-foreground">
              {name.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default DecoratedAvatar;
