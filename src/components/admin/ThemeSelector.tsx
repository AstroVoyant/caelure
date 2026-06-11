import { LinkTheme, UserTier } from '@/types/database';
import { Check, Lock } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Link } from 'react-router-dom';

interface ThemeSelectorProps {
  currentTheme: LinkTheme;
  onThemeChange: (theme: LinkTheme) => void;
  userTier?: UserTier;
}

interface ThemeOption {
  id: LinkTheme;
  name: string;
  description: string;
  preview: string;
  tier: 'free' | 'premium' | 'premium_plus';
}

const themes: ThemeOption[] = [
  // Free themes
  { id: 'void', name: 'Void', description: 'Dark ethereal with purple glow', preview: 'bg-gradient-to-br from-purple-900/50 to-cyan-900/30 border-purple-500/30', tier: 'free' },
  { id: 'minimalist', name: 'Minimalist', description: 'Clean, simple, no distractions', preview: 'bg-neutral-900 border-neutral-700', tier: 'free' },
  { id: 'neon', name: 'Neon', description: 'Vibrant cyberpunk glow', preview: 'bg-black border-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.5)]', tier: 'free' },
  { id: 'ocean', name: 'Ocean', description: 'Deep blue sea waves', preview: 'bg-gradient-to-br from-blue-900/50 to-teal-600/30 border-blue-400/30', tier: 'free' },
  { id: 'retro', name: 'Retro', description: '80s nostalgic vibes', preview: 'bg-gradient-to-br from-amber-600/40 to-orange-800/30 border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.3)]', tier: 'free' },
  { id: 'sunset', name: 'Sunset', description: 'Warm orange and pink hues', preview: 'bg-gradient-to-br from-orange-500/40 to-pink-500/30 border-orange-400/50', tier: 'free' },
  { id: 'forest', name: 'Forest', description: 'Natural earthy greens', preview: 'bg-gradient-to-br from-green-800/40 to-emerald-600/30 border-green-500/30', tier: 'free' },
  { id: 'marble', name: 'Marble', description: 'Elegant stone texture', preview: 'bg-gradient-to-br from-gray-200/20 via-gray-400/10 to-gray-600/20 border-gray-400/30', tier: 'free' },
  // Premium themes
  { id: 'gradient', name: 'Gradient', description: 'Colorful flowing gradients', preview: 'bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500 border-transparent', tier: 'premium' },
  { id: 'cyberpunk', name: 'Cyberpunk', description: 'Futuristic neon city vibes', preview: 'bg-gradient-to-br from-yellow-400/30 to-cyan-500/30 border-yellow-400/50', tier: 'premium' },
  { id: 'pastel', name: 'Pastel', description: 'Soft, dreamy colors', preview: 'bg-gradient-to-br from-pink-200/30 to-blue-200/30 border-pink-300/50', tier: 'premium' },
  { id: 'vaporwave', name: 'Vaporwave', description: 'Retro-futuristic aesthetics', preview: 'bg-gradient-to-br from-pink-500/40 via-purple-500/30 to-cyan-400/40 border-pink-400/50 shadow-[0_0_25px_rgba(236,72,153,0.4)]', tier: 'premium' },
  { id: 'sakura', name: 'Sakura', description: 'Cherry blossom beauty', preview: 'bg-gradient-to-br from-pink-300/40 via-rose-200/30 to-pink-400/20 border-pink-300/50', tier: 'premium' },
  { id: 'lavender', name: 'Lavender', description: 'Soft purple tranquility', preview: 'bg-gradient-to-br from-violet-300/30 via-purple-200/20 to-indigo-300/30 border-violet-300/40', tier: 'premium' },
  // Premium Plus themes
  { id: 'aurora', name: 'Aurora', description: 'Northern lights magic', preview: 'bg-gradient-to-br from-emerald-500/30 via-cyan-400/40 to-purple-600/30 border-emerald-400/40 shadow-[0_0_30px_rgba(52,211,153,0.3)]', tier: 'premium_plus' },
  { id: 'midnight', name: 'Midnight', description: 'Deep dark luxury', preview: 'bg-gradient-to-br from-slate-900/80 via-indigo-950/60 to-blue-950/40 border-indigo-500/30 shadow-[0_0_25px_rgba(99,102,241,0.3)]', tier: 'premium_plus' },
  { id: 'neon_city', name: 'Neon City', description: 'Cyberpunk cityscape', preview: 'bg-gradient-to-br from-fuchsia-600/40 via-violet-900/30 to-cyan-500/30 border-fuchsia-400/50 shadow-[0_0_30px_rgba(192,38,211,0.4)]', tier: 'premium_plus' },
  { id: 'ember', name: 'Ember', description: 'Burning ember glow', preview: 'bg-gradient-to-br from-red-700/40 via-orange-600/30 to-yellow-500/20 border-red-500/40 shadow-[0_0_25px_rgba(239,68,68,0.3)]', tier: 'premium_plus' },

  // ── Luxury collection ──
  { id: 'obsidian', name: 'Obsidian', description: 'Refined black with platinum', preview: 'bg-[#0b0b0c] border-[#3a3631]/70 shadow-[inset_0_1px_0_rgba(220,210,196,0.06)]', tier: 'premium' },
  { id: 'ivory', name: 'Ivory', description: 'Editorial paper, restrained', preview: 'bg-[#f5f3ee] border-[#0d0d0d]/15 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.18)]', tier: 'premium' },
  { id: 'champagne', name: 'Champagne', description: 'Warm gold, quiet luxury', preview: 'bg-gradient-to-br from-[#161310] to-[#0d0b09] border-[#d4b787]/30 shadow-[0_0_24px_-8px_rgba(212,183,135,0.35)]', tier: 'premium_plus' },
];

