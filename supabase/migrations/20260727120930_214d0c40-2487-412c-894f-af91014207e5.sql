
-- Capacity & tracking
ALTER TABLE public.ateliers
  ADD COLUMN IF NOT EXISTS capacity INT NOT NULL DEFAULT 20,
  ADD COLUMN IF NOT EXISTS assigned_count INT NOT NULL DEFAULT 0;

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS current_atelier_id UUID REFERENCES public.ateliers(id) ON DELETE SET NULL;

-- Remove VyoMind branding
UPDATE public.ateliers SET house = 'Élanor Caelure' WHERE house = 'VyoMind';

-- Insert new luxury ateliers (idempotent by slug)
INSERT INTO public.ateliers (slug, name, house, mood, tagline, description, theme, name_decoration, avatar_decoration, font_family, cursor, page_effect, swatch, accent, tier, sort_order, capacity)
VALUES
  ('salon-obsidienne','Salon Obsidienne','Élanor Caelure','obsidian','Volcanic glass, polished still.','A carved obsidian salon lit by a single taper. For members who prefer to be felt, not seen.','obsidian','frost','ring','elegant','default','none','bg-[#050505] border-[#d4b787]/20','#c9b48a','premium_plus',60,10),
  ('boudoir-perle','Boudoir Perle','Élanor Caelure','ivory','Nacre and quiet air.','Pearl-washed walls, hand-woven silk, and the softest gold. An intimate room for private hours.','ivory','none','glow','serif','default','none','bg-[#f2ede3] border-[#8a7856]/25','#8a7856','premium_plus',70,15),
  ('reserve-noire','Réserve Noire','Élanor Caelure','obsidian','The cellar of the House.','Charcoal velvet, brass fittings, and a hush of leather. Kept for the founding hundred.','obsidian','crown','crown','elegant','default','none','bg-gradient-to-br from-[#0d0a08] to-[#1a1410] border-[#b8944a]/40','#b8944a','premium_plus',80,25),
  ('bureau-ivoire','Bureau Ivoire','Élanor Caelure','ivory','Editorial calm.','A writer''s bureau — ivory paper, walnut edges, a single fountain pen. For the essayists.','ivory','letter-space','none','serif','default','none','bg-[#efe9dc] border-[#1a1a1a]/15','#1a1a1a','premium',90,30),
  ('galerie-fumee','Galerie Fumée','Élanor Caelure','champagne','Smoke and gilt.','Smoked mirror, patinated brass, and low amber light. A gallery seen through half-closed eyes.','champagne','sparkle','glow','elegant','default','none','bg-gradient-to-br from-[#1c1613] to-[#0a0806] border-[#c69b6d]/35','#c69b6d','premium_plus',100,20),
  ('atelier-nacre','Atelier Nacre','Élanor Caelure','champagne','Iridescent, restrained.','Mother-of-pearl inlays over dark walnut. Colour without ever announcing itself.','champagne','frost','ring','elegant','default','none','bg-gradient-to-br from-[#141210] to-[#080706] border-[#e6d3b3]/30','#e6d3b3','premium',110,25)
ON CONFLICT (slug) DO NOTHING;

-- Guestbook: truly private correspondence
DROP POLICY IF EXISTS "Anyone can read approved entries" ON public.guestbook_entries;
CREATE POLICY "Owner and author can read entries"
  ON public.guestbook_entries FOR SELECT
  TO authenticated
  USING (
    auth.uid() = author_user_id
    OR EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = guestbook_entries.profile_id AND p.user_id = auth.uid()
    )
  );

-- Trigger: enforce atelier capacity and maintain counts
CREATE OR REPLACE FUNCTION public.assign_atelier_capacity()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  cap INT;
  cnt INT;
BEGIN
  IF NEW.current_atelier_id IS DISTINCT FROM OLD.current_atelier_id THEN
    -- decrement previous
    IF OLD.current_atelier_id IS NOT NULL THEN
      UPDATE public.ateliers
        SET assigned_count = GREATEST(0, assigned_count - 1)
        WHERE id = OLD.current_atelier_id;
    END IF;
    -- check + increment new
    IF NEW.current_atelier_id IS NOT NULL THEN
      SELECT capacity, assigned_count INTO cap, cnt
        FROM public.ateliers WHERE id = NEW.current_atelier_id FOR UPDATE;
      IF cnt >= cap THEN
        RAISE EXCEPTION 'This Atelier has reached its reserved capacity.';
      END IF;
      UPDATE public.ateliers
        SET assigned_count = assigned_count + 1
        WHERE id = NEW.current_atelier_id;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_assign_atelier_capacity ON public.profiles;
CREATE TRIGGER trg_assign_atelier_capacity
  BEFORE UPDATE OF current_atelier_id ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.assign_atelier_capacity();
