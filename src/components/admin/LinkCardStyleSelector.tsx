import { Label } from '@/components/ui/label';
import { Lock } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Link } from 'react-router-dom';
import type { UserTier } from '@/types/database';

export type LinkCardStyle = 'default' | 'rounded' | 'pill' | 'outlined' | 'gradient' | 'glass' | 'neon' | 'minimal' | 'shadow' | 'bordered' | 'brutalist' | 'neumorphic' | 'frosted' | 'retro-box' | 'stacked' | 'underline';

interface LinkCardStyleSelectorProps {
  currentStyle?: string | null;
  onStyleChange: (style: LinkCardStyle) => void;
  userTier?: UserTier;
}

interface StyleOption {
  value: LinkCardStyle;
  label: string;
  preview: React.ReactNode;
  tier: 'free' | 'premium' | 'premium_plus';
}

const styleOptions: StyleOption[] = [
  // Free styles
  { value: 'default', label: 'Default', preview: <div className="w-full h-6 bg-secondary/80 rounded-lg border border-border/30" />, tier: 'free' },
  { value: 'rounded', label: 'Rounded', preview: <div className="w-full h-6 bg-secondary/80 rounded-xl border border-border/30" />, tier: 'free' },
  { value: 'outlined', label: 'Outlined', preview: <div className="w-full h-6 bg-transparent rounded-lg border-2 border-primary/50" />, tier: 'free' },
  { value: 'brutalist', label: 'Brutalist', preview: <div className="w-full h-6 bg-foreground/10 rounded-none border-2 border-foreground/60 shadow-[3px_3px_0_hsl(var(--foreground)/0.3)]" />, tier: 'free' },
  // Premium styles
  { value: 'pill', label: 'Pill', preview: <div className="w-full h-6 bg-secondary/80 rounded-full border border-border/30" />, tier: 'premium' },
  { value: 'gradient', label: 'Gradient', preview: <div className="w-full h-6 bg-gradient-to-r from-primary/30 to-accent/30 rounded-lg" />, tier: 'premium' },
  { value: 'glass', label: 'Glass', preview: <div className="w-full h-6 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20" />, tier: 'premium' },
  { value: 'minimal', label: 'Minimal', preview: <div className="w-full h-6 bg-transparent rounded-none border-b border-foreground/20" />, tier: 'premium' },
  { value: 'neumorphic', label: 'Neumorphic', preview: <div className="w-full h-6 bg-secondary rounded-xl shadow-[inset_2px_2px_4px_hsl(var(--background)),inset_-2px_-2px_4px_hsl(var(--muted))]" />, tier: 'premium' },
  // Premium Plus styles
  { value: 'neon', label: 'Neon', preview: <div className="w-full h-6 bg-secondary/50 rounded-lg border border-primary shadow-[0_0_10px_hsl(var(--primary)/0.5)]" />, tier: 'premium_plus' },
  { value: 'shadow', label: 'Shadow', preview: <div className="w-full h-6 bg-secondary rounded-lg shadow-lg shadow-black/30" />, tier: 'premium_plus' },
  { value: 'bordered', label: 'Thick Border', preview: <div className="w-full h-6 bg-secondary/50 rounded-lg border-4 border-primary/40" />, tier: 'premium_plus' },
  { value: 'frosted', label: 'Frosted', preview: <div className="w-full h-6 bg-white/5 rounded-2xl border border-white/10 shadow-[0_8px_32px_hsl(var(--primary)/0.15)]" />, tier: 'premium_plus' },
  { value: 'retro-box', label: 'Retro Box', preview: <div className="w-full h-6 bg-amber-900/20 rounded-none border-2 border-amber-500/50 shadow-[4px_4px_0_hsl(30,100%,50%,0.3)]" />, tier: 'premium_plus' },
  { value: 'stacked', label: 'Stacked', preview: <div className="w-full h-6 bg-secondary/60 rounded-lg border-l-4 border-l-primary border border-border/30" />, tier: 'premium' },
  { value: 'underline', label: 'Underline', preview: <div className="w-full h-6 bg-transparent rounded-none border-b-2 border-b-primary/60" />, tier: 'free' },
];

const tierHierarchy: Record<UserTier, number> = {
  free: 0,
  premium: 1,
  premium_plus: 2,
  owner: 3,
};

const LinkCardStyleSelector = ({
  currentStyle = 'default',
  onStyleChange,
  userTier = 'free',
}: LinkCardStyleSelectorProps) => {
  
  const canAccess = (requiredTier: 'free' | 'premium' | 'premium_plus'): boolean => {
    return tierHierarchy[userTier] >= tierHierarchy[requiredTier];
  };

  const getTierLabel = (tier: 'free' | 'premium' | 'premium_plus'): string => {
    switch (tier) {
      case 'premium': return 'Premium';
      case 'premium_plus': return 'Premium+';
      default: return 'Free';
    }
  };

  const getTierColor = (tier: 'free' | 'premium' | 'premium_plus'): string => {
    switch (tier) {
      case 'premium': return 'text-pink-400';
      case 'premium_plus': return 'text-amber-400';
      default: return 'text-emerald-400';
    }
  };

  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-lg font-display font-semibold">Link Card Style</Label>
        {userTier === 'free' && (
          <Link to="/upgrade" className="text-xs text-primary hover:underline">
            Unlock more →
          </Link>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {styleOptions.map((style) => {
          const isLocked = !canAccess(style.tier);
          const isSelected = currentStyle === style.value;
          
          return (
            <Tooltip key={style.value}>
              <TooltipTrigger asChild>
                <button
                  onClick={() => !isLocked && onStyleChange(style.value)}
                  disabled={isLocked}
                  className={`relative p-3 rounded-lg border transition-all ${
                    isSelected
                      ? 'border-primary bg-primary/20 ring-2 ring-primary/30'
                      : isLocked
                      ? 'border-border/50 bg-secondary/20 cursor-not-allowed opacity-50'
                      : 'border-border bg-secondary/50 hover:border-primary/50 hover:bg-secondary'
                  }`}
                >
                  {isLocked && (
                    <div className="absolute top-1 right-1">
                      <Lock className="h-3 w-3 text-muted-foreground/50" />
                    </div>
                  )}
                  <div className="mb-2">{style.preview}</div>
                  <div className="text-xs text-muted-foreground">{style.label}</div>
                  <div className={`text-[10px] mt-1 ${getTierColor(style.tier)}`}>
                    {getTierLabel(style.tier)}
                  </div>
                </button>
              </TooltipTrigger>
              {isLocked && (
                <TooltipContent>
                  <p>Upgrade to {getTierLabel(style.tier)} to unlock</p>
                </TooltipContent>
              )}
            </Tooltip>
          );
        })}
      </div>
    </div>
  );
};

export default LinkCardStyleSelector;
