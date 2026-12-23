import { Label } from '@/components/ui/label';
import { Lock } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Link } from '@/lib/router-compat';
import type { NameDecoration, AvatarDecoration, UserTier } from '@/types/database';

interface DecorationSelectorProps {
  nameDecoration?: NameDecoration | null;
  avatarDecoration?: AvatarDecoration | null;
  onNameDecorationChange: (decoration: NameDecoration) => void;
  onAvatarDecorationChange: (decoration: AvatarDecoration) => void;
  userTier?: UserTier;
}

interface DecorationOption<T> {
  value: T;
  label: string;
  preview?: string;
  icon?: string;
  tier: 'free' | 'premium' | 'premium_plus';
}

const nameDecorations: DecorationOption<NameDecoration>[] = [
  // Free — quiet, editorial
  { value: 'none', label: 'None', preview: 'Name', tier: 'free' },
  { value: 'foil', label: 'Gold Foil', preview: 'Name', tier: 'free' },
  { value: 'fade-in', label: 'Fade', preview: 'Name', tier: 'free' },
  { value: 'slide-up', label: 'Rise', preview: 'Name', tier: 'free' },
  { value: 'letter-space', label: 'Spaced', preview: 'N a m e', tier: 'free' },
  { value: 'underline-wave', label: 'Inkline', preview: 'Name̲', tier: 'free' },
  { value: 'verified', label: 'Verified', preview: 'Name ✓', tier: 'free' },
  // Premium — refined motion
  { value: 'outline', label: 'Hairline', preview: 'Name', tier: 'premium' },
  { value: 'shadow-pop', label: 'Embossed', preview: 'Name', tier: 'premium' },
  { value: 'blur-focus', label: 'Soft Focus', preview: 'Name', tier: 'premium' },
  { value: 'typewriter', label: 'Imprint', preview: 'Name|', tier: 'premium' },
  { value: 'frost', label: 'Frost', preview: 'Name', tier: 'premium' },
  { value: 'gradient-shift', label: 'Tonal', preview: 'Name', tier: 'premium' },
  // Premium Plus — couture
  { value: 'crown', label: 'Couronne', preview: '✦ Name', tier: 'premium_plus' },
  { value: 'sparkle', label: 'Gilded', preview: 'Name ✦', tier: 'premium_plus' },
  { value: 'hologram', label: 'Iridescent', preview: 'Name', tier: 'premium_plus' },
  { value: 'rotate-3d', label: 'Atelier 3D', preview: 'Name', tier: 'premium_plus' },
];

const avatarDecorations: DecorationOption<AvatarDecoration>[] = [
  // Free
  { value: 'none', label: 'None', icon: '○', tier: 'free' },
  { value: 'gilded-ring', label: 'Gilded', icon: '✧', tier: 'free' },
  { value: 'ring', label: 'Bezel', icon: '◎', tier: 'free' },
  { value: 'glow', label: 'Halo', icon: '◌', tier: 'free' },
  { value: 'pulse', label: 'Breath', icon: '◉', tier: 'free' },
  // Premium
  { value: 'hexagon', label: 'Facet', icon: '⬡', tier: 'premium' },
  { value: 'diamond', label: 'Diamond', icon: '◇', tier: 'premium' },
  { value: 'frost-ring', label: 'Frost', icon: '❄', tier: 'premium' },
  { value: 'sakura-petals', label: 'Sakura', icon: '✿', tier: 'premium' },
  // Premium Plus
  { value: 'orbit', label: 'Orbit', icon: '◐', tier: 'premium_plus' },
  { value: 'crown', label: 'Couronne', icon: '✦', tier: 'premium_plus' },
  { value: 'particle-ring', label: 'Dust', icon: '✺', tier: 'premium_plus' },
  { value: 'hologram-ring', label: 'Iridescent', icon: '◈', tier: 'premium_plus' },
];

const tierHierarchy: Record<UserTier, number> = {
  free: 0,
  premium: 1,
  premium_plus: 2,
  owner: 3,
};

