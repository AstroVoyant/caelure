-- Add new theme types to the link_theme enum
ALTER TYPE public.link_theme ADD VALUE IF NOT EXISTS 'retro';
ALTER TYPE public.link_theme ADD VALUE IF NOT EXISTS 'vaporwave';
ALTER TYPE public.link_theme ADD VALUE IF NOT EXISTS 'aurora';