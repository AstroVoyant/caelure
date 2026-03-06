import { Label } from '@/components/ui/label';
import { Lock } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Link } from 'react-router-dom';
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
  // Free
  { value: 'none', label: 'None', preview: 'Name', tier: 'free' },
  { value: 'sparkle', label: 'Sparkle', preview: 'Name ✨', tier: 'free' },
  { value: 'fire', label: 'Fire', preview: 'Name 🔥', tier: 'free' },
  { value: 'rainbow', label: 'Rainbow', preview: '🌈 Name', tier: 'free' },
  { value: 'verified', label: 'Verified', preview: 'Name ✓', tier: 'free' },
  { value: 'wave', label: 'Wave', preview: '〰️ Name', tier: 'free' },
  { value: 'fade-in', label: 'Fade In', preview: '🌟 Name', tier: 'free' },
  { value: 'slide-up', label: 'Slide Up', preview: '⬆ Name', tier: 'free' },
  { value: 'pulse-glow', label: 'Pulse Glow', preview: '💫 Name', tier: 'free' },
  { value: 'underline-wave', label: 'Underline', preview: '〰 Name', tier: 'free' },
  // Premium
  { value: 'glitch', label: 'Glitch', preview: '̷N̷a̷m̷e̷', tier: 'premium' },
  { value: 'crown', label: 'Crown', preview: '👑 Name', tier: 'premium' },
  { value: 'typewriter', label: 'Typewriter', preview: 'Na|me', tier: 'premium' },
  { value: 'neon-flicker', label: 'Neon', preview: '💡 Name', tier: 'premium' },
  { value: 'bounce', label: 'Bounce', preview: '⬆️ Name', tier: 'premium' },
  { value: 'shake', label: 'Shake', preview: '📳 Name', tier: 'premium' },
  { value: 'cyber', label: 'Cyber', preview: '🤖 Name', tier: 'premium' },
  { value: 'matrix', label: 'Matrix', preview: '💚 Name', tier: 'premium' },
  { value: 'retro-shadow', label: 'Retro Shadow', preview: '🕹️ Name', tier: 'premium' },
  { value: 'split-color', label: 'Split Color', preview: '🎨 Name', tier: 'premium' },
  // Premium Plus
  { value: 'rotate-3d', label: '3D Rotate', preview: '🔄 Name', tier: 'premium_plus' },
  { value: 'gradient-shift', label: 'Gradient', preview: '🎨 Name', tier: 'premium_plus' },
  { value: 'outline', label: 'Outline', preview: '📝 Name', tier: 'premium_plus' },
  { value: 'shadow-pop', label: 'Shadow Pop', preview: '🖤 Name', tier: 'premium_plus' },
  { value: 'letter-space', label: 'Spacing', preview: 'N a m e', tier: 'premium_plus' },
  { value: 'blur-focus', label: 'Blur Focus', preview: '👁 Name', tier: 'premium_plus' },
  { value: 'hologram', label: 'Hologram', preview: '🔮 Name', tier: 'premium_plus' },
  { value: 'electric', label: 'Electric', preview: '⚡ Name', tier: 'premium_plus' },
  { value: 'plasma', label: 'Plasma', preview: '🟣 Name', tier: 'premium_plus' },
  { value: 'frost', label: 'Frost', preview: '❄️ Name', tier: 'premium_plus' },
  { value: 'liquid', label: 'Liquid', preview: '💧 Name', tier: 'premium_plus' },
  { value: 'scribble', label: 'Scribble', preview: '✏️ Name', tier: 'premium' },
  { value: 'stencil', label: 'Stencil', preview: '🔲 Name', tier: 'premium' },
];

const avatarDecorations: DecorationOption<AvatarDecoration>[] = [
  // Free
  { value: 'none', label: 'None', icon: '○', tier: 'free' },
  { value: 'glow', label: 'Glow', icon: '✨', tier: 'free' },
  { value: 'ring', label: 'Ring', icon: '◎', tier: 'free' },
  { value: 'hearts', label: 'Hearts', icon: '💖', tier: 'free' },
  { value: 'stars', label: 'Stars', icon: '⭐', tier: 'free' },
  { value: 'pulse', label: 'Pulse', icon: '💫', tier: 'free' },
  { value: 'snowflakes', label: 'Snow', icon: '❄️', tier: 'free' },
  { value: 'sakura-petals', label: 'Sakura', icon: '🌸', tier: 'free' },
  { value: 'wave-ring', label: 'Wave', icon: '🌊', tier: 'free' },
  // Premium
  { value: 'lightning', label: 'Lightning', icon: '⚡', tier: 'premium' },
  { value: 'crown', label: 'Crown', icon: '👑', tier: 'premium' },
  { value: 'fire-ring', label: 'Fire Ring', icon: '🔥', tier: 'premium' },
  { value: 'rainbow-ring', label: 'Rainbow', icon: '🌈', tier: 'premium' },
  { value: 'bubbles', label: 'Bubbles', icon: '🫧', tier: 'premium' },
  { value: 'music-notes', label: 'Music', icon: '🎵', tier: 'premium' },
  { value: 'particle-ring', label: 'Particles', icon: '✴️', tier: 'premium' },
  { value: 'pixel-border', label: 'Pixel', icon: '🎮', tier: 'premium' },
  { value: 'ember-ring', label: 'Ember', icon: '🔶', tier: 'premium' },
  // Premium Plus
  { value: 'hexagon', label: 'Hexagon', icon: '⬡', tier: 'premium_plus' },
  { value: 'diamond', label: 'Diamond', icon: '💎', tier: 'premium_plus' },
  { value: 'orbit', label: 'Orbit', icon: '🪐', tier: 'premium_plus' },
  { value: 'glitch-border', label: 'Glitch', icon: '📺', tier: 'premium_plus' },
  { value: 'neon-border', label: 'Neon', icon: '💡', tier: 'premium_plus' },
  { value: 'cyber-ring', label: 'Cyber', icon: '🤖', tier: 'premium_plus' },
  { value: 'plasma-ring', label: 'Plasma', icon: '🟣', tier: 'premium_plus' },
  { value: 'hologram-ring', label: 'Hologram', icon: '🔮', tier: 'premium_plus' },
  { value: 'electric-arc', label: 'Electric', icon: '⚡', tier: 'premium_plus' },
  { value: 'frost-ring', label: 'Frost', icon: '🧊', tier: 'premium_plus' },
  { value: 'smoke-ring', label: 'Smoke', icon: '💨', tier: 'premium' },
  { value: 'ripple', label: 'Ripple', icon: '🔵', tier: 'free' },
  { value: 'vortex', label: 'Vortex', icon: '🌀', tier: 'premium_plus' },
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
      case 'premium': return 'Premium';
      case 'premium_plus': return 'Premium+';
      default: return '';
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
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-display font-semibold text-foreground">Decorations</h3>
        {userTier === 'free' && (
          <Link to="/upgrade" className="text-xs text-primary hover:underline">
            Unlock more →
          </Link>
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
                      <div className="text-[10px] mt-1 text-emerald-400">Free</div>
                    )}
                  </button>
                </TooltipTrigger>
                {isLocked && (
                  <TooltipContent>
                    <p>Upgrade to {getTierLabel(decoration.tier)} to unlock</p>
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
                    <p>Upgrade to {getTierLabel(decoration.tier)} to unlock</p>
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