const DecorationSelector = ({
  nameDecoration,
  avatarDecoration,
  onNameDecorationChange,
  onAvatarDecorationChange,
  userTier = 'free',
}: DecorationSelectorProps) => {
  
  const canAccess = (requiredTier: 'free' | 'premium' | 'premium_plus'): boolean => {
    return tierHierarchy[userTier] >= tierHierarchy[requiredTier];
  };

  const getTierLabel = (tier: 'free' | 'premium' | 'premium_plus'): string => {
    switch (tier) {
      case 'premium': return 'Atelier';
      case 'premium_plus': return 'Maison';
      default: return 'Open';
    }
  };

  const getTierColor = (tier: 'free' | 'premium' | 'premium_plus'): string => {
    switch (tier) {
      case 'premium': return 'text-[#6A512B]';
      case 'premium_plus': return 'text-[#6A512B]';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-display font-semibold text-foreground">Decorations</h3>
        {userTier === 'free' && (
          <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground/70">
            Reserved for members
          </span>
        )}
      </div>

      {/* Name Decorations */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Name Effect</Label>
          <span className="text-xs text-muted-foreground">
            {nameDecorations.filter(d => canAccess(d.tier)).length} available
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {nameDecorations.map((decoration) => {
            const isLocked = !canAccess(decoration.tier);
            const isSelected = nameDecoration === decoration.value;
            
            return (
              <Tooltip key={decoration.value}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => !isLocked && onNameDecorationChange(decoration.value)}
                    disabled={isLocked}
                    className={`relative p-3 rounded-lg border text-sm transition-all ${
                      isSelected
                        ? 'border-primary bg-primary/20 text-foreground ring-2 ring-primary/30'
                        : isLocked
                        ? 'border-border/50 bg-secondary/20 text-muted-foreground/50 cursor-not-allowed'
                        : 'border-border bg-secondary/50 text-muted-foreground hover:border-primary/50 hover:bg-secondary'
                    }`}
                  >
                    {isLocked && (
                      <div className="absolute top-1 right-1">
                        <Lock className="h-3 w-3 text-muted-foreground/50" />
                      </div>
                    )}
                    <div className="text-lg mb-1">{decoration.preview}</div>
                    <div className="text-xs opacity-70">{decoration.label}</div>
                    {decoration.tier !== 'free' && (
                      <div className={`text-[10px] mt-1 ${getTierColor(decoration.tier)}`}>
                        {getTierLabel(decoration.tier)}
                      </div>
                    )}
                    {decoration.tier === 'free' && (
                      <div className="text-[10px] mt-1 tracking-[0.25em] uppercase text-muted-foreground/70">Open</div>
                    )}
                  </button>
                </TooltipTrigger>
                {isLocked && (
                  <TooltipContent>
                    <p>Reserved for {getTierLabel(decoration.tier)} members</p>
                  </TooltipContent>
                )}
              </Tooltip>
            );
          })}
        </div>
      </div>

      {/* Avatar Decorations */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Avatar Effect</Label>
          <span className="text-xs text-muted-foreground">
            {avatarDecorations.filter(d => canAccess(d.tier)).length} available
          </span>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
          {avatarDecorations.map((decoration) => {
            const isLocked = !canAccess(decoration.tier);
            const isSelected = avatarDecoration === decoration.value;
            
            return (
              <Tooltip key={decoration.value}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => !isLocked && onAvatarDecorationChange(decoration.value)}
                    disabled={isLocked}
                    className={`relative p-3 rounded-lg border text-center transition-all ${
                      isSelected
                        ? 'border-primary bg-primary/20 ring-2 ring-primary/30'
                        : isLocked
                        ? 'border-border/50 bg-secondary/20 cursor-not-allowed'
                        : 'border-border bg-secondary/50 hover:border-primary/50 hover:bg-secondary'
                    }`}
                  >
                    {isLocked && (
                      <div className="absolute top-1 right-1">
                        <Lock className="h-3 w-3 text-muted-foreground/50" />
                      </div>
                    )}
                    <div className={`text-xl mb-1 ${isLocked ? 'opacity-50' : ''}`}>
                      {decoration.icon}
                    </div>
                    <div className={`text-xs ${isLocked ? 'text-muted-foreground/50' : 'text-muted-foreground'}`}>
                      {decoration.label}
                    </div>
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  {isLocked ? (
                    <p>Reserved for {getTierLabel(decoration.tier)} members</p>
                  ) : (
                    <p className="flex items-center gap-1">
                      {decoration.label}
                      <span className={`text-xs ${getTierColor(decoration.tier)}`}>
                        ({decoration.tier === 'free' ? 'Free' : getTierLabel(decoration.tier)})
                      </span>
                    </p>
                  )}
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DecorationSelector;
