import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { toast } from '@/hooks/use-toast';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Link } from 'react-router-dom';
import { 
  Palette, 
  MousePointer2, 
  Sparkles, 
  Lock,
  Upload,
  RotateCcw,
  Wand2
} from 'lucide-react';
import { useMediaUpload } from '@/hooks/useMediaUpload';
import type { Profile, UserTier } from '@/types/database';

interface CustomizationPanelProps {
  profile: Profile;
  onUpdateProfile: (updates: Partial<Profile>) => void;
  userTier?: UserTier;
}

// Preset cursors
const cursorPresets = [
  { value: 'default', label: 'Default', preview: '🖱️' },
  { value: 'pointer', label: 'Pointer', preview: '👆' },
  { value: 'crosshair', label: 'Crosshair', preview: '➕' },
  { value: 'grab', label: 'Grab', preview: '✊' },
  { value: 'cell', label: 'Cell', preview: '⊞' },
  { value: 'text', label: 'Text', preview: 'I' },
  { value: 'wait', label: 'Wait', preview: '⏳' },
  { value: 'help', label: 'Help', preview: '❓' },
  { value: 'not-allowed', label: 'Not Allowed', preview: '🚫' },
  { value: 'zoom-in', label: 'Zoom In', preview: '🔍' },
];

// Page effects
const pageEffects = [
  { value: 'none', label: 'None', tier: 'free' as const },
  { value: 'snow', label: 'Snow', tier: 'premium' as const },
  { value: 'stars', label: 'Stars', tier: 'premium' as const },
  { value: 'confetti', label: 'Confetti', tier: 'premium' as const },
  { value: 'rain', label: 'Rain', tier: 'premium' as const },
  { value: 'fireflies', label: 'Fireflies', tier: 'premium_plus' as const },
  { value: 'aurora', label: 'Aurora', tier: 'premium_plus' as const },
  { value: 'bubbles', label: 'Bubbles', tier: 'premium_plus' as const },
  { value: 'matrix', label: 'Matrix', tier: 'premium_plus' as const },
];

