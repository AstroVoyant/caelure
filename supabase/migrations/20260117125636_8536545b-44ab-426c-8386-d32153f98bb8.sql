-- Create music_library table for shared tracks
CREATE TABLE public.music_library (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  uploaded_by UUID,
  name TEXT NOT NULL,
  artist TEXT,
  url TEXT NOT NULL,
  duration_seconds INTEGER,
  genre TEXT,
  is_public BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on music_library
ALTER TABLE public.music_library ENABLE ROW LEVEL SECURITY;

-- Anyone can view public music
CREATE POLICY "Anyone can view public music" ON public.music_library
  FOR SELECT USING (is_public = true);

-- Users can upload their own music
CREATE POLICY "Users can upload music" ON public.music_library
  FOR INSERT WITH CHECK (auth.uid() = uploaded_by);

-- Users can delete their own music
CREATE POLICY "Users can delete their own music" ON public.music_library
  FOR DELETE USING (auth.uid() = uploaded_by);

-- Owners can manage all music
CREATE POLICY "Owners can manage all music" ON public.music_library
  FOR ALL USING (is_owner(auth.uid()));

-- Add suspension columns to profiles
ALTER TABLE public.profiles 
  ADD COLUMN IF NOT EXISTS is_suspended BOOLEAN DEFAULT false,
  ADD COLUMN IF NOT EXISTS suspended_at TIMESTAMP WITH TIME ZONE,
  ADD COLUMN IF NOT EXISTS suspended_by UUID,
  ADD COLUMN IF NOT EXISTS suspension_reason TEXT;

-- Create bans table for email and IP bans
CREATE TABLE public.bans (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  ban_type TEXT NOT NULL,
  value TEXT NOT NULL,
  reason TEXT,
  banned_by UUID,
  banned_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  expires_at TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN NOT NULL DEFAULT true,
  UNIQUE(ban_type, value)
);

-- Enable RLS on bans
ALTER TABLE public.bans ENABLE ROW LEVEL SECURITY;

-- Only moderators/owners can view bans
CREATE POLICY "Moderators can view bans" ON public.bans
  FOR SELECT USING (is_moderator_or_owner(auth.uid()));

-- Only moderators/owners can insert bans
CREATE POLICY "Moderators can insert bans" ON public.bans
  FOR INSERT WITH CHECK (is_moderator_or_owner(auth.uid()));

-- Only moderators/owners can update bans
CREATE POLICY "Moderators can update bans" ON public.bans
  FOR UPDATE USING (is_moderator_or_owner(auth.uid()));

-- Only owners can delete bans
CREATE POLICY "Owners can delete bans" ON public.bans
  FOR DELETE USING (is_owner(auth.uid()));

-- Add template sharing columns to profile_templates
ALTER TABLE public.profile_templates 
  ADD COLUMN IF NOT EXISTS is_public BOOLEAN DEFAULT false,
  ADD COLUMN IF NOT EXISTS creator_name TEXT