-- Add new theme values to the link_theme enum
ALTER TYPE public.link_theme ADD VALUE IF NOT EXISTS 'cyberpunk';
ALTER TYPE public.link_theme ADD VALUE IF NOT EXISTS 'pastel';
ALTER TYPE public.link_theme ADD VALUE IF NOT EXISTS 'ocean';
ALTER TYPE public.link_theme ADD VALUE IF NOT EXISTS 'sunset';
ALTER TYPE public.link_theme ADD VALUE IF NOT EXISTS 'forest';