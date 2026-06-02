CREATE TABLE public.membership_applications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  occupation TEXT,
  location TEXT,
  why_join TEXT NOT NULL,
  instagram_handle TEXT,
  portfolio_url TEXT,
  founding_interest BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL DEFAULT 'pending',
  review_notes TEXT,
  reviewed_by UUID,
  reviewed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.membership_applications TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.membership_applications TO authenticated;
GRANT ALL ON public.membership_applications TO service_role;

ALTER TABLE public.membership_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a membership application"
ON public.membership_applications
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Admins and owners can view all applications"
ON public.membership_applications
FOR SELECT
TO authenticated
USING (public.is_admin_or_owner(auth.uid()));

CREATE POLICY "Admins and owners can update applications"
ON public.membership_applications
FOR UPDATE
TO authenticated
USING (public.is_admin_or_owner(auth.uid()));

CREATE POLICY "Owners can delete applications"
ON public.membership_applications
FOR DELETE
TO authenticated
USING (public.is_owner(auth.uid()));

CREATE TRIGGER update_membership_applications_updated_at
BEFORE UPDATE ON public.membership_applications
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX idx_membership_applications_email ON public.membership_applications(email);
CREATE INDEX idx_membership_applications_status ON public.membership_applications(status);