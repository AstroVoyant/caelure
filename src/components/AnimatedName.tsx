import type { NameDecoration } from '@/types/database';

interface AnimatedNameProps {
  name: string;
  decoration?: NameDecoration | null;
  className?: string;
}

const AnimatedName = ({ name, decoration = 'none', className = '' }: AnimatedNameProps) => {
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
      case 'crown':
        return '';
      case 'verified':
        return '';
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

  return (
    <h1 className={`font-display text-3xl font-bold text-foreground glow-text flex items-center justify-center ${className}`}>
      {renderPrefix()}
      <span className={`inline-block ${getDecorationClass()}`}>
        {name}
      </span>
      {renderSuffix()}
    </h1>
  );
};

export default AnimatedName;
