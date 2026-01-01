import { useState, useRef } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import type { FontFamily } from '@/types/database';
import { ExternalLink, Upload, Loader2 } from 'lucide-react';

interface FontCustomizerProps {
  fontFamily: FontFamily;
  fontColor: string | null;
  bioFontColor: string | null;
  customFontUrl?: string | null;
  onFontFamilyChange: (font: FontFamily) => void;
  onFontColorChange: (color: string | null) => void;
  onBioFontColorChange: (color: string | null) => void;
  onCustomFontUrlChange?: (url: string | null) => void;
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
  { value: 'custom', label: 'Custom', preview: '✎', className: '' },
];

const popularGoogleFonts = [
  { name: 'Playfair Display', url: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&display=swap' },
  { name: 'Poppins', url: 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap' },
  { name: 'Roboto Slab', url: 'https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@400;700&display=swap' },
  { name: 'Dancing Script', url: 'https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&display=swap' },
  { name: 'Bebas Neue', url: 'https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap' },
  { name: 'Pacifico', url: 'https://fonts.googleapis.com/css2?family=Pacifico&display=swap' },
  { name: 'Oswald', url: 'https://fonts.googleapis.com/css2?family=Oswald:wght@400;700&display=swap' },
  { name: 'Raleway', url: 'https://fonts.googleapis.com/css2?family=Raleway:wght@400;700&display=swap' },
  { name: 'Montserrat', url: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&display=swap' },
  { name: 'Lora', url: 'https://fonts.googleapis.com/css2?family=Lora:wght@400;700&display=swap' },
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
  customFontUrl,
  onFontFamilyChange,
  onFontColorChange,
  onBioFontColorChange,
  onCustomFontUrlChange,
}: FontCustomizerProps) => {
  const [customUrl, setCustomUrl] = useState(customFontUrl || '');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleApplyCustomFont = () => {
    if (!customUrl.trim()) {
      toast({ title: 'Please enter a font URL', variant: 'destructive' });
      return;
    }
    onCustomFontUrlChange?.(customUrl);
    onFontFamilyChange('custom');
    toast({ title: 'Custom font applied!' });
  };

  const handleQuickFont = (font: typeof popularGoogleFonts[0]) => {
    setCustomUrl(font.url);
    onCustomFontUrlChange?.(font.url);
    onFontFamilyChange('custom');
    toast({ title: `${font.name} font applied!` });
  };

  const handleFontFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ['.woff', '.woff2', '.ttf', '.otf'];
    const extension = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
    
    if (!allowedTypes.includes(extension)) {
      toast({ 
        title: 'Invalid file type', 
        description: 'Please upload a .woff, .woff2, .ttf, or .otf file',
        variant: 'destructive' 
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast({ 
        title: 'File too large', 
        description: 'Maximum file size is 5MB',
        variant: 'destructive' 
      });
      return;
    }

    setIsUploading(true);

    try {
      const fileName = `fonts/${Date.now()}-${file.name}`;
      
      const { data, error } = await supabase.storage
        .from('backgrounds')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (error) throw error;

      const { data: urlData } = supabase.storage
        .from('backgrounds')
        .getPublicUrl(data.path);

      // Create a @font-face compatible URL format
      // For font files, we need to use the raw URL
      const fontUrl = urlData.publicUrl;
      
      setCustomUrl(fontUrl);
      onCustomFontUrlChange?.(fontUrl);
      onFontFamilyChange('custom');
      
      toast({ title: 'Font uploaded and applied!' });
    } catch (error) {
      console.error('Error uploading font:', error);
      toast({ title: 'Failed to upload font', variant: 'destructive' });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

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

      {/* Custom Font Section */}
      {fontFamily === 'custom' && (
        <div className="space-y-4 p-4 bg-secondary/30 rounded-lg border border-border">
          {/* Upload Font File */}
          <div className="space-y-2">
            <Label>Upload Font File</Label>
            <div className="flex gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept=".woff,.woff2,.ttf,.otf"
                onChange={handleFontFileUpload}
                className="hidden"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="gap-2"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4" />
                    Upload Font
                  </>
                )}
              </Button>
              <span className="text-xs text-muted-foreground self-center">
                .woff, .woff2, .ttf, .otf (max 5MB)
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-secondary/30 px-2 text-muted-foreground">or use URL</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Label>Custom Font URL</Label>
            <a 
              href="https://fonts.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs text-primary hover:underline flex items-center gap-1"
            >
              Browse Google Fonts <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          
          <div className="flex gap-2">
            <Input
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              placeholder="https://fonts.googleapis.com/css2?family=..."
              className="bg-secondary flex-1"
            />
            <Button onClick={handleApplyCustomFont} size="sm">
              Apply
            </Button>
          </div>

          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Quick Pick Popular Fonts</Label>
            <div className="flex flex-wrap gap-2">
              {popularGoogleFonts.map((font) => (
                <Button
                  key={font.name}
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickFont(font)}
                  className="text-xs"
                >
                  {font.name}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}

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
