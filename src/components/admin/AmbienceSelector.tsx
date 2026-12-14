import { Label } from '@/components/ui/label';

interface AmbienceSelectorProps {
  current?: string | null;
  onChange: (value: string | null) => void;
}

const options: { value: string | null; label: string; note: string }[] = [
  { value: null, label: 'None', note: 'Perfectly still' },
  { value: 'gold-dust', label: 'Gold Dust', note: 'Motes drifting in light' },
  { value: 'light-sweep', label: 'Light Sweep', note: 'A slow passing glow' },
  { value: 'film-grain', label: 'Film Grain', note: 'Photographic texture' },
  { value: 'vignette', label: 'Vignette', note: 'Softly darkened edges' },
];

/** Page ambience — saved to the existing `page_effect` field. */
const AmbienceSelector = ({ current, onChange }: AmbienceSelectorProps) => (
  <div className="glass-card p-6 space-y-4">
    <div>
      <Label className="text-lg font-display font-semibold">Ambience</Label>
      <p className="text-xs text-muted-foreground mt-1">A quiet atmosphere behind your page. Hidden automatically for visitors who prefer reduced motion.</p>
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
      {options.map((o) => {
        const selected = (current ?? null) === o.value || (!o.value && !['gold-dust', 'light-sweep', 'film-grain', 'vignette'].includes(current ?? ''));
        return (
          <button
            key={o.label}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(o.value)}
            className={`p-3 rounded-lg border text-left transition-all ${
              selected ? 'border-primary bg-primary/20 ring-2 ring-primary/30' : 'border-border bg-secondary/50 hover:border-primary/50'
            }`}
          >
            <div className="text-sm text-foreground">{o.label}</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">{o.note}</div>
          </button>
        );
      })}
    </div>
  </div>
);

export default AmbienceSelector;
