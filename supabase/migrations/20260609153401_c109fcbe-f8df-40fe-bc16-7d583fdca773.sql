CREATE TABLE public.ateliers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  house TEXT NOT NULL DEFAULT 'Élanor Caelure',
  mood TEXT NOT NULL DEFAULT 'obsidian',
  tagline TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  theme TEXT NOT NULL DEFAULT 'obsidian',
  name_decoration TEXT NOT NULL DEFAULT 'none',
  avatar_decoration TEXT NOT NULL DEFAULT 'none',
  font_family TEXT NOT NULL DEFAULT 'elegant',
  cursor TEXT NOT NULL DEFAULT 'default',
  page_effect TEXT NOT NULL DEFAULT 'none',
  swatch TEXT NOT NULL DEFAULT 'bg-[#0b0b0c] border-[#3a3631]/60',
  accent TEXT NOT NULL DEFAULT '#dcd2c4',
  tier TEXT NOT NULL DEFAULT 'premium',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.ateliers TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.ateliers TO authenticated;
GRANT ALL ON public.ateliers TO service_role;

ALTER TABLE public.ateliers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active ateliers"
ON public.ateliers FOR SELECT
USING (is_active = true OR public.is_admin_or_owner(auth.uid()));

CREATE POLICY "Admins and owners can insert ateliers"
ON public.ateliers FOR INSERT
TO authenticated
WITH CHECK (public.is_admin_or_owner(auth.uid()));

CREATE POLICY "Admins and owners can update ateliers"
ON public.ateliers FOR UPDATE
TO authenticated
USING (public.is_admin_or_owner(auth.uid()))
WITH CHECK (public.is_admin_or_owner(auth.uid()));

CREATE POLICY "Admins and owners can delete ateliers"
ON public.ateliers FOR DELETE
TO authenticated
USING (public.is_admin_or_owner(auth.uid()));

CREATE TRIGGER update_ateliers_updated_at
BEFORE UPDATE ON public.ateliers
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

INSERT INTO public.ateliers (slug, name, house, mood, tagline, description, theme, name_decoration, avatar_decoration, font_family, cursor, page_effect, swatch, accent, tier, sort_order) VALUES
('maison-noir','Maison Noir','Élanor Caelure','obsidian','Sculpted in shadow.','Architectural black with platinum restraint. For those who speak softly.','obsidian','frost','ring','elegant','default','none','bg-[#0b0b0c] border-[#3a3631]/60','#dcd2c4','premium',10),
('atelier-ivoire','Atelier Ivoire','Élanor Caelure','ivory','Editorial, unhurried.','Cream paper, ink-set serifs, generous margins. A quiet manifesto.','ivory','none','none','serif','default','none','bg-[#f5f3ee] border-[#0d0d0d]/15','#0d0d0d','premium',20),
('salon-champagne','Salon Champagne','Élanor Caelure','champagne','Warm gold, low light.','A private suite — burnished gold against deep walnut. Quiet luxury at dusk.','champagne','sparkle','glow','elegant','default','none','bg-gradient-to-br from-[#161310] to-[#0d0b09] border-[#d4b787]/30','#d4b787','premium_plus',30),
('cabinet-platine','Cabinet Platine','VyoMind','obsidian','Mirror finish.','Deep onyx with a single platinum gesture. Engineered minimalism.','obsidian','outline','ring','minimal','default','none','bg-[#080808] border-[#2a2a2a]','#e6e1d8','premium',40),
('galerie-papier','Galerie Papier','VyoMind','ivory','White-cube discipline.','Museum white, hairline rules, restrained typography. The page as gallery wall.','ivory','letter-space','none','minimal','default','none','bg-[#fafaf7] border-[#0d0d0d]/10','#1a1a1a','premium',50),
('suite-doree','Suite Dorée','Élanor Caelure','champagne','After-hours, members only.','Hand-leafed gold on near-black. The signature suite of the house.','champagne','crown','crown','elegant','default','none','bg-gradient-to-br from-[#1a1612] via-[#0f0d0a] to-[#000] border-[#d4b787]/40','#e8c891','premium_plus',60);