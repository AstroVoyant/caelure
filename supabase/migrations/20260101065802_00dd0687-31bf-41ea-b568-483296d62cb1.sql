-- Create badges table
CREATE TABLE public.badges (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  icon TEXT NOT NULL,
  color TEXT NOT NULL DEFAULT '#8b5cf6',
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create profile_badges junction table
CREATE TABLE public.profile_badges (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  badge_id UUID NOT NULL REFERENCES public.badges(id) ON DELETE CASCADE,
  awarded_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  awarded_by TEXT,
  UNIQUE(profile_id, badge_id)
);

-- Create profile_views table for view counting
CREATE TABLE public.profile_views (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  viewed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  user_agent TEXT,
  referrer TEXT
);

-- Create reports table
CREATE TABLE public.reports (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  reporter_email TEXT NOT NULL,
  reason TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  resolved_at TIMESTAMP WITH TIME ZONE,
  resolution_notes TEXT
);

-- Enable RLS
ALTER TABLE public.badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;

-- Badges: Anyone can view badges
CREATE POLICY "Anyone can view badges" ON public.badges FOR SELECT USING (true);

-- Profile badges: Anyone can view profile badges
CREATE POLICY "Anyone can view profile badges" ON public.profile_badges FOR SELECT USING (true);

-- Profile views: Anyone can insert views
CREATE POLICY "Anyone can insert profile views" ON public.profile_views FOR INSERT WITH CHECK (true);

-- Profile views: Profile owners can view their own analytics
CREATE POLICY "Profile owners can view their views" ON public.profile_views FOR SELECT 
  USING (EXISTS (
    SELECT 1 FROM profiles p WHERE p.id = profile_views.profile_id AND p.user_id = auth.uid()
  ));

-- Reports: Anyone can submit reports
CREATE POLICY "Anyone can submit reports" ON public.reports FOR INSERT WITH CHECK (true);

-- Reports: Profile owners can view reports against them
CREATE POLICY "Profile owners can view their reports" ON public.reports FOR SELECT 
  USING (EXISTS (
    SELECT 1 FROM profiles p WHERE p.id = reports.profile_id AND p.user_id = auth.uid()
  ));

-- Insert default badges
INSERT INTO public.badges (name, display_name, icon, color, description) VALUES
  ('owner', 'Owner', 'crown', '#FFD700', 'Platform owner'),
  ('verified', 'Verified', 'check-circle', '#1DA1F2', 'Verified account'),
  ('early_adopter', 'Early Adopter', 'star', '#8b5cf6', 'Early platform adopter'),
  ('creator', 'Creator', 'palette', '#FF6B6B', 'Content creator'),
  ('premium', 'Premium', 'gem', '#E91E63', 'Premium member');