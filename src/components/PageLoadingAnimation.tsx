import { useState, useEffect } from 'react';
import VoidLogo from './VoidLogo';

interface PageLoadingAnimationProps {
  onComplete: () => void;
  minDuration?: number;
}

const PageLoadingAnimation = ({ onComplete, minDuration = 1500 }: PageLoadingAnimationProps) => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / minDuration) * 100, 100);
      setProgress(newProgress);

      if (newProgress >= 100) {
        clearInterval(interval);
        setFadeOut(true);
        setTimeout(onComplete, 500);
      }
    }, 16);

    return () => clearInterval(interval);
  }, [minDuration, onComplete]);

  return (
    <div 
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center void-pattern transition-all duration-500 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Animated circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-void-glow/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-radial from-primary/5 to-transparent rounded-full animate-spin-slow" />
      </div>

      {/* Logo with animation */}
      <div className="relative mb-8 animate-float">
        <div className="absolute -inset-4 bg-gradient-glow rounded-full opacity-30 blur-xl animate-pulse" />
        <VoidLogo />
      </div>

      {/* Loading text */}
      <div className="flex items-center gap-2 mb-6">
        {['L', 'O', 'A', 'D', 'I', 'N', 'G'].map((letter, i) => (
          <span 
            key={i}
            className="text-lg font-display text-foreground/80 animate-bounce-letter"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {letter}
          </span>
        ))}
      </div>

      {/* Progress bar */}
      <div className="w-48 h-1 bg-secondary/50 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-glow transition-all duration-200 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Particle effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/60 rounded-full animate-float-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default PageLoadingAnimation;
