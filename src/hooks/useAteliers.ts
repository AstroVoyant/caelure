import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { ATELIERS as FALLBACK_ATELIERS, type Atelier, type AtelierMood } from '@/data/ateliers';

export interface AtelierRow {
  id: string;
  slug: string;
  name: string;
  house: string;
  mood: AtelierMood;
  tagline: string;
  description: string;
  theme: string;
  name_decoration: string;
  avatar_decoration: string;
  font_family: string;
  cursor: string;
  page_effect: string;
  swatch: string;
  accent: string;
  tier: 'free' | 'premium' | 'premium_plus';
  sort_order: number;
  is_active: boolean;
  capacity?: number;
  assigned_count?: number;
}

const rowToAtelier = (r: AtelierRow): Atelier => ({
  id: r.slug,
  dbId: r.id,
  name: r.name,
  house: r.house,
  mood: r.mood,
  tagline: r.tagline,
  description: r.description,
  theme: r.theme as Atelier['theme'],
  name_decoration: r.name_decoration as Atelier['name_decoration'],
  avatar_decoration: r.avatar_decoration as Atelier['avatar_decoration'],
  font_family: r.font_family as Atelier['font_family'],
  cursor: r.cursor,
  page_effect: r.page_effect,
  swatch: r.swatch,
  accent: r.accent,
  tier: r.tier,
  capacity: r.capacity ?? 20,
  assigned_count: r.assigned_count ?? 0,
});

export const useAteliers = (opts: { includeInactive?: boolean } = {}) => {
  const [rows, setRows] = useState<AtelierRow[] | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    const q = supabase.from('ateliers' as any).select('*').order('sort_order', { ascending: true });
    const { data, error } = await q;
    if (!error && data) setRows(data as unknown as AtelierRow[]);
    setLoading(false);
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const visibleRows = rows
    ? (opts.includeInactive ? rows : rows.filter((r) => r.is_active))
    : [];

  const ateliers: Atelier[] = rows
    ? visibleRows.map(rowToAtelier)
    : FALLBACK_ATELIERS;

  return { ateliers, rows: rows ?? [], loading, refetch: fetchAll };
};
