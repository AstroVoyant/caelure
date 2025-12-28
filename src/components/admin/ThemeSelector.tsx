import { LinkTheme } from '@/types/database';
import { Check } from 'lucide-react';

interface ThemeSelectorProps {
  currentTheme: LinkTheme;
  onThemeChange: (theme: LinkTheme) => void;
}

const themes: { id: LinkTheme; name: string; description: string; preview: string }[] = [
  {
    id: 'void',
    name: 'Void',
    description: 'Dark ethereal with purple glow',
    preview: 'bg-gradient-to-br from-purple-900/50 to-cyan-900/30 border-purple-500/30',
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Clean, simple, no distractions',
    preview: 'bg-neutral-900 border-neutral-700',
  },
  {
    id: 'neon',
    name: 'Neon',
    description: 'Vibrant cyberpunk glow',
    preview: 'bg-black border-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.5)]',
  },
  {
    id: 'gradient',
    name: 'Gradient',
    description: 'Colorful flowing gradients',
    preview: 'bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500 border-transparent',
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    description: 'Futuristic neon city vibes',
    preview: 'bg-gradient-to-br from-yellow-400/30 to-cyan-500/30 border-yellow-400/50',
  },
  {
    id: 'pastel',
    name: 'Pastel',
    description: 'Soft, dreamy colors',
    preview: 'bg-gradient-to-br from-pink-200/30 to-blue-200/30 border-pink-300/50',
  },
  {
    id: 'ocean',
    name: 'Ocean',
    description: 'Deep blue sea waves',
    preview: 'bg-gradient-to-br from-blue-900/50 to-teal-600/30 border-blue-400/30',
  },
  {
    id: 'sunset',
    name: 'Sunset',
    description: 'Warm orange and pink hues',
    preview: 'bg-gradient-to-br from-orange-500/40 to-pink-500/30 border-orange-400/50',
  },
  {
    id: 'forest',
    name: 'Forest',
    description: 'Natural earthy greens',
    preview: 'bg-gradient-to-br from-green-800/40 to-emerald-600/30 border-green-500/30',
  },
];

const ThemeSelector = ({ currentTheme, onThemeChange }: ThemeSelectorProps) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {themes.map((theme) => (
        <button
          key={theme.id}
          onClick={() => onThemeChange(theme.id)}
          className={`
            relative p-4 rounded-xl border-2 transition-all duration-300
            ${theme.preview}
            ${currentTheme === theme.id ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' : 'hover:scale-105'}
          `}
        >
          {currentTheme === theme.id && (
            <div className="absolute top-2 right-2 h-5 w-5 bg-primary rounded-full flex items-center justify-center">
              <Check className="h-3 w-3 text-primary-foreground" />
            </div>
          )}
          <div className="h-16 mb-3 rounded-lg bg-foreground/10" />
          <p className="text-sm font-medium text-foreground">{theme.name}</p>
          <p className="text-xs text-muted-foreground">{theme.description}</p>
        </button>
      ))}
    </div>
  );
};

export default ThemeSelector;
