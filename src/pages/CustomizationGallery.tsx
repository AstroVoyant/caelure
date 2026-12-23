import { useState } from 'react';
import { Link } from '@/lib/router-compat';
import Seo from '@/components/Seo';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import VoidLogo from '@/components/VoidLogo';
import AnimatedName from '@/components/AnimatedName';
import DecoratedAvatar from '@/components/DecoratedAvatar';
import PageEffects from '@/components/PageEffects';
import Footer from '@/components/Footer';
import { ArrowLeft, Palette, Type, Sparkles, Crown, Lock } from 'lucide-react';
import type { NameDecoration, AvatarDecoration, LinkTheme, FontFamily } from '@/types/database';

const THEMES: { name: LinkTheme; label: string; tier: string }[] = [
  { name: 'void', label: 'Void', tier: 'free' },
  { name: 'minimalist', label: 'Minimalist', tier: 'free' },
  { name: 'neon', label: 'Neon', tier: 'free' },
  { name: 'gradient', label: 'Gradient', tier: 'free' },
  { name: 'cyberpunk', label: 'Cyberpunk', tier: 'premium' },
  { name: 'pastel', label: 'Pastel', tier: 'premium' },
  { name: 'ocean', label: 'Ocean', tier: 'premium' },
  { name: 'sunset', label: 'Sunset', tier: 'premium' },
  { name: 'forest', label: 'Forest', tier: 'premium' },
  { name: 'retro', label: 'Retro', tier: 'premium' },
  { name: 'vaporwave', label: 'Vaporwave', tier: 'premium_plus' },
  { name: 'aurora', label: 'Aurora', tier: 'premium_plus' },
  { name: 'midnight', label: 'Midnight', tier: 'premium_plus' },
  { name: 'sakura', label: 'Sakura', tier: 'premium_plus' },
  { name: 'neon_city', label: 'Neon City', tier: 'premium_plus' },
  { name: 'marble', label: 'Marble', tier: 'premium_plus' },
  { name: 'lavender', label: 'Lavender', tier: 'premium_plus' },
  { name: 'ember', label: 'Ember', tier: 'premium_plus' },
];

const NAME_DECORATIONS: { name: NameDecoration; label: string; tier: string }[] = [
  { name: 'none', label: 'None', tier: 'free' },
  { name: 'sparkle', label: 'Sparkle', tier: 'free' },
  { name: 'fire', label: 'Fire', tier: 'free' },
  { name: 'rainbow', label: 'Rainbow', tier: 'premium' },
  { name: 'glitch', label: 'Glitch', tier: 'premium' },
  { name: 'crown', label: 'Crown', tier: 'premium' },
  { name: 'wave', label: 'Wave', tier: 'premium' },
  { name: 'typewriter', label: 'Typewriter', tier: 'premium' },
  { name: 'neon-flicker', label: 'Neon Flicker', tier: 'premium' },
  { name: 'bounce', label: 'Bounce', tier: 'premium' },
  { name: 'cyber', label: 'Cyber', tier: 'premium_plus' },
  { name: 'matrix', label: 'Matrix', tier: 'premium_plus' },
  { name: 'hologram', label: 'Hologram', tier: 'premium_plus' },
  { name: 'electric', label: 'Electric', tier: 'premium_plus' },
  { name: 'plasma', label: 'Plasma', tier: 'premium_plus' },
];

const AVATAR_DECORATIONS: { name: AvatarDecoration; label: string; tier: string }[] = [
  { name: 'none', label: 'None', tier: 'free' },
  { name: 'glow', label: 'Glow', tier: 'free' },
  { name: 'ring', label: 'Ring', tier: 'free' },
  { name: 'hearts', label: 'Hearts', tier: 'premium' },
  { name: 'stars', label: 'Stars', tier: 'premium' },
  { name: 'lightning', label: 'Lightning', tier: 'premium' },
  { name: 'crown', label: 'Crown', tier: 'premium' },
  { name: 'fire-ring', label: 'Fire Ring', tier: 'premium' },
  { name: 'rainbow-ring', label: 'Rainbow Ring', tier: 'premium' },
  { name: 'hexagon', label: 'Hexagon', tier: 'premium_plus' },
  { name: 'orbit', label: 'Orbit', tier: 'premium_plus' },
  { name: 'cyber-ring', label: 'Cyber Ring', tier: 'premium_plus' },
  { name: 'plasma-ring', label: 'Plasma Ring', tier: 'premium_plus' },
  { name: 'sakura-petals', label: 'Sakura Petals', tier: 'premium_plus' },
];

