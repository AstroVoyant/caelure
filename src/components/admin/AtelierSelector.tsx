import { useState } from 'react';
import { ATELIER_MOODS, type Atelier, type AtelierMood } from '@/data/ateliers';
import { useAteliers } from '@/hooks/useAteliers';
import { Check, Lock, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import type { UserTier, Profile } from '@/types/database';

interface AtelierSelectorProps {
  currentTheme: string;
  userTier: UserTier;
  onApply: (patch: Partial<Profile>) => Promise<void> | void;
}

const tierRank: Record<UserTier, number> = { free: 0, premium: 1, premium_plus: 2, owner: 3 };

const AtelierSelector = ({ currentTheme, userTier, onApply }: AtelierSelectorProps) => {
  const [filter, setFilter] = useState<AtelierMood | 'all'>('all');
  const [applyingId, setApplyingId] = useState<string | null>(null);
  const { ateliers } = useAteliers();

  const visible = ateliers.filter((a) => filter === 'all' || a.mood === filter);

  const canAccess = (a: Atelier) => tierRank[userTier] >= tierRank[a.tier as UserTier];

  const handleApply = async (a: Atelier) => {
    if (!canAccess(a)) {
      toast({ title: 'Atelier locked', description: `Requires ${a.tier.replace('_', ' ')}.`, variant: 'destructive' });
      return;
    }
    const cap = a.capacity ?? 20;
    const taken = a.assigned_count ?? 0;
    if (taken >= cap) {
      toast({ title: 'Atelier fully seated', description: 'This Atelier has retired from circulation.', variant: 'destructive' });
      return;
    }
    setApplyingId(a.id);
    try {
      await onApply({
        theme: a.theme,
        name_decoration: a.name_decoration,
        avatar_decoration: a.avatar_decoration,
        font_family: a.font_family,
        custom_cursor: a.cursor,
        page_effect: a.page_effect,
        current_atelier_id: a.dbId,
      } as any);
      toast({ title: `${a.name} applied`, description: 'Your page has been re-curated.' });
    } catch (e: any) {
      toast({ title: 'Could not apply', description: e?.message ?? 'Unknown error', variant: 'destructive' });
    } finally {
      setApplyingId(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">The House Collection</p>
          <h3 className="text-xl font-display tracking-tight text-foreground mt-1">Ateliers</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-md">
            Curated bundles of theme, decoration, and cursor — applied as a single gesture.
          </p>
        </div>
        <div className="flex gap-1 p-1 rounded-full border border-border/60 bg-background/50">
          {ATELIER_MOODS.map((m) => (
            <button
              key={m.id}
              onClick={() => setFilter(m.id)}
              className={`px-3 py-1 text-xs rounded-full transition-colors ${
                filter === m.id ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visible.map((a) => {
          const locked = !canAccess(a);
          const active = currentTheme === a.theme;
          const cap = a.capacity ?? 20;
          const taken = a.assigned_count ?? 0;
          const remaining = Math.max(0, cap - taken);
          const full = remaining === 0;
          return (
            <div
              key={a.id}
              className={`relative group rounded-2xl border ${a.swatch} p-5 overflow-hidden transition-all ${
                locked || full ? 'opacity-60' : 'hover:-translate-y-0.5 hover:shadow-2xl'
              }`}
            >
              <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${a.accent}66, transparent)` }} />
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-[10px] tracking-[0.3em] uppercase" style={{ color: a.accent }}>
                    {a.house}
                  </p>
                  <h4 className="font-display text-lg mt-1" style={{ color: a.mood === 'ivory' ? '#0d0d0d' : '#f5f3ee' }}>
                    {a.name}
                  </h4>
                </div>
                {active && !locked && (
                  <div className="h-6 w-6 rounded-full bg-foreground text-background flex items-center justify-center">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                )}
                {locked && <Lock className="h-4 w-4" style={{ color: a.accent }} />}
              </div>

              <p className="text-xs italic mb-4" style={{ color: a.mood === 'ivory' ? '#3a3a3a' : '#bdb6ab' }}>
                "{a.tagline}"
              </p>
              <p className="text-xs leading-relaxed mb-5" style={{ color: a.mood === 'ivory' ? '#5a5a5a' : '#9a948a' }}>
                {a.description}
              </p>

              <div className="flex items-center justify-between mb-3 text-[10px] tracking-[0.25em] uppercase" style={{ color: a.accent }}>
                <span>{a.tier.replace('_', ' ')}</span>
                <span>
                  {full ? 'Retired · fully seated' : `${remaining} of ${cap} seats`}
                </span>
              </div>
              <div className="h-px w-full mb-3" style={{ background: `${a.accent}22` }}>
                <div
                  className="h-px transition-all"
                  style={{ width: `${Math.min(100, (taken / cap) * 100)}%`, background: a.accent }}
                />
              </div>

              <div className="flex items-center justify-end">
                <Button
                  size="sm"
                  variant="ghost"
                  disabled={locked || full || applyingId === a.id}
                  onClick={() => handleApply(a)}
                  className="text-xs gap-1.5 h-8"
                  style={{ color: a.mood === 'ivory' ? '#0d0d0d' : '#f5f3ee' }}
                >
                  <Sparkles className="h-3 w-3" />
                  {applyingId === a.id ? 'Applying…' : active ? 'Active' : full ? 'Full' : 'Reserve'}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AtelierSelector;
