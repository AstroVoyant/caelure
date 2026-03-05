-- Prevent 100% or higher percentage discounts at the database level
CREATE OR REPLACE FUNCTION public.validate_discount_code()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'public'
AS $$
BEGIN
  IF NEW.discount_type = 'percentage' AND NEW.discount_value >= 100 THEN
    RAISE EXCEPTION 'Percentage discount must be less than 100%%';
  END IF;
  IF NEW.discount_value <= 0 THEN
    RAISE EXCEPTION 'Discount value must be greater than 0';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER validate_discount_code_trigger
  BEFORE INSERT OR UPDATE ON public.discount_codes
  FOR EACH ROW
  EXECUTE FUNCTION public.validate_discount_code();