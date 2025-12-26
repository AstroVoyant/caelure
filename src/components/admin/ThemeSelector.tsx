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
