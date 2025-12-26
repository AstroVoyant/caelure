const VoidLogo = () => {
  return (
    <div className="flex items-center gap-2 animate-fade-up" style={{ animationDelay: '0.1s' }}>
      {/* Logo mark */}
      <div className="relative h-8 w-8">
        <div className="absolute inset-0 rounded-lg bg-gradient-glow opacity-80" />
        <div className="absolute inset-[2px] rounded-md bg-background flex items-center justify-center">
          <div className="h-3 w-3 rounded-full bg-gradient-glow animate-pulse-glow" />
        </div>
      </div>
      
      {/* Wordmark */}
      <span className="font-display text-xl font-bold tracking-tight">
        <span className="text-foreground">Void</span>
        <span className="text-primary">Links</span>
      </span>
    </div>
  );
};

export default VoidLogo;
