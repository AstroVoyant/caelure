import { useEffect, useState, useCallback } from 'react';
import type { CursorStyle } from '@/types/database';

interface CustomCursorProps {
  style: CursorStyle;
  enabled?: boolean;
}

interface Position {
  x: number;
  y: number;
}

interface TrailPoint extends Position {
  id: number;
}

const CustomCursor = ({ style, enabled = true }: CustomCursorProps) => {
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [trail, setTrail] = useState<TrailPoint[]>([]);
  const [isVisible, setIsVisible] = useState(false);
  const [trailId, setTrailId] = useState(0);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setPosition({ x: e.clientX, y: e.clientY });
    setIsVisible(true);

    if (style === 'trail' || style === 'sparkle') {
      setTrailId(prev => prev + 1);
      setTrail(prev => {
        const newTrail = [...prev, { x: e.clientX, y: e.clientY, id: trailId }];
        return newTrail.slice(-12); // Keep last 12 points
      });
    }
  }, [style, trailId]);

  const handleMouseLeave = useCallback(() => {
    setIsVisible(false);
  }, []);

  useEffect(() => {
    if (!enabled || style === 'default') return;

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.body.style.cursor = 'none';

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.body.style.cursor = 'auto';
    };
  }, [enabled, style, handleMouseMove, handleMouseLeave]);

  // Cleanup old trail points
  useEffect(() => {
    if (style !== 'trail' && style !== 'sparkle') return;
    
    const interval = setInterval(() => {
      setTrail(prev => prev.slice(1));
    }, 50);

    return () => clearInterval(interval);
  }, [style]);

  if (!enabled || style === 'default' || !isVisible) return null;

  const getCursorContent = () => {
    switch (style) {
      case 'crosshair':
        return (
          <div className="relative">
            <div className="absolute w-6 h-0.5 bg-primary -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute w-0.5 h-6 bg-primary -translate-x-1/2 -translate-y-1/2" />
          </div>
        );
      case 'pointer':
        return (
          <div className="w-6 h-6 border-2 border-primary rounded-full bg-primary/20 -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-150" />
        );
      case 'circle':
        return (
          <div className="w-8 h-8 border-2 border-primary rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulse" />
        );
      case 'dot':
        return (
          <div className="w-3 h-3 bg-primary rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_hsl(var(--primary))]" />
        );
      case 'sparkle':
        return (
          <>
            <div className="w-2 h-2 bg-primary rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_15px_hsl(var(--primary))]" />
            {trail.map((point, index) => (
              <div
                key={point.id}
                className="absolute w-1.5 h-1.5 bg-primary/60 rounded-full pointer-events-none animate-sparkle-fade"
                style={{
                  left: point.x - position.x,
                  top: point.y - position.y,
                  opacity: (index + 1) / trail.length,
                  transform: `scale(${0.5 + (index / trail.length) * 0.5})`,
                }}
              />
            ))}
          </>
        );
      case 'trail':
        return (
          <>
            <div className="w-3 h-3 bg-gradient-glow rounded-full -translate-x-1/2 -translate-y-1/2" />
            {trail.map((point, index) => (
              <div
                key={point.id}
                className="absolute rounded-full pointer-events-none"
                style={{
                  left: point.x - position.x,
                  top: point.y - position.y,
                  width: 6 * ((index + 1) / trail.length),
                  height: 6 * ((index + 1) / trail.length),
                  background: `linear-gradient(135deg, hsl(var(--primary) / ${(index + 1) / trail.length}), hsl(var(--accent) / ${(index + 1) / trail.length}))`,
                  transform: 'translate(-50%, -50%)',
                }}
              />
            ))}
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className="fixed pointer-events-none z-[9999] mix-blend-difference"
      style={{
        left: position.x,
        top: position.y,
      }}
    >
      {getCursorContent()}
    </div>
  );
};

export default CustomCursor;
