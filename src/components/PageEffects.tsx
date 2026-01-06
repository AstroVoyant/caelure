import { useEffect, useState, useCallback } from 'react';

export type PageEffect = 'none' | 'snow' | 'rain' | 'confetti' | 'particles' | 'fireflies' | 'stars' | 'bubbles';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  color?: string;
  rotation?: number;
  drift?: number;
}

interface PageEffectsProps {
  effect: PageEffect;
  intensity?: 'low' | 'medium' | 'high';
}

const PageEffects = ({ effect, intensity = 'medium' }: PageEffectsProps) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  const getParticleCount = useCallback(() => {
    const counts = {
      low: 20,
      medium: 40,
      high: 80,
    };
    return counts[intensity];
  }, [intensity]);

  const generateParticles = useCallback(() => {
    const count = getParticleCount();
    const newParticles: Particle[] = [];

    for (let i = 0; i < count; i++) {
      const particle: Particle = {
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 6 + 2,
        speed: Math.random() * 3 + 1,
        opacity: Math.random() * 0.6 + 0.3,
        rotation: Math.random() * 360,
        drift: (Math.random() - 0.5) * 2,
      };

      // Color based on effect
      if (effect === 'confetti') {
        const colors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#9b59b6', '#e74c3c', '#f39c12'];
        particle.color = colors[Math.floor(Math.random() * colors.length)];
      } else if (effect === 'fireflies') {
        particle.color = `hsl(${45 + Math.random() * 30}, 100%, ${60 + Math.random() * 20}%)`;
      } else if (effect === 'stars') {
        particle.color = `hsl(${Math.random() * 60 + 200}, 80%, ${80 + Math.random() * 20}%)`;
      }

      newParticles.push(particle);
    }

    setParticles(newParticles);
  }, [effect, getParticleCount]);

  useEffect(() => {
    if (effect !== 'none') {
      generateParticles();
    }
  }, [effect, generateParticles]);

  if (effect === 'none') return null;

  const getParticleStyle = (particle: Particle) => {
    const baseStyle: React.CSSProperties = {
      left: `${particle.x}%`,
      animationDuration: `${particle.speed + 3}s`,
      animationDelay: `${Math.random() * 5}s`,
      opacity: particle.opacity,
    };

    switch (effect) {
      case 'snow':
        return {
          ...baseStyle,
          width: `${particle.size}px`,
          height: `${particle.size}px`,
          '--drift': `${particle.drift * 50}px`,
        } as React.CSSProperties;

      case 'rain':
        return {
          ...baseStyle,
          width: '2px',
          height: `${particle.size * 4}px`,
          animationDuration: `${particle.speed * 0.3 + 0.3}s`,
        };

      case 'confetti':
        return {
          ...baseStyle,
          width: `${particle.size}px`,
          height: `${particle.size * 1.5}px`,
          backgroundColor: particle.color,
          '--rotation': `${particle.rotation}deg`,
          '--drift': `${particle.drift * 100}px`,
        } as React.CSSProperties;

      case 'particles':
        return {
          ...baseStyle,
          width: `${particle.size}px`,
          height: `${particle.size}px`,
          animationDuration: `${particle.speed * 2 + 5}s`,
        };

      case 'fireflies':
        return {
          ...baseStyle,
          width: `${particle.size}px`,
          height: `${particle.size}px`,
          backgroundColor: particle.color,
          animationDuration: `${particle.speed * 3 + 4}s`,
        };

      case 'stars':
        return {
          ...baseStyle,
          width: `${particle.size}px`,
          height: `${particle.size}px`,
          backgroundColor: particle.color,
          animationDuration: `${particle.speed * 2 + 3}s`,
        };

      case 'bubbles':
        return {
          ...baseStyle,
          width: `${particle.size * 2}px`,
          height: `${particle.size * 2}px`,
          animationDuration: `${particle.speed * 3 + 5}s`,
        };

      default:
        return baseStyle;
    }
  };

  const getParticleClass = () => {
    const classMap: Record<PageEffect, string> = {
      none: '',
      snow: 'page-effect-snow',
      rain: 'page-effect-rain',
      confetti: 'page-effect-confetti',
      particles: 'page-effect-particles',
      fireflies: 'page-effect-fireflies',
      stars: 'page-effect-stars',
      bubbles: 'page-effect-bubbles',
    };
    return classMap[effect];
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[1]">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`absolute ${getParticleClass()}`}
          style={getParticleStyle(particle)}
        />
      ))}
    </div>
  );
};

export default PageEffects;
