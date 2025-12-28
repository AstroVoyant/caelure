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
    return null;
  };

  // For typewriter effect, render character by character
  if (decoration === 'typewriter') {
    return (
      <h1 className={`font-display text-3xl font-bold text-foreground glow-text flex items-center justify-center ${className}`} style={style}>
        <span className="inline-block overflow-hidden whitespace-nowrap border-r-2 border-primary animate-typewriter">
          {name}
        </span>
      </h1>
    );
  }

  // For wave effect, render each letter with staggered animation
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

  // For bounce effect, render each letter with staggered animation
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
