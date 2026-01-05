import { Label } from '@/components/ui/label';
import { Lock } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Link } from 'react-router-dom';
import type { LinkCardStyle, UserTier } from '@/types/database';
import { LINK_CARD_STYLE_TIERS } from '@/types/database';

interface LinkCardStyleSelectorProps {
  selectedStyle?: LinkCardStyle;
  onStyleChange: (style: LinkCardStyle) => void;
  userTier?: UserTier;
}

interface StyleOption {
  value: LinkCardStyle;
  label: string;
  preview: string;
  tier: 'free' | 'premium' | 'premium_plus';
}

const styleOptions: StyleOption[] = [
  { value: 'default', label: 'Default', preview: '▢', tier: 'free' },
  { value: 'rounded', label: 'Rounded', preview: '▢', tier: 'free' },
  { value: 'pill', label: 'Pill', preview: '⬭', tier: 'free' },
  { value: 'outlined', label: 'Outlined', preview: '◻', tier: 'premium' },
  { value: 'gradient', label: 'Gradient', preview: '▨', tier: 'premium' },
  { value: 'glass', label: 'Glass', preview: '◫', tier: 'premium' },
  { value: 'neon-glow', label: 'Neon Glow', preview: '◈', tier: 'premium_plus' },
  { value: 'minimal', label: 'Minimal', preview: '─', tier: 'premium_plus' },
];

const tierHierarchy: Record<UserTier, number> = {
  free: 0,
  premium: 1,
  premium_plus: 2,
  owner: 3,
};

const LinkCardStyleSelector = ({
  selectedStyle = 'default',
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

  const getStylePreviewClass = (style: LinkCardStyle): string => {
    switch (style) {
      case 'rounded': return 'rounded-xl';
      case 'pill': return 'rounded-full';
      case 'outlined': return 'border-2 border-primary bg-transparent';
      case 'gradient': return 'bg-gradient-to-r from-primary/30 to-accent/30';
      case 'glass': return 'bg-background/30 backdrop-blur-md border border-border/50';
      case 'neon-glow': return 'border border-primary shadow-[0_0_15px_hsl(var(--primary)/0.5)]';
      case 'minimal': return 'border-b border-border rounded-none';
      default: return 'rounded-lg';
    }
  };

  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-display font-semibold text-foreground">Link Card Style</h3>
        {userTier === 'free' && (
          <Link to="/upgrade" className="text-xs text-primary hover:underline">
            Unlock more →
          </Link>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Card Style</Label>
          <span className="text-xs text-muted-foreground">
            {styleOptions.filter(s => canAccess(s.tier)).length} available
          </span>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {styleOptions.map((style) => {
            const isLocked = !canAccess(style.tier);
            const isSelected = selectedStyle === style.value;
            
            return (
              <Tooltip key={style.value}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => !isLocked && onStyleChange(style.value)}
                    disabled={isLocked}
                    className={`relative p-4 transition-all ${
                      isSelected
                        ? 'ring-2 ring-primary bg-primary/10'
                        : isLocked
                        ? 'opacity-50 cursor-not-allowed'
                        : 'hover:bg-secondary/50'
                    } ${getStylePreviewClass(style.value)}`}
                  >
                    {isLocked && (
                      <div className="absolute top-1 right-1">
                        <Lock className="h-3 w-3 text-muted-foreground/50" />
                      </div>
                    )}
                    <div className="text-center">
                      <div className="text-2xl mb-1">{style.preview}</div>
                      <div className="text-xs text-muted-foreground">{style.label}</div>
                      <div className={`text-[10px] mt-1 ${getTierColor(style.tier)}`}>
                        {getTierLabel(style.tier)}
                      </div>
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

        {/* Preview */}
        <div className="mt-4 p-4 bg-secondary/30 rounded-lg">
          <Label className="text-xs text-muted-foreground mb-2 block">Preview</Label>
          <div className={`p-4 bg-background/50 flex items-center gap-3 transition-all ${getStylePreviewClass(selectedStyle)}`}>
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <span className="text-lg">🔗</span>
            </div>
            <span className="text-foreground font-medium">Sample Link</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LinkCardStyleSelector;
