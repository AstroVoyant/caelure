-- Create artists table for VoidSounds artist management
CREATE TABLE public.artists (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  profile_id UUID REFERENCES public.profiles(id),
  artist_name TEXT NOT NULL,
  bio TEXT,
  avatar_url TEXT,
  subscription_price NUMERIC NOT NULL DEFAULT 99,
  currency TEXT NOT NULL DEFAULT 'INR',
  is_verified BOOLEAN NOT NULL DEFAULT false,
  is_active BOOLEAN NOT NULL DEFAULT true,
  total_subscribers INTEGER NOT NULL DEFAULT 0,
  total_earnings NUMERIC NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create artist subscriptions table
CREATE TABLE public.artist_subscriptions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id),
  profile_id UUID NOT NULL REFERENCES public.profiles(id),
  artist_id UUID NOT NULL REFERENCES public.artists(id),
  status TEXT NOT NULL DEFAULT 'active',
  amount_paid NUMERIC NOT NULL,
  currency TEXT NOT NULL DEFAULT 'INR',
  payment_reference TEXT,
  starts_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() + interval '30 days'),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Add artist_id to music_library to link songs to artists
ALTER TABLE public.music_library ADD COLUMN artist_id UUID REFERENCES public.artists(id);

-- Create product_payment_links table for multiple payment options per product
CREATE TABLE public.product_payment_links (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  payment_type TEXT NOT NULL, -- 'upi', 'razorpay', 'paypal', 'bank_transfer', 'custom'
  payment_label TEXT NOT NULL, -- Display label like "Pay with UPI"
  payment_url TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create artist_earnings table to track revenue split
CREATE TABLE public.artist_earnings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  artist_id UUID NOT NULL REFERENCES public.artists(id),
  subscription_id UUID REFERENCES public.artist_subscriptions(id),
  gross_amount NUMERIC NOT NULL,
  platform_fee NUMERIC NOT NULL, -- 50% for VoidLinks
  artist_share NUMERIC NOT NULL, -- 50% for artist
  currency TEXT NOT NULL DEFAULT 'INR',
  status TEXT NOT NULL DEFAULT 'pending', -- 'pending', 'paid'
  paid_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all new tables
ALTER TABLE public.artists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.artist_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_payment_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.artist_earnings ENABLE ROW LEVEL SECURITY;

-- Artists policies
CREATE POLICY "Anyone can view active artists" ON public.artists
  FOR SELECT USING (is_active = true);

CREATE POLICY "Owners can manage all artists" ON public.artists
  FOR ALL USING (is_owner(auth.uid()));

CREATE POLICY "Artists can update their own profile" ON public.artists
  FOR UPDATE USING (user_id = auth.uid());

-- Artist subscriptions policies
CREATE POLICY "Users can view their own subscriptions" ON public.artist_subscriptions
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can create subscriptions" ON public.artist_subscriptions
  FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Artists can view subscriptions to them" ON public.artist_subscriptions
  FOR SELECT USING (EXISTS (
    SELECT 1 FROM public.artists WHERE artists.id = artist_subscriptions.artist_id AND artists.user_id = auth.uid()
  ));

CREATE POLICY "Owners can manage all subscriptions" ON public.artist_subscriptions
  FOR ALL USING (is_owner(auth.uid()));

-- Product payment links policies
CREATE POLICY "Anyone can view active payment links" ON public.product_payment_links
  FOR SELECT USING (is_active = true);

CREATE POLICY "Product owners can manage payment links" ON public.product_payment_links
  FOR ALL USING (EXISTS (
    SELECT 1 FROM public.products p
    JOIN public.profiles pr ON p.profile_id = pr.id
    WHERE p.id = product_payment_links.product_id AND pr.user_id = auth.uid()
  ));

-- Artist earnings policies
CREATE POLICY "Artists can view their earnings" ON public.artist_earnings
  FOR SELECT USING (EXISTS (
    SELECT 1 FROM public.artists WHERE artists.id = artist_earnings.artist_id AND artists.user_id = auth.uid()
  ));

CREATE POLICY "Owners can manage all earnings" ON public.artist_earnings
  FOR ALL USING (is_owner(auth.uid()));

-- Create function to check if user has active subscription to an artist
CREATE OR REPLACE FUNCTION public.has_artist_subscription(_user_id uuid, _artist_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.artist_subscriptions
    WHERE user_id = _user_id
      AND artist_id = _artist_id
      AND status = 'active'
      AND expires_at > now()
  )
$$;

-- Add triggers for updated_at
CREATE TRIGGER update_artists_updated_at
  BEFORE UPDATE ON public.artists
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create index for faster lookups
CREATE INDEX idx_artist_subscriptions_user ON public.artist_subscriptions(user_id);
CREATE INDEX idx_artist_subscriptions_artist ON public.artist_subscriptions(artist_id);
CREATE INDEX idx_music_library_artist ON public.music_library(artist_id);
CREATE INDEX idx_product_payment_links_product ON public.product_payment_links(product_id);