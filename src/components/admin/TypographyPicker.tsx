import { useEffect, useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import type { FontFamily } from '@/types/database';

/**
 * Typography for a member's page — a drop-in for <FontCustomizer />, same props.
 * Every House typeface is a real Google Font applied through the existing custom-font
 * fields (font_family = 'custom' + custom_font_url), so it renders on public pages.
 * (This version has no font-file upload; paste a font URL under "Your own".)
 */
interface TypographyPickerProps {
  fontFamily?: FontFamily | string | null;
  fontColor?: string | null;
  bioFontColor?: string | null;
  customFontUrl?: string | null;
  onFontFamilyChange: (font: FontFamily) => void;
  onFontColorChange: (color: string | null) => void;
  onBioFontColorChange: (color: string | null) => void;
  onCustomFontUrlChange?: (url: string | null) => void;
}

const gf = (family: string, spec: string) => `https://fonts.googleapis.com/css2?family=${family}${spec}&display=swap`;

const housePresets: { id: string; label: string; family: string; url: string | null }[] = [
  { id: 'house', label: 'House', family: "'Work Sans', system-ui, sans-serif", url: null },
  { id: 'cormorant', label: 'Cormorant', family: "'Cormorant Garamond', serif", url: gf('Cormorant+Garamond', ':ital,wght@0,400;0,500;0,600;1,400') },
  { id: 'playfair', label: 'Playfair', family: "'Playfair Display', serif", url: gf('Playfair+Display', ':ital,wght@0,400;0,500;1,400') },
  { id: 'bodoni', label: 'Bodoni', family: "'Bodoni Moda', serif", url: gf('Bodoni+Moda', ':ital,wght@0,400;0,500;1,400') },
  { id: 'garamond', label: 'Garamond', family: "'EB Garamond', serif", url: gf('EB+Garamond', ':ital,wght@0,400;0,500;1,400') },
  { id: 'jost', label: 'Jost', family: "'Jost', sans-serif", url: gf('Jost', ':wght@300;400;500') },
  { id: 'marcellus', label: 'Marcellus', family: "'Marcellus', serif", url: gf('Marcellus', '') },
  { id: 'italiana', label: 'Italiana', family: "'Italiana', serif", url: gf('Italiana', '') },
];

const previewFontsHref =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500&family=Playfair+Display&family=Bodoni+Moda&family=EB+Garamond&family=Jost&family=Marcellus&family=Italiana&display=swap';

// A restrained palette: ivory, champagne, golds, stone, ink, and three deep house colours
const palette = [
  '#F6F1E7', '#E7D9BC', '#CDB27A', '#B8975A', '#8C6B3A',
  '#E5E1D9', '#9A958C', '#1D1B19', '#6B2B33', '#2F4A3A', '#1F2A44',
];

const Swatches = ({ value, onChange, fallback }: { value?: string | null | undefined; onChange: (c: string | null) => void; fallback: string }) => (
  <div className="flex flex-wrap items-center gap-2">
    <button
      type="button"
      onClick={() => onChange(null)}
      aria-pressed={!value}
      title="Default"
      className={`h-8 w-8 rounded-full border-2 flex items-center justify-center text-xs text-foreground transition-all ${!value ? 'border-primary ring-2 ring-primary/30' : 'border-border'}`}
    >
      A
    </button>
    {palette.map((color) => (
      <button
        key={color}
        type="button"
        onClick={() => onChange(color)}
        aria-pressed={value === color}
        title={color}
        className={`h-8 w-8 rounded-full border-2 transition-all ${value === color ? 'border-primary ring-2 ring-primary/30' : 'border-foreground/20'}`}
        style={{ backgroundColor: color }}
      />
    ))}
    <Input type="color" value={value || fallback} onChange={(e) => onChange(e.target.value)} className="h-8 w-12 p-1 cursor-pointer" aria-label="Custom colour" />
  </div>
);

const TypographyPicker = ({
  fontFamily, fontColor, bioFontColor, customFontUrl,
  onFontFamilyChange, onFontColorChange, onBioFontColorChange, onCustomFontUrlChange,
}: TypographyPickerProps) => {
  const matchedPreset = fontFamily === 'custom' ? housePresets.find((f) => f.url && f.url === customFontUrl) : undefined;
  const [showCustom, setShowCustom] = useState(fontFamily === 'custom' && !matchedPreset);
  const [customUrl, setCustomUrl] = useState(fontFamily === 'custom' && !matchedPreset ? customFontUrl || '' : '');

  // Load the House typefaces once so every tile previews in its own letterforms
  useEffect(() => {
    if (document.querySelector(`link[href="${previewFontsHref}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = previewFontsHref;
    document.head.appendChild(link);
  }, []);

  const choosePreset = (preset: (typeof housePresets)[number]) => {
    setShowCustom(false);
    if (!preset.url) {
      onCustomFontUrlChange?.(null);
      onFontFamilyChange('default' as FontFamily);
    } else {
      onCustomFontUrlChange?.(preset.url);
      onFontFamilyChange('custom' as FontFamily);
    }
  };

  const applyCustom = () => {
    const url = customUrl.trim();
    if (!url.startsWith('https://')) return;
    onCustomFontUrlChange?.(url);
    onFontFamilyChange('custom' as FontFamily);
  };

  return (
    <div className="glass-card p-6 space-y-6">
      <h3 className="text-lg font-display font-semibold text-foreground">Typography</h3>

      <div className="space-y-3">
        <Label>Typeface</Label>
        <div className="grid grid-cols-3 gap-2">
          {housePresets.map((font) => {
            const selected = !showCustom && (font.url ? matchedPreset?.id === font.id : fontFamily !== 'custom');
            return (
              <button
                key={font.id}
                type="button"
                aria-pressed={selected}
                onClick={() => choosePreset(font)}
                className={`p-3 rounded-lg border text-center transition-all ${
                  selected ? 'border-primary bg-primary/20 ring-2 ring-primary/30' : 'border-border bg-secondary/50 hover:border-primary/50'
                }`}
              >
                <div className="text-2xl mb-1 text-foreground" style={{ fontFamily: font.family }}>Aa</div>
                <div className="text-xs text-muted-foreground">{font.label}</div>
              </button>
            );
          })}
          <button
            type="button"
            aria-pressed={showCustom}
            onClick={() => setShowCustom(true)}
            className={`p-3 rounded-lg border text-center transition-all ${
              showCustom ? 'border-primary bg-primary/20 ring-2 ring-primary/30' : 'border-border bg-secondary/50 hover:border-primary/50'
            }`}
          >
            <div className="text-2xl mb-1 text-foreground">✎</div>
            <div className="text-xs text-muted-foreground">Your own</div>
          </button>
        </div>
      </div>

      {showCustom && (
        <div className="space-y-3 p-4 bg-secondary/30 rounded-lg border border-border">
          <Label>Font URL</Label>
          <p className="text-xs text-muted-foreground">
            Paste a Google Fonts stylesheet link (it must start with https://).
          </p>
          <div className="flex gap-2">
            <Input
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              placeholder="https://fonts.googleapis.com/css2?family=…"
              className="bg-secondary flex-1"
            />
            <Button type="button" size="sm" onClick={applyCustom}>Apply</Button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        <Label>Name Colour</Label>
        <Swatches value={fontColor} onChange={onFontColorChange} fallback="#1D1B19" />
      </div>

      <div className="space-y-3">
        <Label>Bio Colour</Label>
        <Swatches value={bioFontColor} onChange={onBioFontColorChange} fallback="#6B655C" />
      </div>
    </div>
  );
};

export default TypographyPicker;
