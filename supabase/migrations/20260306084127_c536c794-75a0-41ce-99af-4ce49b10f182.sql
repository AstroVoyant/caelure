
-- Drop the old validation trigger and function that caps at 99%
DROP TRIGGER IF EXISTS validate_discount_code_trigger ON public.discount_codes;

-- Replace with a new function that allows 100% discounts
CREATE OR REPLACE FUNCTION public.validate_discount_code()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'public'
AS $function$
BEGIN
  IF NEW.discount_type = 'percentage' AND NEW.discount_value > 100 THEN
    RAISE EXCEPTION 'Percentage discount cannot exceed 100%%';
  END IF;
  IF NEW.discount_value < 0 THEN
    RAISE EXCEPTION 'Discount value must be 0 or greater';
  END IF;
  RETURN NEW;
END;
$function$;

-- Re-create the trigger
CREATE TRIGGER validate_discount_code_trigger
  BEFORE INSERT OR UPDATE ON public.discount_codes
  FOR EACH ROW EXECUTE FUNCTION public.validate_discount_code();
