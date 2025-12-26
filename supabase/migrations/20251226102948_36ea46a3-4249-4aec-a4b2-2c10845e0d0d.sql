-- Add username field to profiles
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS username TEXT UNIQUE;

-- Create index for username lookups
CREATE INDEX IF NOT EXISTS idx_profiles_username ON public.profiles(username);

-- Fix the conflicting RLS policies on social_links
-- Drop the restrictive public policy and make it permissive
DROP POLICY IF EXISTS "Public links are viewable by everyone" ON public.social_links;

-- Create a permissive policy for public link viewing
CREATE POLICY "Public links are viewable by everyone"
ON public.social_links
FOR SELECT
TO anon, authenticated
USING (is_active = true);