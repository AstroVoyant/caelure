import { Label } from '@/components/ui/label';
import type { NameDecoration, AvatarDecoration } from '@/types/database';

interface DecorationSelectorProps {
  nameDecoration?: NameDecoration | null;
  avatarDecoration?: AvatarDecoration | null;
  onNameDecorationChange: (decoration: NameDecoration) => void;
  onAvatarDecorationChange: (decoration: AvatarDecoration) => void;
}

const nameDecorations: { value: NameDecoration; label: string; preview: string }[] = [
  { value: 'none', label: 'None', preview: 'Name' },
  { value: 'sparkle', label: 'Sparkle', preview: 'Name ✨' },
  { value: 'fire', label: 'Fire', preview: 'Name 🔥' },
  { value: 'rainbow', label: 'Rainbow', preview: '🌈 Name' },
  { value: 'glitch', label: 'Glitch', preview: '̷N̷a̷m̷e̷' },
  { value: 'crown', label: 'Crown', preview: '👑 Name' },
  { value: 'verified', label: 'Verified', preview: 'Name ✓' },
  { value: 'wave', label: 'Wave', preview: '〰️ Name' },
  { value: 'typewriter', label: 'Typewriter', preview: 'Na|me' },
  { value: 'neon-flicker', label: 'Neon', preview: '💡 Name' },
  { value: 'bounce', label: 'Bounce', preview: '⬆️ Name' },
  { value: 'shake', label: 'Shake', preview: '📳 Name' },
  { value: 'fade-in', label: 'Fade In', preview: '🌟 Name' },
  { value: 'slide-up', label: 'Slide Up', preview: '⬆ Name' },
  { value: 'rotate-3d', label: '3D Rotate', preview: '🔄 Name' },
  { value: 'gradient-shift', label: 'Gradient', preview: '🎨 Name' },
  { value: 'outline', label: 'Outline', preview: '📝 Name' },
  { value: 'shadow-pop', label: 'Shadow Pop', preview: '🖤 Name' },
  { value: 'letter-space', label: 'Spacing', preview: 'N a m e' },
  { value: 'blur-focus', label: 'Blur Focus', preview: '👁 Name' },
];

const avatarDecorations: { value: AvatarDecoration; label: string; icon: string }[] = [
  { value: 'none', label: 'None', icon: '○' },
  { value: 'glow', label: 'Glow', icon: '✨' },
  { value: 'ring', label: 'Ring', icon: '◎' },
  { value: 'hearts', label: 'Hearts', icon: '💖' },
  { value: 'stars', label: 'Stars', icon: '⭐' },
  { value: 'lightning', label: 'Lightning', icon: '⚡' },
  { value: 'crown', label: 'Crown', icon: '👑' },
  { value: 'fire-ring', label: 'Fire Ring', icon: '🔥' },
  { value: 'rainbow-ring', label: 'Rainbow', icon: '🌈' },
  { value: 'pulse', label: 'Pulse', icon: '💫' },
  { value: 'snowflakes', label: 'Snow', icon: '❄️' },
  { value: 'bubbles', label: 'Bubbles', icon: '🫧' },
  { value: 'music-notes', label: 'Music', icon: '🎵' },
  { value: 'hexagon', label: 'Hexagon', icon: '⬡' },
  { value: 'diamond', label: 'Diamond', icon: '💎' },
  { value: 'orbit', label: 'Orbit', icon: '🪐' },
  { value: 'glitch-border', label: 'Glitch', icon: '📺' },
  { value: 'neon-border', label: 'Neon', icon: '💡' },
];

const DecorationSelector = ({
  nameDecoration,
  avatarDecoration,
  onNameDecorationChange,
  onAvatarDecorationChange,
}: DecorationSelectorProps) => {
  return (
    <div className="glass-card p-6 space-y-6">
      <h3 className="text-lg font-display font-semibold text-foreground">Decorations</h3>

      {/* Name Decorations */}
      <div className="space-y-3">
        <Label>Name Effect</Label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {nameDecorations.map((decoration) => (
            <button
              key={decoration.value}
              onClick={() => onNameDecorationChange(decoration.value)}
              className={`p-3 rounded-lg border text-sm transition-all ${
                nameDecoration === decoration.value
                  ? 'border-primary bg-primary/20 text-foreground'
                  : 'border-border bg-secondary/50 text-muted-foreground hover:border-primary/50'
              }`}
            >
              <div className="text-lg mb-1">{decoration.preview}</div>
              <div className="text-xs opacity-70">{decoration.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Avatar Decorations */}
      <div className="space-y-3">
        <Label>Avatar Effect</Label>
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
          {avatarDecorations.map((decoration) => (
            <button
              key={decoration.value}
              onClick={() => onAvatarDecorationChange(decoration.value)}
              className={`p-3 rounded-lg border text-center transition-all ${
                avatarDecoration === decoration.value
                  ? 'border-primary bg-primary/20'
                  : 'border-border bg-secondary/50 hover:border-primary/50'
              }`}
            >
              <div className="text-xl mb-1">{decoration.icon}</div>
              <div className="text-xs text-muted-foreground">{decoration.label}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DecorationSelector;
