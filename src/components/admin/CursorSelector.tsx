import { Label } from '@/components/ui/label';
import { Lock } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Link } from 'react-router-dom';
import type { CursorStyle, UserTier } from '@/types/database';

interface CursorSelectorProps {
  selectedCursor: CursorStyle;
  onCursorChange: (cursor: CursorStyle) => void;
  userTier?: UserTier;
}

interface CursorOption {
  value: CursorStyle;
  label: string;
  icon: string;
  tier: 'free' | 'premium' | 'premium_plus';
}

const cursorOptions: CursorOption[] = [
  { value: 'default', label: 'Default', icon: '🖱️', tier: 'free' },
  { value: 'pointer', label: 'Pointer', icon: '👆', tier: 'premium' },
  { value: 'crosshair', label: 'Crosshair', icon: '➕', tier: 'premium' },
  { value: 'circle', label: 'Circle', icon: '⭕', tier: 'premium' },
  { value: 'dot', label: 'Dot', icon: '•', tier: 'premium' },
  { value: 'sparkle', label: 'Sparkle', icon: '✨', tier: 'premium_plus' },
  { value: 'trail', label: 'Trail', icon: '🌈', tier: 'premium_plus' },
];

const tierHierarchy: Record<UserTier, number> = {
  free: 0,
  premium: 1,
  premium_plus: 2,
  owner: 3,
};

const CursorSelector = ({
  selectedCursor = 'default',
  onCursorChange,
  userTier = 'free',
}: CursorSelectorProps) => {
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
        <h3 className="text-lg font-display font-semibold text-foreground">Custom Cursor</h3>
        {userTier === 'free' && (
          <Link to="/upgrade" className="text-xs text-primary hover:underline">
            Unlock more →
          </Link>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Cursor Style</Label>
          <span className="text-xs text-muted-foreground">
            {cursorOptions.filter(c => canAccess(c.tier)).length} available
          </span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
          {cursorOptions.map((cursor) => {
            const isLocked = !canAccess(cursor.tier);
            const isSelected = selectedCursor === cursor.value;

            return (
              <Tooltip key={cursor.value}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => !isLocked && onCursorChange(cursor.value)}
                    disabled={isLocked}
                    className={`relative p-3 rounded-lg border text-center transition-all ${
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
                    <div className="text-2xl mb-1">{cursor.icon}</div>
                    <div className="text-[10px] text-muted-foreground">{cursor.label}</div>
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  {isLocked ? (
                    <p>Upgrade to {getTierLabel(cursor.tier)} to unlock</p>
                  ) : (
                    <p className="flex items-center gap-1">
                      {cursor.label}
                      <span className={`text-xs ${getTierColor(cursor.tier)}`}>
                        ({getTierLabel(cursor.tier)})
                      </span>
                    </p>
                  )}
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>

        <p className="text-xs text-muted-foreground">
          Custom cursors are visible to visitors on your profile page.
        </p>
      </div>
    </div>
  );
};

export default CursorSelector;
