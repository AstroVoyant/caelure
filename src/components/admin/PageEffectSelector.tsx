import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lock, Snowflake, CloudRain, PartyPopper, Sparkles, Flame, Stars, Droplets } from 'lucide-react';
import type { UserTier } from '@/types/database';
import type { PageEffect } from '@/components/PageEffects';

interface PageEffectSelectorProps {
  selectedEffect: PageEffect;
  onEffectChange: (effect: PageEffect) => void;
  userTier: UserTier;
}

interface EffectOption {
  id: PageEffect;
  name: string;
  icon: React.ReactNode;
  tier: 'free' | 'premium' | 'premium_plus';
  description: string;
}

const effects: EffectOption[] = [
  { id: 'none', name: 'None', icon: null, tier: 'free', description: 'No background effect' },
  { id: 'snow', name: 'Snow', icon: <Snowflake className="h-4 w-4" />, tier: 'premium', description: 'Gentle falling snowflakes' },
  { id: 'rain', name: 'Rain', icon: <CloudRain className="h-4 w-4" />, tier: 'premium', description: 'Calming rain effect' },
  { id: 'confetti', name: 'Confetti', icon: <PartyPopper className="h-4 w-4" />, tier: 'premium', description: 'Colorful celebration' },
  { id: 'particles', name: 'Particles', icon: <Sparkles className="h-4 w-4" />, tier: 'premium', description: 'Floating magical particles' },
  { id: 'fireflies', name: 'Fireflies', icon: <Flame className="h-4 w-4" />, tier: 'premium_plus', description: 'Glowing firefly lights' },
  { id: 'stars', name: 'Stars', icon: <Stars className="h-4 w-4" />, tier: 'premium_plus', description: 'Twinkling starfield' },
  { id: 'bubbles', name: 'Bubbles', icon: <Droplets className="h-4 w-4" />, tier: 'premium_plus', description: 'Rising bubble effect' },
];

const tierLevel = {
  free: 0,
  premium: 1,
  premium_plus: 2,
  owner: 3,
};

const PageEffectSelector = ({ selectedEffect, onEffectChange, userTier }: PageEffectSelectorProps) => {
  const userTierLevel = tierLevel[userTier];

  const canUseEffect = (effectTier: 'free' | 'premium' | 'premium_plus') => {
    return userTierLevel >= tierLevel[effectTier];
  };

  const getTierBadge = (tier: 'free' | 'premium' | 'premium_plus') => {
    if (tier === 'free') return null;
    return (
      <Badge 
        variant="outline" 
        className={tier === 'premium_plus' ? 'border-amber-400 text-amber-400 text-xs' : 'border-pink-400 text-pink-400 text-xs'}
      >
        {tier === 'premium_plus' ? 'Plus' : 'Premium'}
      </Badge>
    );
  };

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          Page Effects
        </CardTitle>
        <CardDescription>
          Add animated background effects to your page
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {effects.map((effect) => {
            const isAvailable = canUseEffect(effect.tier);
            const isSelected = selectedEffect === effect.id;

            return (
              <button
                key={effect.id}
                onClick={() => isAvailable && onEffectChange(effect.id)}
                disabled={!isAvailable}
                className={`relative p-4 rounded-xl border-2 transition-all text-left ${
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : isAvailable
                    ? 'border-border/50 hover:border-primary/50 bg-secondary/30'
                    : 'border-border/30 bg-secondary/10 opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {effect.icon}
                      <span className="font-medium text-sm">{effect.name}</span>
                    </div>
                    {!isAvailable && <Lock className="h-3 w-3 text-muted-foreground" />}
                  </div>
                  <p className="text-xs text-muted-foreground">{effect.description}</p>
                  {getTierBadge(effect.tier)}
                </div>
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default PageEffectSelector;
