
CREATE TABLE public.tier_upgrade_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  requested_tier TEXT NOT NULL CHECK (requested_tier IN ('premium','premium_plus')),
  payment_method TEXT NOT NULL,
  payment_reference TEXT NOT NULL,
  amount NUMERIC NOT NULL,
  currency TEXT NOT NULL DEFAULT 'INR',
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  reviewed_by UUID,
  reviewed_at TIMESTAMPTZ,
  review_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.tier_upgrade_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users insert own upgrade requests"
ON public.tier_upgrade_requests FOR INSERT TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users view own upgrade requests"
ON public.tier_upgrade_requests FOR SELECT TO authenticated
USING (auth.uid() = user_id OR public.is_admin_or_owner(auth.uid()));

CREATE POLICY "Admins update upgrade requests"
ON public.tier_upgrade_requests FOR UPDATE TO authenticated
USING (public.is_admin_or_owner(auth.uid()));

CREATE POLICY "Admins delete upgrade requests"
ON public.tier_upgrade_requests FOR DELETE TO authenticated
USING (public.is_admin_or_owner(auth.uid()));

CREATE TRIGGER update_tier_upgrade_requests_updated_at
BEFORE UPDATE ON public.tier_upgrade_requests
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX idx_tier_upgrade_requests_user ON public.tier_upgrade_requests(user_id);
CREATE INDEX idx_tier_upgrade_requests_status ON public.tier_upgrade_requests(status);
