-- Add user_type column to profiles for account type selection during signup
ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS user_type text DEFAULT 'casual';

-- Comment for documentation
COMMENT ON COLUMN public.profiles.user_type IS 'User account type: artist, gamer, casual, business';

-- Fix profile battles - allow vote count updates via a trigger instead of direct updates
-- Create a function to update battle vote counts
CREATE OR REPLACE FUNCTION public.update_battle_votes()
RETURNS TRIGGER AS $$
BEGIN
  -- Update the appropriate vote count based on which profile was voted for
  IF NEW.voted_for = (SELECT profile_a_id FROM public.profile_battles WHERE id = NEW.battle_id) THEN
    UPDATE public.profile_battles
    SET votes_a = votes_a + 1
    WHERE id = NEW.battle_id;
  ELSE
    UPDATE public.profile_battles
    SET votes_b = votes_b + 1
    WHERE id = NEW.battle_id;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create trigger to auto-update vote counts when a vote is inserted
DROP TRIGGER IF EXISTS on_battle_vote_insert ON public.battle_votes;
CREATE TRIGGER on_battle_vote_insert
  AFTER INSERT ON public.battle_votes
  FOR EACH ROW
  EXECUTE FUNCTION public.update_battle_votes();

-- Add a policy for battles to be updated by the trigger (security definer functions bypass RLS)
-- But we also need to allow viewing completed battles
DROP POLICY IF EXISTS "Anyone can view active battles" ON public.profile_battles;
CREATE POLICY "Anyone can view battles" 
ON public.profile_battles 
FOR SELECT 
USING (true);