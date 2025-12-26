import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import VoidLogo from '@/components/VoidLogo';
import { ArrowRight, Sparkles, Palette, BarChart3, Music, Video, Link as LinkIcon } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen flex flex-col void-pattern">
      {/* Header */}
      <header className="relative z-10 px-6 py-4">
        <nav className="max-w-6xl mx-auto flex items-center justify-between">
          <VoidLogo />
          <div className="flex items-center gap-4">
            <Link to="/auth">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                Sign In
              </Button>
            </Link>
            <Link to="/auth">
              <Button className="bg-gradient-glow hover:opacity-90">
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
            music, and powerful analytics. Stand out from the crowd.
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
        </div>

        {/* Features Grid */}
        <div className="max-w-5xl mx-auto mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
          <FeatureCard
            icon={<Palette className="h-6 w-6" />}
            title="Custom Themes"
            description="Choose from Void, Minimalist, Neon, or Gradient themes to match your style."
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
            icon={<LinkIcon className="h-6 w-6" />}
            title="Unlimited Links"
            description="Add all your social profiles, websites, and content in one place."
            delay="0.7s"
          />
          <FeatureCard
            icon={<BarChart3 className="h-6 w-6" />}
            title="Analytics"
            description="Track clicks and engagement to understand your audience."
            delay="0.8s"
          />
          <FeatureCard
            icon={<Sparkles className="h-6 w-6" />}
            title="Easy Setup"
            description="Get your page live in minutes with our intuitive editor."
            delay="0.9s"
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-8 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © 2024 Void Links. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/auth" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Sign In
            </Link>
            <Link to="/auth" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Sign Up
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
}

const FeatureCard = ({ icon, title, description, delay }: FeatureCardProps) => (
  <div 
    className="glass-card p-6 animate-fade-up"
    style={{ animationDelay: delay }}
  >
    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-display font-semibold text-foreground mb-2">{title}</h3>
    <p className="text-muted-foreground text-sm">{description}</p>
  </div>
);

export default Landing;