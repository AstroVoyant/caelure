import type { NameDecoration } from '@/types/database';

interface AnimatedNameProps {
  name: string;
  decoration?: NameDecoration | null;
  className?: string;
  style?: React.CSSProperties;
}

const AnimatedName = ({ name, decoration = 'none', className = '', style }: AnimatedNameProps) => {
  const getDecorationClass = () => {
    switch (decoration) {
      case 'sparkle':
        return 'animate-sparkle';
      case 'fire':
        return 'text-gradient-fire';
      case 'rainbow':
        return 'text-gradient-rainbow animate-rainbow';
      case 'glitch':
        return 'animate-glitch';
      case 'wave':
        return 'animate-wave';
      case 'typewriter':
        return 'animate-typewriter';
      case 'neon-flicker':
        return 'animate-neon-flicker text-glow-neon';
      case 'bounce':
        return 'animate-bounce-text';
      case 'shake':
        return 'animate-shake';
      case 'fade-in':
        return 'animate-fade-in-name';
      case 'slide-up':
        return 'animate-slide-up-name';
      case 'rotate-3d':
        return 'animate-rotate-3d';
      case 'gradient-shift':
        return 'animate-gradient-shift';
      case 'outline':
        return 'text-outline';
      case 'shadow-pop':
        return 'animate-shadow-pop';
      case 'letter-space':
        return 'animate-letter-space';
      case 'blur-focus':
        return 'animate-blur-focus';
      case 'cyber':
        return 'animate-cyber text-cyber';
      case 'matrix':
        return 'animate-matrix text-matrix';
      case 'hologram':
        return 'animate-hologram text-hologram';
      case 'electric':
        return 'animate-electric text-electric';
      case 'plasma':
        return 'animate-plasma text-plasma';
      case 'pulse-glow':
        return 'animate-pulse text-primary';
      case 'split-color':
        return 'bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent';
      case 'underline-wave':
        return 'underline decoration-wavy decoration-primary underline-offset-4';
      case 'retro-shadow':
        return 'text-foreground';
      case 'frost':
        return 'text-cyan-200 drop-shadow-[0_0_10px_rgba(147,197,253,0.5)]';
      case 'liquid':
        return 'bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent animate-pulse';
      case 'scribble':
        return 'underline decoration-wavy decoration-foreground/50 underline-offset-4 italic';
      case 'stencil':
        return 'tracking-widest uppercase text-foreground/80 font-bold';
      case 'crown':
      case 'verified':
      default:
        return '';
    }
  };

  const renderPrefix = () => {
    if (decoration === 'crown') {
      return <span className="mr-2 animate-bounce-slow">👑</span>;
    }
    return null;
  };

  const renderSuffix = () => {
    if (decoration === 'verified') {
      return <span className="ml-2 text-primary animate-pulse">✓</span>;
    }
    if (decoration === 'sparkle') {
      return <span className="ml-2">✨</span>;
    }
    if (decoration === 'fire') {
      return <span className="ml-2 animate-flicker">🔥</span>;
    }
    if (decoration === 'electric') {
      return <span className="ml-2 animate-flash">⚡</span>;
    }
    return null;
  };

  // For typewriter effect
  if (decoration === 'typewriter') {
    return (
      <h1 className={`font-display text-3xl font-bold text-foreground glow-text flex items-center justify-center ${className}`} style={style}>
        <span className="inline-block overflow-hidden whitespace-nowrap border-r-2 border-primary animate-typewriter">
          {name}
        </span>
      </h1>
    );
  }

  // For wave effect
  if (decoration === 'wave') {
    return (
      <h1 className={`font-display text-3xl font-bold text-foreground glow-text flex items-center justify-center ${className}`} style={style}>
        {name.split('').map((char, index) => (
          <span
            key={index}
            className="inline-block animate-wave-letter"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </h1>
    );
  }

  // For bounce effect
  if (decoration === 'bounce') {
    return (
      <h1 className={`font-display text-3xl font-bold text-foreground glow-text flex items-center justify-center ${className}`} style={style}>
        {name.split('').map((char, index) => (
          <span
            key={index}
            className="inline-block animate-bounce-letter"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </h1>
    );
  }

  // For letter spacing animation
  if (decoration === 'letter-space') {
    return (
      <h1 className={`font-display text-3xl font-bold text-foreground glow-text flex items-center justify-center ${className}`} style={style}>
        <span className="inline-block animate-letter-space tracking-widest">
          {name}
        </span>
      </h1>
    );
  }

  // For blur focus effect
  if (decoration === 'blur-focus') {
    return (
      <h1 className={`font-display text-3xl font-bold text-foreground glow-text flex items-center justify-center ${className}`} style={style}>
        {name.split('').map((char, index) => (
          <span
            key={index}
            className="inline-block animate-blur-focus"
            style={{ animationDelay: `${index * 0.15}s` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </h1>
    );
  }

  // For matrix effect
  if (decoration === 'matrix') {
    return (
      <h1 className={`font-display text-3xl font-bold glow-text flex items-center justify-center ${className}`} style={style}>
        {name.split('').map((char, index) => (
          <span
            key={index}
            className="inline-block animate-matrix-letter text-matrix"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </h1>
    );
  }

  // For hologram effect
  if (decoration === 'hologram') {
    return (
      <h1 className={`font-display text-3xl font-bold glow-text flex items-center justify-center ${className}`} style={style}>
        <span className="inline-block animate-hologram text-hologram">
          {name}
        </span>
      </h1>
    );
  }

  // For plasma effect
  if (decoration === 'plasma') {
    return (
      <h1 className={`font-display text-3xl font-bold glow-text flex items-center justify-center ${className}`} style={style}>
        <span className="inline-block animate-plasma text-plasma">
          {name}
        </span>
      </h1>
    );
  }

  return (
    <h1 className={`font-display text-3xl font-bold text-foreground glow-text flex items-center justify-center ${className}`} style={style}>
      {renderPrefix()}
      <span className={`inline-block ${getDecorationClass()}`}>
        {name}
      </span>
      {renderSuffix()}
    </h1>
  );
};

export default AnimatedName;
