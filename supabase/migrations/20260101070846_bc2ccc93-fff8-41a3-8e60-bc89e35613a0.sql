-- Add tier enum and column to profiles
CREATE TYPE public.user_tier AS ENUM ('free', 'premium', 'premium_plus', 'owner');

ALTER TABLE public.profiles ADD COLUMN tier user_tier NOT NULL DEFAULT 'free';

-- Add premium_plus badge
INSERT INTO public.badges (name, display_name, icon, color, description) 
VALUES ('premium_plus', 'Premium Plus', 'gem', '#FFD700', 'Premium Plus member')
ON CONFLICT DO NOTHING;

-- Set owner tier for the owner
UPDATE public.profiles SET tier = 'owner' 
WHERE id = '1e13d8c4-a936-4597-8c15-9a23a2a3b873';