import { useState } from 'react';
import VoidLogo from './VoidLogo';
import { MousePointerClick } from 'lucide-react';

interface GreetingOverlayProps {
  message: string;
  onEnter: () => void;
}

const GreetingOverlay = ({ message, onEnter }: GreetingOverlayProps) => {
  const [isExiting, setIsExiting] = useState(false);

  const handleClick = () => {
    setIsExiting(true);
    setTimeout(onEnter, 600);
  };

  return (
    <div 
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center void-pattern cursor-pointer transition-all duration-600 ${
        isExiting ? 'opacity-0 scale-110' : 'opacity-100 scale-100'
      }`}
      onClick={handleClick}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-void-glow/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-radial from-primary/5 to-transparent rounded-full animate-spin-slow" />
      </div>

      {/* Logo */}
      <div className="relative mb-8 animate-float">
        <div className="absolute -inset-4 bg-primary text-primary-foreground rounded-full opacity-30 blur-xl animate-pulse" />
        <VoidLogo />
      </div>

      {/* Greeting Message */}
      <div className="text-center px-6 max-w-md">
        <p className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4 animate-fade-in glow-text">
          {message}
        </p>
      </div>

      {/* Click to Enter */}
      <div className="mt-12 flex flex-col items-center animate-pulse">
        <MousePointerClick className="h-8 w-8 text-primary mb-2" />
        <p className="text-muted-foreground text-sm">Click anywhere to enter</p>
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

      {/* Ripple effect on hover */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-primary/20 rounded-full animate-ping" style={{ animationDuration: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-primary/10 rounded-full animate-ping" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }} />
      </div>
    </div>
  );
};

export default GreetingOverlay;
