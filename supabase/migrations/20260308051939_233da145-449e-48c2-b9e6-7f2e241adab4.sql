-- Create a table to store editable legal page content
CREATE TABLE public.legal_pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_key text UNIQUE NOT NULL,
  title text NOT NULL,
  content text NOT NULL DEFAULT '',
  last_updated_by uuid,
  updated_at timestamp with time zone DEFAULT now()
);

ALTER TABLE public.legal_pages ENABLE ROW LEVEL SECURITY;

-- Anyone can read legal pages
CREATE POLICY "Anyone can view legal pages" ON public.legal_pages
  FOR SELECT USING (true);

-- Only owners can manage
CREATE POLICY "Owners can manage legal pages" ON public.legal_pages
  FOR ALL USING (is_owner(auth.uid()));

-- Insert default entries
INSERT INTO public.legal_pages (page_key, title, content) VALUES
('privacy_policy', 'Privacy Policy', ''),
('terms_of_service', 'Terms of Service', ''),
('refund_policy', 'Refund Policy', '');

-- Create function to finalize ended battles and update wins
CREATE OR REPLACE FUNCTION public.finalize_ended_battles()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  battle RECORD;
BEGIN
  FOR battle IN
    SELECT id, profile_a_id, profile_b_id, votes_a, votes_b
    FROM public.profile_battles
    WHERE status = 'active' AND ends_at <= now()
  LOOP
    IF battle.votes_a > battle.votes_b THEN
      UPDATE public.profile_battles SET status = 'completed', winner_id = battle.profile_a_id WHERE id = battle.id;
      UPDATE public.profiles SET battle_wins = COALESCE(battle_wins, 0) + 1, battle_rating = COALESCE(battle_rating, 1000) + 25 WHERE id = battle.profile_a_id;
      UPDATE public.profiles SET battle_losses = COALESCE(battle_losses, 0) + 1, battle_rating = GREATEST(0, COALESCE(battle_rating, 1000) - 15) WHERE id = battle.profile_b_id;
    ELSIF battle.votes_b > battle.votes_a THEN
      UPDATE public.profile_battles SET status = 'completed', winner_id = battle.profile_b_id WHERE id = battle.id;
      UPDATE public.profiles SET battle_wins = COALESCE(battle_wins, 0) + 1, battle_rating = COALESCE(battle_rating, 1000) + 25 WHERE id = battle.profile_b_id;
      UPDATE public.profiles SET battle_losses = COALESCE(battle_losses, 0) + 1, battle_rating = GREATEST(0, COALESCE(battle_rating, 1000) - 15) WHERE id = battle.profile_a_id;
    ELSE
      UPDATE public.profile_battles SET status = 'completed' WHERE id = battle.id;
    END IF;
  END LOOP;
END;
$$;