
CREATE TABLE public.guestbook_entries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  author_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  author_name TEXT NOT NULL,
  message TEXT NOT NULL CHECK (char_length(message) BETWEEN 1 AND 500),
  status TEXT NOT NULL DEFAULT 'approved' CHECK (status IN ('approved','hidden')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_guestbook_profile_created ON public.guestbook_entries(profile_id, created_at DESC);

GRANT SELECT ON public.guestbook_entries TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.guestbook_entries TO authenticated;
GRANT ALL ON public.guestbook_entries TO service_role;

ALTER TABLE public.guestbook_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read approved entries"
  ON public.guestbook_entries FOR SELECT
  USING (status = 'approved' OR EXISTS (
    SELECT 1 FROM public.profiles p WHERE p.id = profile_id AND p.user_id = auth.uid()
  ));

CREATE POLICY "Authenticated members can leave an entry"
  ON public.guestbook_entries FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = author_user_id);

CREATE POLICY "Profile owner can moderate entries"
  ON public.guestbook_entries FOR UPDATE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = profile_id AND p.user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = profile_id AND p.user_id = auth.uid()));

CREATE POLICY "Profile owner or author can delete"
  ON public.guestbook_entries FOR DELETE
  TO authenticated
  USING (
    auth.uid() = author_user_id
    OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = profile_id AND p.user_id = auth.uid())
  );
