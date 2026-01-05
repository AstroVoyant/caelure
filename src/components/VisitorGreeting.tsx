import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface VisitorGreetingProps {
  message: string;
  displayName: string;
  enabled?: boolean;
}

const VisitorGreeting = ({ message, displayName, enabled = true }: VisitorGreetingProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (!enabled || !message) return;

    // Check if user has seen this greeting recently (session storage)
    const greetingKey = `greeting_seen_${displayName}`;
    const hasSeenGreeting = sessionStorage.getItem(greetingKey);
    
    if (hasSeenGreeting) return;

    // Show greeting after a short delay
    const showTimer = setTimeout(() => {
      setIsVisible(true);
    }, 1500);

    // Auto-hide after 8 seconds
    const hideTimer = setTimeout(() => {
      handleClose();
    }, 9500);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [enabled, message, displayName]);

  const handleClose = () => {
    setIsClosing(true);
    const greetingKey = `greeting_seen_${displayName}`;
    sessionStorage.setItem(greetingKey, 'true');
    
    setTimeout(() => {
      setIsVisible(false);
    }, 500);
  };

  if (!isVisible || !enabled || !message) return null;

  return (
    <div 
      className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 max-w-sm w-full px-4 transition-all duration-500 ${
        isClosing ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
      }`}
    >
      <div className="glass-card p-4 relative overflow-hidden animate-greeting-enter">
        {/* Decorative gradient line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-glow" />
        
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-2 right-2 p-1 rounded-full hover:bg-secondary/50 transition-colors"
        >
          <X className="h-4 w-4 text-muted-foreground" />
        </button>

        {/* Greeting content */}
        <div className="pr-6">
          <p className="text-sm text-muted-foreground mb-1">Welcome! 👋</p>
          <p className="text-foreground font-medium">{message}</p>
          <p className="text-xs text-muted-foreground/60 mt-2">— {displayName}</p>
        </div>

        {/* Animated background elements */}
        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl animate-pulse" />
        <div className="absolute -top-4 -left-4 w-16 h-16 bg-accent/10 rounded-full blur-xl animate-pulse" style={{ animationDelay: '0.5s' }} />
      </div>
    </div>
  );
};

export default VisitorGreeting;
