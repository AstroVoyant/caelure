import { LinkTheme, UserTier } from '@/types/database';
import { Check, Lock } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface ThemeSelectorProps {
  currentTheme: LinkTheme;
  onThemeChange: (theme: LinkTheme) => void;
  userTier?: UserTier;
}

type Tone = 'light' | 'dark';

interface ThemeOption {
  id: LinkTheme;
  name: string;
  description: string;
  /** Tile background — inline so the preview is always exactly what we intend */
  background: string;
  /** Hairline colour of the tile */
  edge: string;
  /** light = dark text on a pale tile; dark = pale text on a dark tile */
  tone: Tone;
  tier: 'free' | 'premium' | 'premium_plus';
}

/**
 * The House palette — nine considered themes.
 * (Louder novelty themes were retired from the picker; pages that already use one keep rendering.)
 */
const themes: ThemeOption[] = [
  { id: 'void', name: 'Parchment', description: 'Warm paper, quiet bronze', background: 'linear-gradient(135deg,#F2EDE3,#E3D9C4)', edge: '#C9B78F', tone: 'light', tier: 'free' },
  { id: 'ivory', name: 'Ivoire', description: 'Editorial paper, restrained', background: 'linear-gradient(135deg,#FAF8F3,#EDE7DA)', edge: '#D8CFBB', tone: 'light', tier: 'premium' },
  { id: 'marble', name: 'Marble', description: 'Cool stone, soft veining', background: 'linear-gradient(135deg,#ECECEA,#CFCFCB 55%,#E4E4E1)', edge: '#B5B5B0', tone: 'light', tier: 'free' },
  { id: 'champagne', name: 'Champagne', description: 'Warm gold, hushed light', background: 'linear-gradient(135deg,#2A2218,#15110C)', edge: '#B8975A', tone: 'dark', tier: 'premium_plus' },
  { id: 'minimalist', name: 'Minimalist', description: 'Clean, still, nothing extra', background: 'linear-gradient(135deg,#1E1E1E,#121212)', edge: '#4A4A4A', tone: 'dark', tier: 'free' },
  { id: 'obsidian', name: 'Obsidian', description: 'Black glass, platinum edge', background: 'linear-gradient(135deg,#141414,#050505)', edge: '#8E96A0', tone: 'dark', tier: 'premium' },
  { id: 'midnight', name: 'Midnight', description: 'Deep navy, silver thread', background: 'linear-gradient(135deg,#1B2438,#0D1220)', edge: '#6F7C99', tone: 'dark', tier: 'premium_plus' },
  { id: 'forest', name: 'Forêt', description: 'Deep moss, old library', background: 'linear-gradient(135deg,#22362B,#142019)', edge: '#6E8A76', tone: 'dark', tier: 'free' },
  { id: 'ocean', name: 'Océan', description: 'Slate blue, still water', background: 'linear-gradient(135deg,#25354A,#16202F)', edge: '#6F88A6', tone: 'dark', tier: 'free' },
];

/** Names for retired themes, so a member's saved choice is still shown honestly. */
const retiredNames: Partial<Record<string, string>> = {
  neon: 'Neon', retro: 'Retro', sunset: 'Sunset', gradient: 'Gradient', cyberpunk: 'Cyberpunk', pastel: 'Pastel',
  vaporwave: 'Vaporwave', sakura: 'Sakura', lavender: 'Lavender', aurora: 'Aurora', neon_city: 'Neon City', ember: 'Ember',
};

const tierHierarchy: Record<UserTier, number> = { free: 0, premium: 1, premium_plus: 2, owner: 3 };

const ThemeSelector = ({ currentTheme, onThemeChange, userTier = 'free' }: ThemeSelectorProps) => {
  const canAccess = (required: 'free' | 'premium' | 'premium_plus') => tierHierarchy[userTier] >= tierHierarchy[required];

  const getTierLabel = (tier: 'free' | 'premium' | 'premium_plus'): string => {
    switch (tier) {
      case 'premium': return 'Atelier';
      case 'premium_plus': return 'Maison';
      default: return 'Open';
    }
  };

  const isRetired = !themes.some((t) => t.id === currentTheme);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-muted-foreground">Select Theme</h3>
        {userTier === 'free' && (
          <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Reserved for members</span>
        )}
      </div>

      {isRetired && (
        <p className="text-xs text-muted-foreground">
          Your page currently uses the retired <span className="text-foreground">{retiredNames[currentTheme as string] ?? currentTheme}</span> theme.
          Choose one of the House themes below whenever you wish.
        </p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {themes.map((theme) => {
          const isLocked = !canAccess(theme.tier);
          const isSelected = currentTheme === theme.id;
          const dark = theme.tone === 'dark';
          const ink = dark ? '#F3EDE2' : '#241F1A';
          const soft = dark ? 'rgba(243,237,226,0.78)' : 'rgba(36,31,26,0.74)';
          const accent = dark ? '#E2C98F' : '#7A5F33';

          return (
            <Tooltip key={theme.id}>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={() => !isLocked && onThemeChange(theme.id)}
                  disabled={isLocked}
                  aria-pressed={isSelected}
                  style={{ background: theme.background, borderColor: theme.edge }}
                  className={`relative p-4 rounded-xl border text-left transition-all duration-500 ${
                    isSelected ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' : ''
                  } ${isLocked ? 'opacity-60 cursor-not-allowed' : 'hover:-translate-y-0.5 hover:shadow-lg'}`}
                >
                  {isSelected && (
                    <div className="absolute top-2 right-2 h-5 w-5 bg-primary rounded-full flex items-center justify-center">
                      <Check className="h-3 w-3 text-primary-foreground" />
                    </div>
                  )}
                  {isLocked && (
                    <div className="absolute top-2 right-2 h-5 w-5 rounded-full flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.35)' }}>
                      <Lock className="h-3 w-3" style={{ color: ink }} />
                    </div>
                  )}
                  <div className="h-14 mb-3 rounded-lg" style={{ background: dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)', border: `1px solid ${dark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.08)'}` }} />
                  <p className="text-sm font-medium" style={{ color: ink }}>{theme.name}</p>
                  <p className="text-xs" style={{ color: soft }}>{theme.description}</p>
                  {theme.tier !== 'free' && (
                    <p className="text-[10px] mt-1.5 font-medium tracking-[0.25em] uppercase" style={{ color: accent }}>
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
