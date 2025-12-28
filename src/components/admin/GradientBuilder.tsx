import { useState, useEffect } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Plus, Trash2, RotateCw } from 'lucide-react';

interface GradientBuilderProps {
  currentGradient: string | null;
  onGradientChange: (gradient: string | null) => void;
}

interface ColorStop {
  color: string;
  position: number;
}

const presetGradients = [
  { name: 'Sunset', value: 'linear-gradient(135deg, #ff6b6b, #feca57, #ff9ff3)' },
  { name: 'Ocean', value: 'linear-gradient(135deg, #667eea, #764ba2, #f093fb)' },
  { name: 'Forest', value: 'linear-gradient(135deg, #11998e, #38ef7d)' },
  { name: 'Fire', value: 'linear-gradient(135deg, #f12711, #f5af19)' },
  { name: 'Night', value: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)' },
  { name: 'Aurora', value: 'linear-gradient(135deg, #00c6ff, #0072ff, #7c3aed)' },
  { name: 'Candy', value: 'linear-gradient(135deg, #ff9a9e, #fecfef, #fecfef)' },
  { name: 'Cyber', value: 'linear-gradient(135deg, #f9d423, #ff4e50)' },
  { name: 'Neon', value: 'linear-gradient(135deg, #00f5a0, #00d9f5)' },
  { name: 'Lavender', value: 'linear-gradient(135deg, #a18cd1, #fbc2eb)' },
  { name: 'Peach', value: 'linear-gradient(135deg, #ffecd2, #fcb69f)' },
  { name: 'Midnight', value: 'linear-gradient(135deg, #232526, #414345)' },
];

const GradientBuilder = ({ currentGradient, onGradientChange }: GradientBuilderProps) => {
  const [colorStops, setColorStops] = useState<ColorStop[]>([
    { color: '#667eea', position: 0 },
    { color: '#764ba2', position: 100 },
  ]);
  const [angle, setAngle] = useState(135);
  const [gradientType, setGradientType] = useState<'linear' | 'radial'>('linear');

  useEffect(() => {
    buildGradient();
  }, [colorStops, angle, gradientType]);

  const buildGradient = () => {
    const sortedStops = [...colorStops].sort((a, b) => a.position - b.position);
    const stopsString = sortedStops.map(s => `${s.color} ${s.position}%`).join(', ');
    
    const gradient = gradientType === 'linear'
      ? `linear-gradient(${angle}deg, ${stopsString})`
      : `radial-gradient(circle, ${stopsString})`;
    
    onGradientChange(gradient);
  };

  const addColorStop = () => {
    if (colorStops.length >= 5) return;
    const newPosition = 50;
    setColorStops([...colorStops, { color: '#ffffff', position: newPosition }]);
  };

  const removeColorStop = (index: number) => {
    if (colorStops.length <= 2) return;
    setColorStops(colorStops.filter((_, i) => i !== index));
  };

  const updateColorStop = (index: number, updates: Partial<ColorStop>) => {
    setColorStops(colorStops.map((stop, i) => 
      i === index ? { ...stop, ...updates } : stop
    ));
  };

  const applyPreset = (preset: string) => {
    onGradientChange(preset);
  };

  const resetGradient = () => {
    onGradientChange(null);
  };

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-display font-semibold text-foreground">Custom Gradient</h3>
        <Button variant="ghost" size="sm" onClick={resetGradient}>
          <RotateCw className="h-4 w-4 mr-1" />
          Reset
        </Button>
      </div>

      {/* Gradient Preview */}
      <div 
        className="h-24 rounded-xl border border-border"
        style={{ background: currentGradient || 'transparent' }}
      />

      {/* Preset Gradients */}
      <div className="space-y-2">
        <Label>Preset Gradients</Label>
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
          {presetGradients.map((preset) => (
            <button
              key={preset.name}
              onClick={() => applyPreset(preset.value)}
              className="h-12 rounded-lg border border-border hover:border-primary transition-all hover:scale-105"
              style={{ background: preset.value }}
              title={preset.name}
            />
          ))}
        </div>
      </div>

      {/* Gradient Type */}
      <div className="space-y-2">
        <Label>Gradient Type</Label>
        <div className="flex gap-2">
          <Button
            variant={gradientType === 'linear' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setGradientType('linear')}
          >
            Linear
          </Button>
          <Button
            variant={gradientType === 'radial' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setGradientType('radial')}
          >
            Radial
          </Button>
        </div>
      </div>

      {/* Angle (for linear) */}
      {gradientType === 'linear' && (
        <div className="space-y-2">
          <Label>Angle: {angle}°</Label>
          <Slider
            value={[angle]}
            onValueChange={(value) => setAngle(value[0])}
            min={0}
            max={360}
            step={15}
            className="w-full"
          />
        </div>
      )}

      {/* Color Stops */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Color Stops</Label>
          <Button
            variant="ghost"
            size="sm"
            onClick={addColorStop}
            disabled={colorStops.length >= 5}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
        
        {colorStops.map((stop, index) => (
          <div key={index} className="flex items-center gap-3">
            <Input
              type="color"
              value={stop.color}
              onChange={(e) => updateColorStop(index, { color: e.target.value })}
              className="h-10 w-14 p-1 cursor-pointer"
            />
            <div className="flex-1">
              <Slider
                value={[stop.position]}
                onValueChange={(value) => updateColorStop(index, { position: value[0] })}
                min={0}
                max={100}
                step={1}
              />
            </div>
            <span className="text-xs text-muted-foreground w-10">{stop.position}%</span>
            {colorStops.length > 2 && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeColorStop(index)}
                className="h-8 w-8"
              >
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default GradientBuilder;