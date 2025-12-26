const Footer = () => {
  return (
    <footer className="mt-auto py-8 text-center animate-fade-up" style={{ animationDelay: '0.8s' }}>
      <div className="flex flex-col items-center gap-4">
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
