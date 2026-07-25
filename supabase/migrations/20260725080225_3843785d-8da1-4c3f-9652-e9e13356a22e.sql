
CREATE OR REPLACE FUNCTION public.enforce_founding_cap()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  founding_count INT;
BEGIN
  -- Only act on transitions to 'approved' where founding_interest is requested
  IF NEW.status = 'approved' AND NEW.founding_interest = true
     AND (TG_OP = 'INSERT' OR OLD.status IS DISTINCT FROM 'approved') THEN
    SELECT COUNT(*) INTO founding_count
    FROM public.membership_applications
    WHERE status = 'approved' AND founding_interest = true AND id <> NEW.id;

    IF founding_count >= 100 THEN
      -- Silently downgrade: approve as standard member, revoke founding flag
      NEW.founding_interest := false;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_enforce_founding_cap ON public.membership_applications;
CREATE TRIGGER trg_enforce_founding_cap
BEFORE INSERT OR UPDATE ON public.membership_applications
FOR EACH ROW EXECUTE FUNCTION public.enforce_founding_cap();

-- Public helper to read remaining founding seats (used on Apply page)
CREATE OR REPLACE FUNCTION public.founding_seats_remaining()
RETURNS INT
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT GREATEST(0, 100 - COUNT(*)::INT)
  FROM public.membership_applications
  WHERE status = 'approved' AND founding_interest = true
$$;

GRANT EXECUTE ON FUNCTION public.founding_seats_remaining() TO anon, authenticated;
