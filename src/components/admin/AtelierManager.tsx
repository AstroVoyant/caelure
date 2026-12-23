import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAteliers, type AtelierRow } from '@/hooks/useAteliers';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';
import { Plus, Pencil, Trash2, ChevronUp, ChevronDown, Loader2, Sparkles } from 'lucide-react';

const empty: Partial<AtelierRow> = {
  slug: '',
  name: '',
  house: 'Élanor Caelure',
  mood: 'obsidian',
  tagline: '',
  description: '',
  theme: 'obsidian',
  name_decoration: 'none',
  avatar_decoration: 'none',
  font_family: 'elegant',
  cursor: 'default',
  page_effect: 'none',
  swatch: 'bg-[#0b0b0c] border-[#3a3631]/60',
  accent: '#dcd2c4',
  tier: 'premium',
  sort_order: 100,
  is_active: true,
};

const AtelierManager = () => {
  const { rows, loading, refetch } = useAteliers({ includeInactive: true });
  const [editing, setEditing] = useState<Partial<AtelierRow> | null>(null);
  const [saving, setSaving] = useState(false);

  const save = async (): Promise<void> => {
    if (!editing) return;
    if (!editing.slug || !editing.name) {
      toast({ title: 'Slug and name required', variant: 'destructive' });
      return;
    }
    setSaving(true);
    const payload: any = { ...editing };
    const { id, ...rest } = payload;
    const op = id
      ? supabase.from('ateliers' as any).update(rest).eq('id', id)
      : supabase.from('ateliers' as any).insert(rest);
    const { error } = await op;
    setSaving(false);
    if (error) {
      toast({ title: 'Save failed', description: error.message, variant: 'destructive' });
      return;
    }
    toast({ title: id ? 'Atelier updated' : 'Atelier created' });
    setEditing(null);
    refetch();
  };

  const remove = async (id: string): Promise<void> => {
    if (!confirm('Delete this atelier permanently?')) return;
    const { error } = await supabase.from('ateliers' as any).delete().eq('id', id);
    if (error) {
      toast({ title: 'Delete failed', description: error.message, variant: 'destructive' });
      return;
    }
    toast({ title: 'Atelier deleted' });
    refetch();
  };

  const move = async (idx: number, dir: -1 | 1) => {
    const a = rows[idx];
    const b = rows[idx + dir];
    if (!a || !b) return;
    await Promise.all([
      supabase.from('ateliers' as any).update({ sort_order: b.sort_order }).eq('id', a.id),
      supabase.from('ateliers' as any).update({ sort_order: a.sort_order }).eq('id', b.id),
    ]);
    refetch();
  };

  const toggleActive = async (r: AtelierRow) => {
    await supabase.from('ateliers' as any).update({ is_active: !r.is_active }).eq('id', r.id);
    refetch();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">The House Collection</p>
          <h3 className="font-display text-2xl tracking-tight mt-1">Atelier Curation</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-md">
            Compose, reorder, retire. Every Atelier shown here flows through to the gallery and member panels.
          </p>
        </div>
        <Button onClick={() => setEditing({ ...empty })} className="gap-2">
          <Plus className="h-4 w-4" /> New Atelier
        </Button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12"><Loader2 className="h-5 w-5 animate-spin" /></div>
      ) : (
        <div className="space-y-2">
          {rows.map((r, idx) => (
            <div key={r.id} className={`group flex items-center gap-3 rounded-xl border p-3 transition-colors ${r.is_active ? 'border-border bg-card/50' : 'border-border/40 bg-muted/30 opacity-60'}`}>
              <div className="flex flex-col">
                <button onClick={() => move(idx, -1)} disabled={idx === 0} className="p-0.5 disabled:opacity-20"><ChevronUp className="h-3.5 w-3.5" /></button>
                <button onClick={() => move(idx, 1)} disabled={idx === rows.length - 1} className="p-0.5 disabled:opacity-20"><ChevronDown className="h-3.5 w-3.5" /></button>
              </div>
              <div className={`h-12 w-12 rounded-lg border ${r.swatch}`} style={{ boxShadow: `inset 0 0 0 1px ${r.accent}33` }} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-display text-base">{r.name}</span>
                  <span className="text-[9px] tracking-widest uppercase text-muted-foreground">{r.house} · {r.mood}</span>
                  <span className="text-[9px] tracking-widest uppercase px-1.5 py-0.5 rounded-full border" style={{ color: r.accent, borderColor: `${r.accent}55` }}>{r.tier.replace('_', ' ')}</span>
                </div>
                <p className="text-xs text-muted-foreground truncate italic">"{r.tagline}"</p>
              </div>
              <Switch checked={r.is_active} onCheckedChange={() => toggleActive(r)} />
              <Button variant="ghost" size="sm" onClick={() => setEditing(r)}><Pencil className="h-4 w-4" /></Button>
              <Button variant="ghost" size="sm" onClick={() => remove(r.id)} className="text-destructive hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
            </div>
          ))}
          {rows.length === 0 && (
            <div className="text-center py-12 text-sm text-muted-foreground border border-dashed rounded-xl">
              <Sparkles className="h-5 w-5 mx-auto mb-2 opacity-50" />
              No ateliers yet — compose the first.
            </div>
          )}
        </div>
      )}

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display tracking-tight">
              {editing?.id ? 'Edit Atelier' : 'New Atelier'}
            </DialogTitle>
          </DialogHeader>
          {editing && (
            <div className="grid grid-cols-2 gap-4 py-2">
              <Field label="Slug"><Input value={editing.slug || ''} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} placeholder="maison-noir" /></Field>
              <Field label="Name"><Input value={editing.name || ''} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></Field>
              <Field label="House"><Input value={editing.house || ''} onChange={(e) => setEditing({ ...editing, house: e.target.value })} /></Field>
              <Field label="Mood">
                <Select value={editing.mood} onValueChange={(v) => setEditing({ ...editing, mood: v as any })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="obsidian">Obsidian</SelectItem>
                    <SelectItem value="ivory">Ivory</SelectItem>
                    <SelectItem value="champagne">Champagne</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Tier">
                <Select value={editing.tier} onValueChange={(v) => setEditing({ ...editing, tier: v as any })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="free">Free</SelectItem>
                    <SelectItem value="premium">Premium</SelectItem>
                    <SelectItem value="premium_plus">Premium Plus</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Sort Order"><Input type="number" value={editing.sort_order ?? 100} onChange={(e) => setEditing({ ...editing, sort_order: parseInt(e.target.value) || 0 })} /></Field>
              <Field label="Tagline" className="col-span-2"><Input value={editing.tagline || ''} onChange={(e) => setEditing({ ...editing, tagline: e.target.value })} /></Field>
              <Field label="Description" className="col-span-2"><Textarea rows={2} value={editing.description || ''} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></Field>
              <Field label="Theme">
                <Select value={editing.theme} onValueChange={(v) => setEditing({ ...editing, theme: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="obsidian">obsidian</SelectItem>
                    <SelectItem value="ivory">ivory</SelectItem>
                    <SelectItem value="champagne">champagne</SelectItem>
                    <SelectItem value="dark">dark</SelectItem>
                    <SelectItem value="midnight">midnight</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Font Family">
                <Select value={editing.font_family} onValueChange={(v) => setEditing({ ...editing, font_family: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="elegant">elegant</SelectItem>
                    <SelectItem value="serif">serif</SelectItem>
                    <SelectItem value="minimal">minimal</SelectItem>
                    <SelectItem value="display">display</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Name Decoration">
                <Input value={editing.name_decoration || ''} onChange={(e) => setEditing({ ...editing, name_decoration: e.target.value })} />
              </Field>
              <Field label="Avatar Decoration">
                <Input value={editing.avatar_decoration || ''} onChange={(e) => setEditing({ ...editing, avatar_decoration: e.target.value })} />
              </Field>
              <Field label="Cursor"><Input value={editing.cursor || ''} onChange={(e) => setEditing({ ...editing, cursor: e.target.value })} /></Field>
              <Field label="Page Effect"><Input value={editing.page_effect || ''} onChange={(e) => setEditing({ ...editing, page_effect: e.target.value })} /></Field>
              <Field label="Accent (hex)">
                <div className="flex gap-2 items-center">
                  <Input value={editing.accent || ''} onChange={(e) => setEditing({ ...editing, accent: e.target.value })} />
                  <div className="h-8 w-8 rounded-sm border" style={{ background: editing.accent }} />
                </div>
              </Field>
              <Field label="Active" className="flex items-center gap-3">
                <Switch checked={editing.is_active ?? true} onCheckedChange={(v) => setEditing({ ...editing, is_active: v })} />
              </Field>
              <Field label="Swatch (Tailwind classes)" className="col-span-2">
                <Input value={editing.swatch || ''} onChange={(e) => setEditing({ ...editing, swatch: e.target.value })} />
                <div className={`mt-2 h-16 rounded-xl border ${editing.swatch}`} />
              </Field>
            </div>
          )}
          <DialogFooter>
            <Button variant="ghost" onClick={() => setEditing(null)}>Cancel</Button>
            <Button onClick={save} disabled={saving} className="gap-2">
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

const Field = ({ label, children, className = '' }: { label: string; children: React.ReactNode; className?: string }) => (
  <div className={`space-y-1.5 ${className}`}>
    <Label className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">{label}</Label>
    {children}
  </div>
);

export default AtelierManager;