const PAGE_EFFECTS = [
  { name: 'none', label: 'None', tier: 'free' },
  { name: 'particles', label: 'Particles', tier: 'premium' },
  { name: 'stars', label: 'Stars', tier: 'premium' },
  { name: 'rain', label: 'Rain', tier: 'premium' },
  { name: 'snow', label: 'Snow', tier: 'premium' },
  { name: 'fireflies', label: 'Fireflies', tier: 'premium_plus' },
  { name: 'matrix', label: 'Matrix', tier: 'premium_plus' },
  { name: 'aurora', label: 'Aurora', tier: 'premium_plus' },
];

const getTierBadge = (tier: string) => {
  if (tier === 'free') return null;
  if (tier === 'premium') return <Badge variant="secondary" className="text-[10px] px-1.5 py-0"><Crown className="h-2.5 w-2.5 mr-0.5" />Premium</Badge>;
  return <Badge className="text-[10px] px-1.5 py-0 bg-gradient-to-r from-primary to-accent text-primary-foreground"><Crown className="h-2.5 w-2.5 mr-0.5" />Plus</Badge>;
};

const CustomizationGallery = () => {
  const [activeTheme, setActiveTheme] = useState<LinkTheme>('void');
  const [activeNameDeco, setActiveNameDeco] = useState<NameDecoration>('sparkle');
  const [activeAvatarDeco, setActiveAvatarDeco] = useState<AvatarDecoration>('glow');
  const [activeEffect, setActiveEffect] = useState('none');

  return (
    <>
      <Seo title="Customization Gallery | Élanor Caelure" description="Explore themes, fonts, gradients, and decorations available on Élanor Caelure." path="/customize" />
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-primary" />
              <h1 className="text-xl font-display font-bold text-foreground">Customization Gallery</h1>
            </div>
          </div>
          <Link to="/auth">
            <Button size="sm" className="bg-gradient-to-r from-primary to-accent">Get Started</Button>
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
            Make Your Page <span className="text-primary">Uniquely Yours</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore all customization options. Click any option to see a live preview.
          </p>
        </div>

        <Tabs defaultValue="themes" className="space-y-8">
          <TabsList className="grid w-full max-w-xl mx-auto grid-cols-4">
            <TabsTrigger value="themes">Themes</TabsTrigger>
            <TabsTrigger value="names">Names</TabsTrigger>
            <TabsTrigger value="avatars">Avatars</TabsTrigger>
            <TabsTrigger value="effects">Effects</TabsTrigger>
          </TabsList>

          {/* Themes Tab */}
          <TabsContent value="themes" className="space-y-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {THEMES.map((theme) => (
                <button
                  key={theme.name}
                  onClick={() => setActiveTheme(theme.name)}
                  className={`relative glass-card p-4 text-center transition-all hover:scale-105 ${
                    activeTheme === theme.name ? 'ring-2 ring-primary shadow-lg' : ''
                  }`}
                >
                  <div className={`h-20 rounded-lg mb-3 theme-${theme.name} bg-card border border-border`} />
                  <p className="text-sm font-medium text-foreground">{theme.label}</p>
                  <div className="mt-1">{getTierBadge(theme.tier)}</div>
                </button>
              ))}
            </div>

            {/* Live Theme Preview */}
            <div className="glass-card p-8 text-center">
              <p className="text-sm text-muted-foreground mb-4">Live Preview: {THEMES.find(t => t.name === activeTheme)?.label}</p>
              <div className={`theme-${activeTheme} rounded-xl p-8 bg-card border border-border max-w-sm mx-auto`}>
                <div className="w-16 h-16 rounded-full bg-primary/30 mx-auto mb-4" />
                <p className="font-bold text-foreground mb-2">Your Name</p>
                <p className="text-sm text-muted-foreground mb-4">Your bio goes here</p>
                <div className="space-y-2">
                  <div className="glass-card p-3 text-sm text-foreground">Instagram</div>
                  <div className="glass-card p-3 text-sm text-foreground">Twitter</div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Name Decorations Tab */}
          <TabsContent value="names" className="space-y-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {NAME_DECORATIONS.map((deco) => (
                <button
                  key={deco.name}
                  onClick={() => setActiveNameDeco(deco.name)}
                  className={`glass-card p-4 text-center transition-all hover:scale-105 ${
                    activeNameDeco === deco.name ? 'ring-2 ring-primary shadow-lg' : ''
                  }`}
                >
                  <div className="h-12 flex items-center justify-center mb-2">
                    <AnimatedName name="Preview" decoration={deco.name} className="text-sm justify-center" />
                  </div>
                  <p className="text-sm font-medium text-foreground">{deco.label}</p>
                  <div className="mt-1">{getTierBadge(deco.tier)}</div>
                </button>
              ))}
            </div>

            {/* Live Name Preview */}
            <div className="glass-card p-8 text-center">
              <p className="text-sm text-muted-foreground mb-6">Live Preview</p>
              <AnimatedName
                name="Your Display Name"
                decoration={activeNameDeco}
                className="text-2xl justify-center"
              />
            </div>
          </TabsContent>

          {/* Avatar Decorations Tab */}
          <TabsContent value="avatars" className="space-y-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {AVATAR_DECORATIONS.map((deco) => (
                <button
                  key={deco.name}
                  onClick={() => setActiveAvatarDeco(deco.name)}
                  className={`glass-card p-4 text-center transition-all hover:scale-105 ${
                    activeAvatarDeco === deco.name ? 'ring-2 ring-primary shadow-lg' : ''
                  }`}
                >
                  <div className="flex justify-center mb-2">
                    <div className="scale-50">
                      <DecoratedAvatar url={null} name="P" decoration={deco.name} />
                    </div>
                  </div>
                  <p className="text-sm font-medium text-foreground">{deco.label}</p>
                  <div className="mt-1">{getTierBadge(deco.tier)}</div>
                </button>
              ))}
            </div>

            {/* Live Avatar Preview */}
            <div className="glass-card p-8 flex flex-col items-center">
              <p className="text-sm text-muted-foreground mb-6">Live Preview</p>
              <DecoratedAvatar url={null} name="You" decoration={activeAvatarDeco} />
              <p className="mt-4 text-sm text-muted-foreground">
                {AVATAR_DECORATIONS.find(d => d.name === activeAvatarDeco)?.label}
              </p>
            </div>
          </TabsContent>

          {/* Page Effects Tab */}
          <TabsContent value="effects" className="space-y-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {PAGE_EFFECTS.map((effect) => (
                <button
                  key={effect.name}
                  onClick={() => setActiveEffect(effect.name)}
                  className={`glass-card p-4 text-center transition-all hover:scale-105 ${
                    activeEffect === effect.name ? 'ring-2 ring-primary shadow-lg' : ''
                  }`}
                >
                  <Sparkles className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium text-foreground">{effect.label}</p>
                  <div className="mt-1">{getTierBadge(effect.tier)}</div>
                </button>
              ))}
            </div>

            {/* Live Effect Preview */}
            <div className="glass-card p-8 text-center relative overflow-hidden min-h-[200px]">
              <p className="text-sm text-muted-foreground mb-4 relative z-10">
                Live Preview: {PAGE_EFFECTS.find(e => e.name === activeEffect)?.label}
              </p>
              <div className="relative z-10">
                <p className="text-foreground font-medium">Effects appear in the background</p>
              </div>
              {activeEffect !== 'none' && (
                <div className="absolute inset-0">
                  <PageEffects effect={activeEffect} />
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA */}
        <div className="mt-16 text-center glass-card p-8">
          <h3 className="text-2xl font-display font-bold text-foreground mb-3">Ready to customize?</h3>
          <p className="text-muted-foreground mb-6">Sign up and start creating your unique page today.</p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/auth">
              <Button size="lg" className="bg-gradient-to-r from-primary to-accent">Create Your Page</Button>
            </Link>
            <Link to="/apply">
              <Button size="lg" variant="outline" className="gap-2">
                <Crown className="h-4 w-4" />
                Apply for Membership
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  </>
  );
};

export default CustomizationGallery;
