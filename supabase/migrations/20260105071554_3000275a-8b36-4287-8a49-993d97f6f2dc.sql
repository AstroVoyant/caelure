-- Add link_card_style column to profiles table (if not already added)
DO $$ 
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profiles' AND column_name = 'link_card_style') THEN
    ALTER TABLE public.profiles ADD COLUMN link_card_style text DEFAULT 'default';
  END IF;
END $$;

-- Add link_card_style column to profile_templates table (if not already added)
DO $$ 
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profile_templates' AND column_name = 'link_card_style') THEN
    ALTER TABLE public.profile_templates ADD COLUMN link_card_style text DEFAULT 'default';
  END IF;
END $$;

-- Add visitor greeting columns to profiles (if not already added)
DO $$ 
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profiles' AND column_name = 'greeting_message') THEN
    ALTER TABLE public.profiles ADD COLUMN greeting_message text DEFAULT NULL;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profiles' AND column_name = 'greeting_enabled') THEN
    ALTER TABLE public.profiles ADD COLUMN greeting_enabled boolean DEFAULT false;
  END IF;
END $$;

-- Add cursor style column to profiles (if not already added)
DO $$ 
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profiles' AND column_name = 'custom_cursor') THEN
    ALTER TABLE public.profiles ADD COLUMN custom_cursor text DEFAULT 'default';
  END IF;
END $$;

-- Update app_role enum to include 'admin' (check if it exists first)
DO $$ 
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_enum WHERE enumlabel = 'admin' AND enumtypid = 'public.app_role'::regtype) THEN
    ALTER TYPE public.app_role ADD VALUE 'admin';
  END IF;
END $$;