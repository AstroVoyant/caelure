-- Create profile battles table for viral feature
CREATE TABLE public.profile_battles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_a_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  profile_b_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  votes_a INTEGER NOT NULL DEFAULT 0,
  votes_b INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  ends_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() + INTERVAL '24 hours'),
  winner_id UUID REFERENCES public.profiles(id)
);

-- Create battle votes table to track who voted
CREATE TABLE public.battle_votes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  battle_id UUID NOT NULL REFERENCES public.profile_battles(id) ON DELETE CASCADE,
  voter_identifier TEXT NOT NULL, -- Can be user_id or fingerprint
  voted_for UUID NOT NULL REFERENCES public.profiles(id),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(battle_id, voter_identifier)
);

-- Profile battle stats
ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS battle_wins INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS battle_losses INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS battle_rating INTEGER DEFAULT 1000;

-- Enable RLS
ALTER TABLE public.profile_battles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.battle_votes ENABLE ROW LEVEL SECURITY;

-- RLS policies for battles
CREATE POLICY "Anyone can view active battles"
ON public.profile_battles FOR SELECT
USING (status = 'active');

CREATE POLICY "Users can create battles with their profile"
ON public.profile_battles FOR INSERT
WITH CHECK (EXISTS (
  SELECT 1 FROM profiles p WHERE (p.id = profile_a_id OR p.id = profile_b_id) AND p.user_id = auth.uid()
));

CREATE POLICY "Anyone can insert votes"
ON public.battle_votes FOR INSERT
WITH CHECK (true);

CREATE POLICY "Anyone can view votes"
ON public.battle_votes FOR SELECT
USING (true);

-- Enable realtime for battles
ALTER PUBLICATION supabase_realtime ADD TABLE public.profile_battles;