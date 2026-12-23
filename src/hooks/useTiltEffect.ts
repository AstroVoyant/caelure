import { useState, useCallback, useRef, useEffect } from 'react';

interface TiltState {
  x: number;
  y: number;
  isActive: boolean;
}

export const useTiltEffect = (intensity: number = 15) => {
  const [tilt, setTilt] = useState<TiltState>({ x: 0, y: 0, isActive: false });
  const containerRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClick = useCallback((e: MouseEvent) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Calculate direction from center to click
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;

    // Normalize and apply intensity
    const maxDistance = Math.max(rect.width, rect.height) / 2;
    const normalizedX = (deltaX / maxDistance) * intensity;
    const normalizedY = (deltaY / maxDistance) * intensity;

    // Apply tilt in the direction of click
    setTilt({ 
      x: -normalizedY, // Inverted for natural feel
      y: normalizedX, 
      isActive: true 
    });

    // Clear previous timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Reset after animation
    timeoutRef.current = setTimeout(() => {
      setTilt({ x: 0, y: 0, isActive: false });
    }, 300);
  }, [intensity]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('click', handleClick);
    return () => {
      container.removeEventListener('click', handleClick);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [handleClick]);

  const tiltStyle: React.CSSProperties = {
    transform: tilt.isActive 
      ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(0.98)`
      : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
    transition: tilt.isActive 
      ? 'transform 0.15s ease-out' 
      : 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  };

  return { containerRef, tiltStyle };
};
