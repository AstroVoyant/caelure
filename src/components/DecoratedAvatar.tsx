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
      case 'particle-ring':
        return (
          <div className="absolute -inset-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="absolute w-2 h-2 bg-primary rounded-full animate-orbit"
                style={{
                  top: '50%',
                  left: '50%',
                  transformOrigin: '0 0',
                  animation: `orbit 3s linear infinite`,
                  animationDelay: `${i * 0.375}s`,
                }}
              />
            ))}
          </div>
        );
      case 'cyber-ring':
        return (
          <>
            <div className="absolute -inset-3 rounded-full border-2 border-cyan-400 animate-pulse opacity-60" />
            <div className="absolute -inset-4 rounded-full border border-cyan-300 animate-ping opacity-30" />
            <div className="absolute -inset-2 rounded-full border border-cyan-500 animate-spin-slow opacity-40" style={{ borderStyle: 'dotted' }} />
          </>
        );
      case 'plasma-ring':
        return (
          <div className="absolute -inset-3 rounded-full animate-pulse-glow"
            style={{
              background: 'radial-gradient(circle, transparent 60%, rgba(147, 51, 234, 0.4) 70%, rgba(236, 72, 153, 0.3) 80%, transparent 90%)',
            }}
          />
        );
      case 'hologram-ring':
        return (
          <>
            <div className="absolute -inset-2 rounded-full animate-hologram-ring opacity-60"
              style={{
                background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(147, 51, 234, 0.3), rgba(236, 72, 153, 0.3))',
              }}
            />
            <div className="absolute inset-0 rounded-full animate-scan-line overflow-hidden">
              <div className="w-full h-1 bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent animate-scan" />
            </div>
          </>
        );
      case 'electric-arc':
        return (
          <>
            <span className="absolute -top-3 left-0 text-xl animate-flash">⚡</span>
            <span className="absolute -top-1 -right-3 text-lg animate-flash" style={{ animationDelay: '0.1s' }}>⚡</span>
            <span className="absolute -bottom-2 right-2 text-xl animate-flash" style={{ animationDelay: '0.2s' }}>⚡</span>
            <span className="absolute bottom-0 -left-3 text-lg animate-flash" style={{ animationDelay: '0.3s' }}>⚡</span>
            <div className="absolute -inset-2 rounded-full border-2 border-yellow-400/50 animate-pulse" />
          </>
        );
      case 'hexagon':
        return (
          <div className="absolute -inset-3 avatar-hexagon border-4 border-primary/50 animate-spin-slow" />
        );
      case 'diamond':
        return (
          <div className="absolute -inset-4 avatar-diamond bg-gradient-glow opacity-30 animate-pulse" />
        );
      case 'orbit':
        return (
          <div className="absolute -inset-6">
            <span className="absolute animate-orbit-planet" style={{ animationDuration: '4s' }}>🪐</span>
            <span className="absolute animate-orbit-planet" style={{ animationDuration: '4s', animationDelay: '2s' }}>✨</span>
          </div>
        );
      case 'glitch-border':
        return (
          <div className="absolute -inset-1 rounded-full animate-glitch-border">
            <div className="absolute inset-0 rounded-full border-2 border-red-500/50" style={{ transform: 'translate(-2px, 0)' }} />
            <div className="absolute inset-0 rounded-full border-2 border-cyan-500/50" style={{ transform: 'translate(2px, 0)' }} />
            <div className="absolute inset-0 rounded-full border-2 border-foreground/50" />
          </div>
        );
      case 'neon-border':
        return (
          <>
            <div className="absolute -inset-2 rounded-full bg-pink-500/30 blur-md animate-pulse" />
            <div className="absolute -inset-1 rounded-full border-2 border-pink-400 shadow-neon" />
          </>
        );
      case 'autumn-leaves':
        return (
          <>
            <span className="absolute -top-2 -right-1 text-lg animate-fall-leaf">🍂</span>
            <span className="absolute -top-1 -left-2 text-sm animate-fall-leaf" style={{ animationDelay: '0.5s' }}>🍁</span>
            <span className="absolute top-1/3 -right-4 text-xs animate-fall-leaf" style={{ animationDelay: '1s' }}>🍂</span>
            <span className="absolute top-1/2 -left-3 text-sm animate-fall-leaf" style={{ animationDelay: '1.5s' }}>🍁</span>
          </>
        );
      case 'spring-blossoms':
        return (
          <>
            <span className="absolute -top-2 -right-1 text-lg animate-float-blossom">🌸</span>
            <span className="absolute -bottom-1 -left-2 text-sm animate-float-blossom" style={{ animationDelay: '0.3s' }}>🌷</span>
            <span className="absolute top-1/2 -right-4 text-xs animate-float-blossom" style={{ animationDelay: '0.6s' }}>🌺</span>
            <span className="absolute -top-1 left-0 text-sm animate-float-blossom" style={{ animationDelay: '0.9s' }}>🌼</span>
          </>
        );
      case 'summer-sun':
        return (
          <>
            <div className="absolute -inset-4 rounded-full bg-yellow-400/20 animate-pulse-glow" />
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-2xl animate-spin-slow" style={{ animationDuration: '10s' }}>☀️</span>
          </>
        );
      case 'winter-frost':
        return (
          <>
            <div className="absolute -inset-2 rounded-full border-2 border-cyan-300/50 animate-pulse" />
            <span className="absolute -top-3 -right-2 text-lg animate-twinkle">❄️</span>
            <span className="absolute -bottom-2 -left-1 text-sm animate-twinkle" style={{ animationDelay: '0.4s' }}>❄️</span>
            <span className="absolute top-0 -left-3 text-xs animate-twinkle" style={{ animationDelay: '0.8s' }}>❄️</span>
          </>
        );
      case 'animated-border':
        return (
          <div className="absolute -inset-2 rounded-full animate-border-spin">
            <div className="absolute inset-0 rounded-full border-4 border-transparent"
              style={{
                borderTopColor: 'hsl(var(--primary))',
                borderRightColor: 'hsl(var(--accent))',
                animation: 'spin 2s linear infinite'
              }}
            />
          </div>
        );
      case 'sparkle-trail':
        return (
          <>
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="absolute text-sm animate-sparkle-trail"
                style={{
                  top: `${20 + Math.random() * 60}%`,
                  left: `${-10 + Math.random() * 120}%`,
                  animationDelay: `${i * 0.3}s`,
                }}
              >
                ✦
              </span>
            ))}
          </>
        );
      case 'galaxy-ring':
        return (
          <>
            <div className="absolute -inset-4 rounded-full animate-spin-slow"
              style={{
                background: 'conic-gradient(from 0deg, transparent, rgba(147, 51, 234, 0.3), transparent, rgba(59, 130, 246, 0.3), transparent)',
                animationDuration: '6s',
              }}
            />
            {Array.from({ length: 4 }).map((_, i) => (
              <span
                key={i}
                className="absolute text-xs animate-twinkle"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${i * 0.5}s`,
                }}
              >
                ⭐
              </span>
            ))}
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
