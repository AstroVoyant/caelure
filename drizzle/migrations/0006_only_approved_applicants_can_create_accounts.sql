CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF NEW.email IS NULL OR NOT public.is_membership_approved(NEW.email) THEN
    RAISE EXCEPTION 'MEMBERSHIP_NOT_APPROVED'
      USING HINT = 'An approved membership application is required to create an account.';
  END IF;

  INSERT INTO public.profiles (user_id, display_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data ->> 'display_name', 'New User'));
  RETURN NEW;
END;
$function$;