// Gradient presets
const gradientPresets = [
  { value: '', label: 'None', gradient: 'none' },
  { value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', label: 'Purple Dream' },
  { value: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', label: 'Pink Sunset' },
  { value: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', label: 'Ocean Blue' },
  { value: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', label: 'Fresh Mint' },
  { value: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', label: 'Warm Glow' },
  { value: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)', label: 'Soft Pastel' },
  { value: 'linear-gradient(135deg, #ff0844 0%, #ffb199 100%)', label: 'Coral Fire' },
  { value: 'linear-gradient(135deg, #0c0c0c 0%, #434343 100%)', label: 'Dark Night' },
];

const tierHierarchy: Record<UserTier, number> = {
  free: 0,
  premium: 1,
  premium_plus: 2,
  owner: 3,
};

const CustomizationPanel = ({ profile, onUpdateProfile, userTier = 'free' }: CustomizationPanelProps) => {
  const { uploadFile, uploading } = useMediaUpload();
  const [customGradient, setCustomGradient] = useState(profile.custom_gradient || '');

  const canAccess = (requiredTier: 'free' | 'premium' | 'premium_plus'): boolean => {
    return tierHierarchy[userTier] >= tierHierarchy[requiredTier];
  };

  const handleCursorChange = (cursor: string) => {
    onUpdateProfile({ custom_cursor: cursor });
    toast({ title: 'Cursor updated!' });
  };

  const handleCursorUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!canAccess('premium')) {
      toast({ title: 'Upgrade to Premium to upload custom cursors', variant: 'destructive' });
      return;
    }
    
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type and size
    if (!file.type.startsWith('image/')) {
      toast({ title: 'Please upload an image file', variant: 'destructive' });
      return;
    }

    if (file.size > 50 * 1024) { // 50KB limit for cursors
      toast({ title: 'Cursor image must be under 50KB', variant: 'destructive' });
      return;
    }

    const url = await uploadFile(file, 'avatars');
    if (url) {
      onUpdateProfile({ custom_cursor: `url(${url}), auto` });
      toast({ title: 'Custom cursor uploaded!' });
    }
  };

  const handleEffectChange = (effect: string) => {
    onUpdateProfile({ page_effect: effect });
    toast({ title: 'Page effect updated!' });
  };

  const handleGradientSelect = (gradient: string) => {
    setCustomGradient(gradient);
    onUpdateProfile({ custom_gradient: gradient || null });
    toast({ title: 'Background gradient updated!' });
  };

  const handleCustomGradientChange = () => {
    if (!canAccess('premium_plus')) {
      toast({ title: 'Upgrade to Premium+ for custom gradients', variant: 'destructive' });
      return;
    }
    onUpdateProfile({ custom_gradient: customGradient || null });
    toast({ title: 'Custom gradient applied!' });
  };

  return (
    <div className="space-y-6">
      {/* Custom Cursors */}
      <div className="glass-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MousePointer2 className="h-5 w-5 text-primary" />
            <Label className="text-lg font-display font-semibold">Custom Cursor</Label>
          </div>
          {userTier === 'free' && (
            <Link to="/upgrade" className="text-xs text-primary hover:underline">
              Unlock custom upload →
            </Link>
          )}
        </div>

        {/* Preset Cursors */}
        <div className="grid grid-cols-5 gap-2">
          {cursorPresets.map((cursor) => (
            <button
              key={cursor.value}
              onClick={() => handleCursorChange(cursor.value)}
              className={`p-3 rounded-lg border transition-all text-center ${
                profile.custom_cursor === cursor.value
                  ? 'border-primary bg-primary/20 ring-2 ring-primary/30'
                  : 'border-border bg-secondary/50 hover:border-primary/50'
              }`}
              title={cursor.label}
            >
              <span className="text-xl">{cursor.preview}</span>
              <p className="text-[10px] text-muted-foreground mt-1">{cursor.label}</p>
            </button>
          ))}
        </div>

        {/* Custom Cursor Upload */}
        <div className="pt-4 border-t border-border/50">
          <Label className="text-sm text-muted-foreground mb-2 block">
            Upload Custom Cursor {!canAccess('premium') && '(Premium)'}
          </Label>
          <Input
            type="file"
            accept="image/png,image/gif,image/svg+xml"
            onChange={handleCursorUpload}
            disabled={uploading || !canAccess('premium')}
            className="bg-secondary"
          />
          <p className="text-xs text-muted-foreground mt-1">
            PNG, GIF, or SVG. Max 50KB, recommended 32x32px
          </p>
        </div>

        {/* Reset */}
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => handleCursorChange('default')}
          className="gap-2"
        >
          <RotateCcw className="h-3 w-3" />
          Reset to Default
        </Button>
      </div>

      {/* Custom Gradients */}
      <div className="glass-card p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Palette className="h-5 w-5 text-primary" />
          <Label className="text-lg font-display font-semibold">Background Gradient</Label>
        </div>

        {/* Preset Gradients */}
        <div className="grid grid-cols-4 gap-3">
          {gradientPresets.map((preset) => (
            <button
              key={preset.label}
              onClick={() => handleGradientSelect(preset.value)}
              className={`h-16 rounded-lg border transition-all overflow-hidden ${
                customGradient === preset.value
                  ? 'border-primary ring-2 ring-primary/30'
                  : 'border-border hover:border-primary/50'
              }`}
              title={preset.label}
            >
              {preset.value ? (
                <div 
                  className="w-full h-full"
                  style={{ background: preset.value }}
                />
              ) : (
                <div className="w-full h-full bg-secondary/50 flex items-center justify-center text-xs text-muted-foreground">
                  None
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Custom Gradient Input */}
        <div className="pt-4 border-t border-border/50 space-y-2">
          <Label className="text-sm text-muted-foreground">
            Custom CSS Gradient {!canAccess('premium_plus') && '(Premium+)'}
          </Label>
          <div className="flex gap-2">
            <Input
              value={customGradient}
              onChange={(e) => setCustomGradient(e.target.value)}
              placeholder="linear-gradient(135deg, #color1, #color2)"
              className="bg-secondary flex-1"
              disabled={!canAccess('premium_plus')}
            />
            <Button 
              onClick={handleCustomGradientChange}
              disabled={!canAccess('premium_plus')}
              size="sm"
            >
              Apply
            </Button>
          </div>
          {customGradient && customGradient.startsWith('linear-gradient') && (
            <div 
              className="h-10 rounded-lg border border-border"
              style={{ background: customGradient }}
            />
          )}
        </div>
      </div>

      {/* Page Effects */}
      <div className="glass-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <Label className="text-lg font-display font-semibold">Page Effects</Label>
          </div>
          {userTier === 'free' && (
            <Link to="/upgrade" className="text-xs text-primary hover:underline">
              Unlock effects →
            </Link>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3">
          {pageEffects.map((effect) => {
            const isLocked = !canAccess(effect.tier);
            const isSelected = profile.page_effect === effect.value;
            
            return (
              <Tooltip key={effect.value}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => !isLocked && handleEffectChange(effect.value)}
                    disabled={isLocked}
                    className={`relative p-4 rounded-lg border transition-all ${
                      isSelected
                        ? 'border-primary bg-primary/20 ring-2 ring-primary/30'
                        : isLocked
                        ? 'border-border/50 bg-secondary/20 cursor-not-allowed opacity-50'
                        : 'border-border bg-secondary/50 hover:border-primary/50'
                    }`}
                  >
                    {isLocked && (
                      <div className="absolute top-1 right-1">
                        <Lock className="h-3 w-3 text-muted-foreground/50" />
                      </div>
                    )}
                    <div className="text-2xl mb-1">
                      {effect.value === 'none' && '✕'}
                      {effect.value === 'snow' && '❄️'}
                      {effect.value === 'stars' && '⭐'}
                      {effect.value === 'confetti' && '🎉'}
                      {effect.value === 'rain' && '🌧️'}
                      {effect.value === 'fireflies' && '✨'}
                      {effect.value === 'aurora' && '🌌'}
                      {effect.value === 'bubbles' && '🫧'}
                      {effect.value === 'matrix' && '💻'}
                    </div>
                    <p className="text-xs text-muted-foreground">{effect.label}</p>
                  </button>
                </TooltipTrigger>
                {isLocked && (
                  <TooltipContent>
                    <p>Upgrade to {effect.tier === 'premium' ? 'Premium' : 'Premium+'} to unlock</p>
                  </TooltipContent>
                )}
              </Tooltip>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CustomizationPanel;