const tierHierarchy: Record<UserTier, number> = {
  free: 0,
  premium: 1,
  premium_plus: 2,
  owner: 3,
};

const ThemeSelector = ({ currentTheme, onThemeChange, userTier = 'free' }: ThemeSelectorProps) => {
  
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

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-muted-foreground">Select Theme</h3>
        {userTier === 'free' && (
          <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground/70">
            Reserved for members
          </span>
        )}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {themes.map((theme) => {
          const isLocked = !canAccess(theme.tier);
          const isSelected = currentTheme === theme.id;
          
          return (
            <Tooltip key={theme.id}>
              <TooltipTrigger asChild>
                <button
                  onClick={() => !isLocked && onThemeChange(theme.id)}
                  disabled={isLocked}
                  className={`
                    relative p-4 rounded-xl border-2 transition-all duration-300
                    ${theme.preview}
                    ${isSelected ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' : ''}
                    ${isLocked ? 'opacity-60 cursor-not-allowed' : 'hover:scale-105'}
                  `}
                >
                  {isSelected && (
                    <div className="absolute top-2 right-2 h-5 w-5 bg-primary rounded-full flex items-center justify-center">
                      <Check className="h-3 w-3 text-primary-foreground" />
                    </div>
                  )}
                  {isLocked && (
                    <div className="absolute top-2 right-2 h-5 w-5 bg-muted rounded-full flex items-center justify-center">
                      <Lock className="h-3 w-3 text-muted-foreground" />
                    </div>
                  )}
                  <div className="h-16 mb-3 rounded-lg bg-foreground/10" />
                  <p className="text-sm font-medium text-foreground">{theme.name}</p>
                  <p className="text-xs text-muted-foreground">{theme.description}</p>
                  {theme.tier !== 'free' && (
                    <p className={`text-[10px] mt-1 font-medium tracking-[0.25em] uppercase ${
                      theme.tier === 'premium_plus' ? 'text-[#dcc48c]' : 'text-[#c9a96e]'
                    }`}>
                      {getTierLabel(theme.tier)}
                    </p>
                  )}
                </button>
              </TooltipTrigger>
              {isLocked && (
                <TooltipContent>
                  <p>Reserved for {getTierLabel(theme.tier)} members</p>
                </TooltipContent>
              )}
            </Tooltip>
          );
        })}
      </div>
    </div>
  );
};

export default ThemeSelector;
