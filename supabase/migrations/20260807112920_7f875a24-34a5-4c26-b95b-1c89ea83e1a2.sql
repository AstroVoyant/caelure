CREATE OR REPLACE FUNCTION public.is_membership_approved(_email text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.membership_applications
    WHERE lower(email) = lower(trim(_email))
      AND status = 'approved'
  )
$$;

GRANT EXECUTE ON FUNCTION public.is_membership_approved(text) TO anon, authenticated;