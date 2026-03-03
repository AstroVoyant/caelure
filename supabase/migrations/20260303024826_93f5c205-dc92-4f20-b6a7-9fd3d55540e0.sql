
-- Add is_free column to music_library for free tier songs
ALTER TABLE public.music_library ADD COLUMN IF NOT EXISTS is_free boolean NOT NULL DEFAULT false;

-- Create discount_codes table
CREATE TABLE public.discount_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE,
  discount_type text NOT NULL DEFAULT 'percentage', -- 'percentage' or 'fixed'
  discount_value numeric NOT NULL DEFAULT 0,
  currency text NOT NULL DEFAULT 'INR',
  applicable_tiers text[] NOT NULL DEFAULT '{"premium","premium_plus"}',
  max_uses integer DEFAULT NULL,
  used_count integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  expires_at timestamp with time zone DEFAULT NULL,
  created_by uuid DEFAULT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.discount_codes ENABLE ROW LEVEL SECURITY;

-- Owners can manage all discount codes
CREATE POLICY "Owners can manage discount codes"
ON public.discount_codes
FOR ALL
USING (public.is_owner(auth.uid()));

-- Anyone authenticated can view active discount codes (to validate them)
CREATE POLICY "Authenticated users can view active codes"
ON public.discount_codes
FOR SELECT
TO authenticated
USING (is_active = true);

-- Create discount_redemptions table to track usage
CREATE TABLE public.discount_redemptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  discount_code_id uuid NOT NULL REFERENCES public.discount_codes(id) ON DELETE CASCADE,
  user_id uuid NOT NULL,
  tier_upgraded_to text NOT NULL,
  original_price numeric NOT NULL,
  discounted_price numeric NOT NULL,
  redeemed_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.discount_redemptions ENABLE ROW LEVEL SECURITY;

-- Owners can view all redemptions
CREATE POLICY "Owners can manage redemptions"
ON public.discount_redemptions
FOR ALL
USING (public.is_owner(auth.uid()));

-- Users can insert their own redemptions
CREATE POLICY "Users can redeem codes"
ON public.discount_redemptions
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- Users can view their own redemptions
CREATE POLICY "Users can view own redemptions"
ON public.discount_redemptions
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);
