import { forwardRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import VoidLogo from '@/components/VoidLogo';
import Seo from '@/components/Seo';
import { useAuth } from '@/contexts/AuthContext';
import { 
  ArrowRight, Sparkles, Palette, BarChart3, Music, Video, Link as LinkIcon,
  Crown, Gem, Shield, Award, Zap, Type, Lock, Eye, Swords
} from 'lucide-react';

const Landing = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      navigate('/home', { replace: true });
    }
  }, [user, loading, navigate]);

  return (
    <div className="min-h-screen flex flex-col void-pattern">
      <Seo
        title="VoidLinks — Link-in-bio Platform for Creators"
        description="Build a stunning link-in-bio page with custom themes, video backgrounds, music, premium badges, products, and analytics. Free to start."
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "VoidLinks",
          url: "https://voidlinks.lovable.app/",
        }}
      />
      {/* Header */}
      <header className="relative z-10 px-4 sm:px-6 py-4">
        <nav className="max-w-6xl mx-auto flex items-center justify-between">
          <VoidLogo />
          <div className="flex items-center gap-1 sm:gap-4">
            <Link to="/battles">
              <Button variant="ghost" size="sm" className="text-accent hover:text-accent/80 gap-1 hidden sm:inline-flex">
                <Swords className="h-4 w-4" />
                Battles
              </Button>
            </Link>
            <Link to="/upgrade">
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 gap-1 hidden sm:inline-flex">
                <Crown className="h-4 w-4" />
                Pricing
              </Button>
            </Link>
            <Link to="/auth">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                Sign In
              </Button>
            </Link>
            <Link to="/auth">
              <Button size="sm" className="bg-gradient-glow hover:opacity-90">
                Get Started
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-up">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm text-primary">Your digital identity, perfected</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-foreground mb-6 glow-text animate-fade-up" style={{ animationDelay: '0.1s' }}>
            One Link to
            <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Rule Them All
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            Create a stunning link-in-bio page with custom themes, video backgrounds, 
            music, premium badges, and powerful analytics. Stand out from the crowd.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/auth">
              <Button size="lg" className="bg-gradient-glow hover:opacity-90 text-lg px-8 py-6 glow-effect">
                Create Your Page
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/demo">
              <Button size="lg" variant="ghost" className="text-lg px-8 py-6 border border-border hover:bg-secondary">
                View Demo
              </Button>
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex items-center justify-center gap-6 mt-8 text-muted-foreground text-sm animate-fade-up" style={{ animationDelay: '0.35s' }}>
            <span className="flex items-center gap-1">
              <Shield className="h-4 w-4" />
              Secure & Private
            </span>
            <span className="flex items-center gap-1">
              <Zap className="h-4 w-4" />
              Instant Setup
            </span>
            <span className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              Real-time Analytics
            </span>
          </div>
        </div>

        {/* Features Grid */}
        <div className="max-w-5xl mx-auto mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
          <FeatureCard
            icon={<Palette className="h-6 w-6" />}
            title="9+ Custom Themes"
            description="Choose from Void, Minimalist, Neon, Cyberpunk, Ocean, Sunset, and more."
            delay="0.4s"
          />
          <FeatureCard
            icon={<Video className="h-6 w-6" />}
            title="Video Backgrounds"
            description="Upload stunning video backgrounds to make your page truly unique."
            delay="0.5s"
          />
          <FeatureCard
            icon={<Music className="h-6 w-6" />}
            title="Background Music"
            description="Add your favorite track to create an immersive experience."
            delay="0.6s"
          />
          <FeatureCard
            icon={<Award className="h-6 w-6" />}
            title="Premium Badges"
            description="Show off your status with exclusive Premium and Premium Plus badges."
            delay="0.7s"
            badge="NEW"
          />
          <FeatureCard
            icon={<Sparkles className="h-6 w-6" />}
            title="20+ Decorations"
            description="Animate your name and avatar with glitch, sparkle, fire, rainbow effects."
            delay="0.8s"
            badge="NEW"
          />
          <FeatureCard
            icon={<Swords className="h-6 w-6" />}
            title="Profile Battles"
            description="Compete with other creators in 24-hour voting battles. Climb the leaderboard!"
            delay="0.85s"
            badge="HOT"
          />
          <FeatureCard
            icon={<Type className="h-6 w-6" />}
            title="Custom Fonts"
            description="Upload your own fonts or choose from popular Google Fonts."
            delay="0.9s"
            badge="NEW"
          />
          <FeatureCard
            icon={<BarChart3 className="h-6 w-6" />}
            title="Advanced Analytics"
            description="Track views, clicks, top links, and daily engagement stats."
            delay="1.0s"
          />
          <FeatureCard
            icon={<LinkIcon className="h-6 w-6" />}
            title="Up to Unlimited Links"
            description="Free tier: 5 links. Premium: 20 links. Premium Plus: Unlimited."
            delay="1.1s"
          />
          <FeatureCard
            icon={<Lock className="h-6 w-6" />}
            title="Hide Branding"
            description="Premium users can hide the 'Create your own' link for a cleaner look."
            delay="1.2s"
          />
        </div>

        {/* Pricing Preview Section */}
        <div className="max-w-4xl mx-auto mt-24 text-center px-4">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 animate-fade-up">
            Choose Your Plan
          </h2>
          <p className="text-muted-foreground mb-8 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Start for free, upgrade when you're ready
          </p>

          <div className="grid md:grid-cols-3 gap-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <PricingCard
              name="Free"
              price="₹0"
              period="forever"
              features={['5 links', 'Basic themes', 'Basic analytics', 'Music & video background']}
              icon={<Sparkles className="h-6 w-6" />}
              color="hsl(var(--muted-foreground))"
            />
            <PricingCard
              name="Premium"
              price="₹1,000"
              period="/month"
              features={['20 links', 'All themes', 'Premium badge', 'Hide branding', 'Advanced analytics']}
              icon={<Gem className="h-6 w-6" />}
              color="#E91E63"
              popular
            />
            <PricingCard
              name="Premium Plus"
              price="₹1,800"
              period="/month"
              features={['Unlimited links', 'Exclusive decorations', 'Premium Plus badge', 'Custom layout', 'Priority support']}
              icon={<Crown className="h-6 w-6" />}
              color="#FFD700"
              comingSoon
            />
          </div>

          <Link to="/upgrade">
            <Button size="lg" variant="outline" className="mt-8">
              View Full Pricing
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-8 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © 2026 VoidLinks. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a href="https://discord.gg/xqvJ7ZhSDz" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Discord
            </a>
            <Link to="/artists" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Artists
            </Link>
            <Link to="/voidsounds?apply=true" className="text-muted-foreground hover:text-foreground text-sm transition-colors flex items-center gap-1">
              <Music className="h-3 w-3" />
              Apply as Artist
            </Link>
            <Link to="/privacy-policy" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Terms of Service
            </Link>
            <Link to="/refund-policy" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: string;
  badge?: string;
}

