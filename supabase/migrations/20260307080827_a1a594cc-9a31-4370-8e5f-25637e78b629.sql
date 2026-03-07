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