
-- Function to check if a profile belongs to an owner (via tier or user_roles)
CREATE OR REPLACE FUNCTION public.is_profile_owner(profile_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = profile_id
      AND (
        p.tier = 'owner'
        OR EXISTS (
          SELECT 1 FROM public.user_roles ur
          WHERE ur.user_id = p.user_id AND ur.role = 'owner'
        )
      )
  )
$$;

-- Trigger function to block moderator actions on owner accounts
CREATE OR REPLACE FUNCTION public.prevent_actions_on_owners()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF public.is_profile_owner(NEW.target_profile_id) THEN
    RAISE EXCEPTION 'Cannot perform moderation actions on platform owners';
  END IF;
  RETURN NEW;
END;
$$;

-- Apply trigger to moderator_actions table
DROP TRIGGER IF EXISTS check_owner_protection ON public.moderator_actions;
CREATE TRIGGER check_owner_protection
  BEFORE INSERT ON public.moderator_actions
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_actions_on_owners();

-- Trigger function to block suspending owner profiles
CREATE OR REPLACE FUNCTION public.prevent_suspend_owners()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.is_suspended = true AND OLD.is_suspended IS DISTINCT FROM true THEN
    IF OLD.tier = 'owner' OR EXISTS (
      SELECT 1 FROM public.user_roles WHERE user_id = OLD.user_id AND role = 'owner'
    ) THEN
      RAISE EXCEPTION 'Cannot suspend platform owner accounts';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

-- Apply trigger to profiles table
DROP TRIGGER IF EXISTS check_suspend_owner_protection ON public.profiles;
CREATE TRIGGER check_suspend_owner_protection
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_suspend_owners();
