import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import type { FontFamily } from '@/types/database';

interface FontCustomizerProps {
  fontFamily: FontFamily;
  fontColor: string | null;
  bioFontColor: string | null;
  onFontFamilyChange: (font: FontFamily) => void;
  onFontColorChange: (color: string | null) => void;
  onBioFontColorChange: (color: string | null) => void;
}

const fonts: { value: FontFamily; label: string; preview: string; className: string }[] = [
  { value: 'default', label: 'Default', preview: 'Aa', className: 'font-sans' },
  { value: 'serif', label: 'Serif', preview: 'Aa', className: 'font-serif' },
  { value: 'mono', label: 'Mono', preview: 'Aa', className: 'font-mono' },
  { value: 'cursive', label: 'Cursive', preview: 'Aa', className: 'font-cursive' },
  { value: 'display', label: 'Display', preview: 'Aa', className: 'font-display' },
  { value: 'retro', label: 'Retro', preview: 'Aa', className: 'font-retro' },
  { value: 'elegant', label: 'Elegant', preview: 'Aa', className: 'font-elegant' },
  { value: 'bold', label: 'Bold', preview: 'Aa', className: 'font-bold-display' },
  { value: 'minimal', label: 'Minimal', preview: 'Aa', className: 'font-minimal' },
];

const presetColors = [
  '#ffffff', '#f8f8f8', '#e0e0e0', '#ff6b6b', '#feca57', 
  '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd', '#00d2d3',
  '#ff6348', '#2ed573', '#ffa502', '#ff4757', '#7bed9f',
];

const FontCustomizer = ({
  fontFamily,
  fontColor,
  bioFontColor,
  onFontFamilyChange,
  onFontColorChange,
  onBioFontColorChange,
}: FontCustomizerProps) => {
  return (
    <div className="glass-card p-6 space-y-6">
      <h3 className="text-lg font-display font-semibold text-foreground">Typography</h3>

      {/* Font Family */}
      <div className="space-y-3">
        <Label>Font Style</Label>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {fonts.map((font) => (
            <button
              key={font.value}
              onClick={() => onFontFamilyChange(font.value)}
              className={`p-3 rounded-lg border text-center transition-all ${
                fontFamily === font.value
                  ? 'border-primary bg-primary/20'
                  : 'border-border bg-secondary/50 hover:border-primary/50'
              }`}
            >
              <div className={`text-2xl mb-1 ${font.className}`}>{font.preview}</div>
              <div className="text-xs text-muted-foreground">{font.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Name Color */}
      <div className="space-y-3">
        <Label>Name Color</Label>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onFontColorChange(null)}
            className={`h-8 w-8 rounded-full border-2 transition-all flex items-center justify-center ${
              !fontColor ? 'border-primary ring-2 ring-primary/30' : 'border-border'
            }`}
            title="Default"
          >
            <span className="text-xs">A</span>
          </button>
          {presetColors.map((color) => (
            <button
              key={color}
              onClick={() => onFontColorChange(color)}
              className={`h-8 w-8 rounded-full border-2 transition-all ${
                fontColor === color ? 'border-primary ring-2 ring-primary/30' : 'border-transparent'
              }`}
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
          <div className="flex items-center gap-2">
            <Input
              type="color"
              value={fontColor || '#ffffff'}
              onChange={(e) => onFontColorChange(e.target.value)}
              className="h-8 w-12 p-1 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Bio Color */}
      <div className="space-y-3">
        <Label>Bio Color</Label>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onBioFontColorChange(null)}
            className={`h-8 w-8 rounded-full border-2 transition-all flex items-center justify-center ${
              !bioFontColor ? 'border-primary ring-2 ring-primary/30' : 'border-border'
            }`}
            title="Default"
          >
            <span className="text-xs">A</span>
          </button>
          {presetColors.map((color) => (
            <button
              key={color}
              onClick={() => onBioFontColorChange(color)}
              className={`h-8 w-8 rounded-full border-2 transition-all ${
                bioFontColor === color ? 'border-primary ring-2 ring-primary/30' : 'border-transparent'
              }`}
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
          <div className="flex items-center gap-2">
            <Input
              type="color"
              value={bioFontColor || '#888888'}
              onChange={(e) => onBioFontColorChange(e.target.value)}
              className="h-8 w-12 p-1 cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FontCustomizer;
