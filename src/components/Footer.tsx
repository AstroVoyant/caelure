import { Link, useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';

interface FooterProps {
  showLegalLinks?: boolean;
  showDiscord?: boolean;
}

const Footer = ({ showLegalLinks = false, showDiscord }: FooterProps) => {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';
  const isAdminPage = location.pathname === '/admin' || 
                      location.pathname === '/admin-dashboard' || 
                      location.pathname === '/moderator-dashboard' ||
                      location.pathname === '/owner';
  
  // Show legal links on landing page or when explicitly requested
  const displayLegalLinks = showLegalLinks || isLandingPage;
  
  // Show Discord on landing page, admin pages, or when explicitly requested
  const displayDiscord = showDiscord ?? (isLandingPage || isAdminPage);

  return (
    <footer className="mt-auto py-8 text-center animate-fade-up" style={{ animationDelay: '0.8s' }}>
      <div className="flex flex-col items-center gap-4">
        {/* Legal Links - Only on Landing page */}
        {displayLegalLinks && (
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
        )}

        {/* Discord Support Link - Only on Landing and Admin pages */}
        {displayDiscord && (
          <a 
            href="https://discord.gg/B2Cx2n6TYN" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#5865F2]/10 border border-[#5865F2]/30 text-[#5865F2] hover:bg-[#5865F2]/20 transition-all text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Join our Discord</span>
          </a>
        )}

        {/* Powered by badge */}
        <div className="glass-card px-4 py-2 inline-flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-gradient-glow animate-pulse" />
          <span className="text-sm text-muted-foreground">
            Made by{' '}
            <span className="font-display font-semibold text-foreground">
              Glacier Technologies
            </span>
          </span>
        </div>

        {/* Copyright */}
        <p className="text-xs text-muted-foreground/60">
          © {new Date().getFullYear()} Void Links. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