const FeatureCard = forwardRef<HTMLDivElement, FeatureCardProps>(
  ({ icon, title, description, delay, badge }, ref) => (
    <div 
      ref={ref}
      className="glass-card p-6 animate-fade-up relative"
      style={{ animationDelay: delay }}
    >
      {badge && (
        <span className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/20 text-primary">
          {badge}
        </span>
      )}
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-display font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  )
);
FeatureCard.displayName = 'FeatureCard';

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  features: string[];
  icon: React.ReactNode;
  color: string;
  popular?: boolean;
  comingSoon?: boolean;
}

const PricingCard = forwardRef<HTMLDivElement, PricingCardProps>(
  ({ name, price, period, features, icon, color, popular, comingSoon }, ref) => (
    <div ref={ref} className={`glass-card p-6 relative ${popular ? 'border-2 border-primary' : ''}`}>
      {popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-3 py-1 rounded-full bg-primary text-primary-foreground">
          MOST POPULAR
        </span>
      )}
      {comingSoon && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-3 py-1 rounded-full bg-amber-500 text-black">
          COMING SOON
        </span>
      )}
      <div 
        className="w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-4"
        style={{ backgroundColor: `${color}20`, color }}
      >
        {icon}
      </div>
      <h3 className="text-xl font-bold text-foreground">{name}</h3>
      <div className="mt-2 mb-4">
        <span className="text-3xl font-bold">{price}</span>
        <span className="text-muted-foreground">{period}</span>
      </div>
      <ul className="text-sm text-muted-foreground space-y-2">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-center gap-2">
            <Sparkles className="h-3 w-3 text-primary shrink-0" />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  )
);
PricingCard.displayName = 'PricingCard';

export default Landing;
