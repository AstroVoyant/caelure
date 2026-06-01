import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="mt-auto py-8 text-center animate-fade-up" style={{ animationDelay: '0.8s' }}>
      <div className="flex flex-col items-center gap-4">
        {/* Legal Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground/80">
          <Link to="/privacy-policy" className="hover:text-foreground transition-colors">
            Privacy Policy
          </Link>
          <span className="text-muted-foreground/40">•</span>
          <Link to="/terms-of-service" className="hover:text-foreground transition-colors">
            Terms of Service
          </Link>
          <span className="text-muted-foreground/40">•</span>
          <Link to="/refund-policy" className="hover:text-foreground transition-colors">
            Refund Policy
          </Link>
        </div>

        {/* Powered by badge */}
        <div className="glass-card px-4 py-2 inline-flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-gradient-glow animate-pulse" />
          <span className="text-sm text-muted-foreground">
            Powered by{' '}
            <span className="font-display font-semibold text-foreground">
              Élanor Caelure
            </span>
          </span>
        </div>

        {/* Copyright */}
        <p className="text-xs text-muted-foreground/60">
          © {new Date().getFullYear()} Élanor Caelure. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
