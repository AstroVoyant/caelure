-- Add link_card_style and greeting fields if not exist (greeting fields already exist from types)
-- Ensure greeting_enabled and greeting_message columns exist
DO $$ 
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profiles' AND column_name = 'link_card_style') THEN
    ALTER TABLE public.profiles ADD COLUMN link_card_style text DEFAULT 'default';
  END IF;
END $$;

-- Add link_card_style to profile_templates if not exists
DO $$ 
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profile_templates' AND column_name = 'link_card_style') THEN
    ALTER TABLE public.profile_templates ADD COLUMN link_card_style text DEFAULT 'default';
  END IF;
END $$;