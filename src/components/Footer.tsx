import { Link } from '@/lib/router-compat';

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

        {/* House signature */}
        <a
          href="https://elanor1.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card px-5 py-2.5 inline-flex items-center gap-2.5 group transition-all hover:border-[#9C7E4E]/40"
        >
          <div className="h-1.5 w-1.5 rounded-full bg-[#dcc48c] shadow-[0_0_10px_rgba(176,146,96,0.6)] animate-pulse" />
          <span className="text-sm text-muted-foreground tracking-wide">
            <span className="font-display font-semibold text-foreground">Élanor Caelure</span>
            <span className="mx-2 text-muted-foreground/40">·</span>
            <span className="tracking-[0.3em] text-[10px] uppercase group-hover:text-[#9C7E4E] transition-colors">by Élanor</span>
          </span>
        </a>

        {/* Copyright */}
        <p className="text-xs text-muted-foreground/60 tracking-wide">
          © {new Date().getFullYear()} Élanor. Caelure is a House of Élanor.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
