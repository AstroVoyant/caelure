-- Add payment_link to artists table
ALTER TABLE public.artists ADD COLUMN IF NOT EXISTS payment_link text;

-- Create artist_applications table
CREATE TABLE IF NOT EXISTS public.artist_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  artist_name text NOT NULL,
  bio text,
  sample_url text,
  payment_link text,
  status text NOT NULL DEFAULT 'pending',
  reviewed_by uuid,
  review_notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  reviewed_at timestamptz
);

ALTER TABLE public.artist_applications ENABLE ROW LEVEL SECURITY;

-- Users can submit applications
CREATE POLICY "Users can submit applications"
ON public.artist_applications FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- Users can view their own applications
CREATE POLICY "Users can view own applications"
ON public.artist_applications FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- Admins/owners can view all applications
CREATE POLICY "Admins can view all applications"
ON public.artist_applications FOR SELECT
TO authenticated
USING (public.is_admin_or_owner(auth.uid()));

-- Admins/owners can update applications (approve/reject)
CREATE POLICY "Admins can update applications"
ON public.artist_applications FOR UPDATE
TO authenticated
USING (public.is_admin_or_owner(auth.uid()));