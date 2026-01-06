-- Add page_effect column to profiles table for premium background animations
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS page_effect text DEFAULT 'none';

-- Add page_effect column to profile_templates table
ALTER TABLE public.profile_templates 
ADD COLUMN IF NOT EXISTS page_effect text DEFAULT 'none';

-- Update RLS policies for moderator_actions to allow admins to insert
DROP POLICY IF EXISTS "Moderators can insert actions" ON public.moderator_actions;

CREATE POLICY "Moderators and admins can insert actions" 
ON public.moderator_actions 
FOR INSERT 
TO authenticated
WITH CHECK (public.is_moderator_or_owner(auth.uid()));

-- Allow moderators to view moderator actions
DROP POLICY IF EXISTS "Moderators can view actions" ON public.moderator_actions;

CREATE POLICY "Moderators and admins can view actions"
ON public.moderator_actions 
FOR SELECT 
TO authenticated
USING (public.is_moderator_or_owner(auth.uid()));