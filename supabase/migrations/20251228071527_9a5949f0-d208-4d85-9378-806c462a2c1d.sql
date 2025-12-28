-- Add font customization and template columns to profiles
ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS font_family TEXT DEFAULT 'default',
ADD COLUMN IF NOT EXISTS font_color TEXT DEFAULT NULL,
ADD COLUMN IF NOT EXISTS bio_font_color TEXT DEFAULT NULL,
ADD COLUMN IF NOT EXISTS is_template_public BOOLEAN DEFAULT false;

-- Create profile_templates table for sharing templates
CREATE TABLE IF NOT EXISTS public.profile_templates (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  theme TEXT NOT NULL DEFAULT 'void',
  name_decoration TEXT,
  avatar_decoration TEXT,
  font_family TEXT DEFAULT 'default',
  font_color TEXT,
  bio_font_color TEXT,
  video_background_url TEXT,
  image_background_url TEXT,
  music_url TEXT,
  use_video_audio BOOLEAN DEFAULT false,
  uses_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.profile_templates ENABLE ROW LEVEL SECURITY;

-- Public can view templates that are shared
CREATE POLICY "Anyone can view public templates"
ON public.profile_templates
FOR SELECT
USING (true);

-- Users can manage their own templates
CREATE POLICY "Users can create their own templates"
ON public.profile_templates
FOR INSERT
WITH CHECK (EXISTS (
  SELECT 1 FROM profiles
  WHERE profiles.id = profile_templates.profile_id
  AND profiles.user_id = auth.uid()
));

CREATE POLICY "Users can update their own templates"
ON public.profile_templates
FOR UPDATE
USING (EXISTS (
  SELECT 1 FROM profiles
  WHERE profiles.id = profile_templates.profile_id
  AND profiles.user_id = auth.uid()
));

CREATE POLICY "Users can delete their own templates"
ON public.profile_templates
FOR DELETE
USING (EXISTS (
  SELECT 1 FROM profiles
  WHERE profiles.id = profile_templates.profile_id
  AND profiles.user_id = auth.uid()
));

-- Add trigger for updated_at
CREATE TRIGGER update_profile_templates_updated_at
BEFORE UPDATE ON public.profile_templates
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();