import { Label } from '@/components/ui/label';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Lock } from 'lucide-react';
import type { ReactNode } from 'react';
import type { UserTier } from '@/types/database';

export type LinkCardStyle =
  | 'default' | 'platform' | 'rounded' | 'pill' | 'outlined'
  | 'engraved' | 'ivory-plate' | 'noir-plate' | 'gilded'
  | 'glass' | 'minimal' | 'shadow' | 'frosted'
  // Retired from the picker — pages that already use them keep rendering
  | 'gradient' | 'neon' | 'bordered' | 'brutalist' | 'neumorphic' | 'retro-box';

interface LinkCardStyleSelectorProps {
  currentStyle: LinkCardStyle;
  onStyleChange: (style: LinkCardStyle) => void;
  userTier?: UserTier;
}

type Tier = 'free' | 'premium' | 'premium_plus';
interface StyleOption { value: LinkCardStyle; label: string; preview: ReactNode; tier: Tier }

const styleOptions: StyleOption[] = [
  // Open to every member
  { value: 'default', label: 'House', preview: <div className="w-full h-6 bg-secondary/80 rounded-lg border border-border/60" />, tier: 'free' },
  { value: 'platform', label: 'Platform Tint', preview: <div className="w-full h-6 rounded-lg bg-gradient-to-r from-[#E4405F]/25 via-[#833AB4]/20 to-[#FCAF45]/15 border border-border/60" />, tier: 'free' },
  { value: 'rounded', label: 'Rounded', preview: <div className="w-full h-6 bg-secondary/80 rounded-xl border border-border/60" />, tier: 'free' },
  { value: 'outlined', label: 'Outlined', preview: <div className="w-full h-6 bg-transparent rounded-lg border-2 border-primary/50" />, tier: 'free' },
  { value: 'engraved', label: 'Engraved', preview: <div className="w-full h-6 bg-transparent" style={{ boxShadow: 'inset 0 0 0 1px hsl(var(--foreground)/.4), inset 0 0 0 4px transparent, inset 0 0 0 5px hsl(var(--foreground)/.15)' }} />, tier: 'free' },
  { value: 'ivory-plate', label: 'Ivory Plate', preview: <div className="w-full h-6 rounded-xs" style={{ background: 'linear-gradient(135deg,#FAF7F0,#EFE8D8)', border: '1px solid #D8CCB0' }} />, tier: 'free' },
  { value: 'noir-plate', label: 'Noir Plate', preview: <div className="w-full h-6 rounded-xs" style={{ background: 'linear-gradient(135deg,#1A1816,#0E0D0C)', border: '1px solid rgba(184,151,90,.55)' }} />, tier: 'free' },
  { value: 'gilded', label: 'Gilded', preview: <div className="w-full h-6 rounded-lg bg-secondary/60" style={{ boxShadow: 'inset 0 0 0 1px #B8975A' }} />, tier: 'free' },
  // Atelier
  { value: 'pill', label: 'Pill', preview: <div className="w-full h-6 bg-secondary/80 rounded-full border border-border/60" />, tier: 'premium' },
  { value: 'glass', label: 'Glass', preview: <div className="w-full h-6 bg-foreground/5 backdrop-blur-sm rounded-lg border border-foreground/20" />, tier: 'premium' },
  { value: 'minimal', label: 'Minimal', preview: <div className="w-full h-6 bg-transparent rounded-none border-b border-foreground/30" />, tier: 'premium' },
  // Maison
  { value: 'shadow', label: 'Soft Shadow', preview: <div className="w-full h-6 bg-secondary rounded-lg shadow-lg shadow-black/25" />, tier: 'premium_plus' },
  { value: 'frosted', label: 'Frosted', preview: <div className="w-full h-6 bg-foreground/5 rounded-2xl border border-foreground/15 shadow-[0_8px_32px_hsl(var(--primary)/0.15)]" />, tier: 'premium_plus' },
];

const tierHierarchy: Record<UserTier, number> = { free: 0, premium: 1, premium_plus: 2, owner: 3 };

const tierLabel = (tier: Tier) => (tier === 'premium' ? 'Atelier' : tier === 'premium_plus' ? 'Maison' : 'Open');

const LinkCardStyleSelector = ({ currentStyle, onStyleChange, userTier = 'free' }: LinkCardStyleSelectorProps) => {
  const canAccess = (required: Tier) => tierHierarchy[userTier] >= tierHierarchy[required];
  const isRetired = !styleOptions.some((o) => o.value === currentStyle);

  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-lg font-display font-semibold">Link Card Style</Label>
        {userTier === 'free' && (
          <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Reserved for members</span>
        )}
      </div>

      {isRetired && (
        <p className="text-xs text-muted-foreground">
          Your links currently use a retired style. Choose one of the House styles below whenever you wish.
        </p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {styleOptions.map((style) => {
          const locked = !canAccess(style.tier);
          const selected = currentStyle === style.value;
          return (
            <Tooltip key={style.value}>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  disabled={locked}
                  aria-pressed={selected}
                  onClick={() => !locked && onStyleChange(style.value)}
                  className={`relative p-3 rounded-lg border text-center transition-all ${
                    selected
                      ? 'border-primary bg-primary/20 ring-2 ring-primary/30'
                      : locked
                      ? 'border-border/50 bg-secondary/20 opacity-60 cursor-not-allowed'
                      : 'border-border bg-secondary/50 hover:border-primary/50'
                  }`}
                >
                  {locked && <Lock className="absolute top-1.5 right-1.5 h-3 w-3 text-muted-foreground" />}
                  <div className="mb-2">{style.preview}</div>
                  <div className="text-xs text-foreground/80">{style.label}</div>
                  <div className={`text-[10px] mt-1 tracking-[0.2em] uppercase ${style.tier === 'free' ? 'text-muted-foreground' : 'text-[#6A512B]'}`}>
                    {tierLabel(style.tier)}
                  </div>
                </button>
              </TooltipTrigger>
              {locked && (
                <TooltipContent>
                  <p>Reserved for {tierLabel(style.tier)} members</p>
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
