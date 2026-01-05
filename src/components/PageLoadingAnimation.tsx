import { useState, useEffect } from 'react';
import VoidLogo from './VoidLogo';

interface PageLoadingAnimationProps {
  onComplete: () => void;
  minDuration?: number;
}

const PageLoadingAnimation = ({ onComplete, minDuration = 1500 }: PageLoadingAnimationProps) => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Slight delay before showing content for smoother entry
    const showTimer = setTimeout(() => setShowContent(true), 100);
    
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      // Eased progress for smoother animation
      const rawProgress = Math.min((elapsed / minDuration) * 100, 100);
      const easedProgress = easeOutExpo(rawProgress / 100) * 100;
      setProgress(easedProgress);

      if (rawProgress >= 100) {
        clearInterval(interval);
        setFadeOut(true);
        setTimeout(onComplete, 600);
      }
    }, 16);

    return () => {
      clearInterval(interval);
      clearTimeout(showTimer);
    };
  }, [minDuration, onComplete]);

  // Easing function for smooth progress
  const easeOutExpo = (x: number): number => {
    return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
  };

  return (
    <div 
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-background transition-all duration-600 ${
        fadeOut ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
      }`}
    >
      {/* Animated background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Rotating gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/15 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/3 right-1/4 w-56 h-56 bg-accent/20 rounded-full blur-2xl animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-gradient-radial from-primary/5 to-transparent rounded-full animate-spin-slow" style={{ animationDuration: '20s' }} />
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Main content container with staggered entry */}
      <div className={`relative transition-all duration-500 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        {/* Logo with enhanced glow */}
        <div className="relative mb-10">
          <div className="absolute -inset-8 bg-gradient-glow rounded-full opacity-40 blur-2xl animate-pulse-glow" />
          <div className="relative animate-float" style={{ animationDuration: '3s' }}>
            <VoidLogo />
          </div>
        </div>

        {/* Loading text with wave animation */}
        <div className="flex items-center justify-center gap-1 mb-8">
          {['V', 'O', 'I', 'D', ' ', 'L', 'I', 'N', 'K', 'S'].map((letter, i) => (
            <span 
              key={i}
              className={`text-xl font-display font-bold ${letter === ' ' ? 'w-2' : ''} animate-wave-letter`}
              style={{ 
                animationDelay: `${i * 0.08}s`,
                color: 'hsl(var(--foreground))',
              }}
            >
              {letter}
            </span>
          ))}
        </div>

        {/* Enhanced progress bar */}
        <div className="relative w-56 h-1.5 bg-secondary/30 rounded-full overflow-hidden">
          <div 
            className="h-full rounded-full transition-all duration-100 ease-out relative overflow-hidden"
            style={{ 
              width: `${progress}%`,
              background: 'linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent)))',
            }}
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 animate-shimmer"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                backgroundSize: '200% 100%',
              }}
            />
          </div>
        </div>

        {/* Progress percentage */}
        <div className="mt-3 text-sm text-muted-foreground font-mono">
          {Math.round(progress)}%
        </div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full animate-float-particle-enhanced"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: i % 2 === 0 ? 'hsl(var(--primary) / 0.6)' : 'hsl(var(--accent) / 0.6)',
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Corner decorations */}
      <div className="absolute top-8 left-8 w-24 h-24 border-l-2 border-t-2 border-primary/20 rounded-tl-3xl animate-pulse" />
      <div className="absolute bottom-8 right-8 w-24 h-24 border-r-2 border-b-2 border-primary/20 rounded-br-3xl animate-pulse" style={{ animationDelay: '0.5s' }} />
    </div>
  );
};

export default PageLoadingAnimation;
