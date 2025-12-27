-- Add new columns for decorations and image background
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS name_decoration TEXT DEFAULT NULL,
ADD COLUMN IF NOT EXISTS avatar_decoration TEXT DEFAULT NULL,
ADD COLUMN IF NOT EXISTS image_background_url TEXT DEFAULT NULL,
ADD COLUMN IF NOT EXISTS use_video_audio BOOLEAN DEFAULT false;

-- Add RLS policy for public profile viewing by username
CREATE POLICY "Public can view profiles by username" 
ON public.profiles 
FOR SELECT 
USING (username IS NOT NULL);

-- Add index for faster username lookups
CREATE INDEX IF NOT EXISTS idx_profiles_username_lower ON public.profiles (LOWER(username));