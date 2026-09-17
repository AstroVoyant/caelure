-- Discretion & private preview controls on profiles
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS preview_token uuid NOT NULL DEFAULT gen_random_uuid(),
  ADD COLUMN IF NOT EXISTS invite_only boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS allow_search_indexing boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS hide_view_counts boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS enquiries_enabled boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS enquiries_note text;

-- Press & enquiries desk
CREATE TABLE IF NOT EXISTS public.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  sender_name text NOT NULL,
  sender_email text NOT NULL,
  organisation text,
  category text NOT NULL DEFAULT 'general',
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, UPDATE, DELETE ON public.enquiries TO authenticated;
GRANT INSERT ON public.enquiries TO anon, authenticated;
GRANT ALL ON public.enquiries TO service_role;

ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone may submit an enquiry"
  ON public.enquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = profile_id AND p.enquiries_enabled = true)
    AND length(trim(message)) BETWEEN 1 AND 4000
    AND length(trim(sender_name)) BETWEEN 1 AND 120
    AND length(trim(sender_email)) BETWEEN 3 AND 255
  );

CREATE POLICY "Recipients read their enquiries"
  ON public.enquiries FOR SELECT
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = profile_id AND p.user_id = auth.uid()));

CREATE POLICY "Recipients update their enquiries"
  ON public.enquiries FOR UPDATE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = profile_id AND p.user_id = auth.uid()));

CREATE POLICY "Recipients delete their enquiries"
  ON public.enquiries FOR DELETE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = profile_id AND p.user_id = auth.uid()));

CREATE INDEX IF NOT EXISTS enquiries_profile_created_idx ON public.enquiries (profile_id, created_at DESC);