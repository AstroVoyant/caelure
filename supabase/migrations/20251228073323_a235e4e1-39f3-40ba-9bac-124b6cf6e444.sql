-- Add custom font URL and gradient columns to profiles
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS custom_font_url TEXT DEFAULT NULL;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS custom_gradient TEXT DEFAULT NULL;

-- Add custom_font_url and custom_gradient to profile_templates
ALTER TABLE public.profile_templates ADD COLUMN IF NOT EXISTS custom_font_url TEXT DEFAULT NULL;
ALTER TABLE public.profile_templates ADD COLUMN IF NOT EXISTS custom_gradient TEXT DEFAULT NULL;