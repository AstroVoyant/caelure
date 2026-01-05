-- Update the is_moderator_or_owner function to include admin in hierarchy
CREATE OR REPLACE FUNCTION public.is_moderator_or_owner(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role IN ('owner', 'admin', 'moderator', 'platform_moderator')
  ) OR public.is_owner(_user_id)
$$;

-- Create function to check if user is admin or higher
CREATE OR REPLACE FUNCTION public.is_admin_or_owner(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role IN ('owner', 'admin')
  ) OR public.is_owner(_user_id)
$$;

-- Create function to get user role level (for hierarchy)
CREATE OR REPLACE FUNCTION public.get_role_level(_user_id uuid)
RETURNS integer
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT COALESCE(
    (SELECT 
      CASE role
        WHEN 'owner' THEN 4
        WHEN 'admin' THEN 3
        WHEN 'moderator' THEN 2
        WHEN 'platform_moderator' THEN 1
        ELSE 0
      END
    FROM public.user_roles
    WHERE user_id = _user_id
    ORDER BY 
      CASE role
        WHEN 'owner' THEN 4
        WHEN 'admin' THEN 3
        WHEN 'moderator' THEN 2
        WHEN 'platform_moderator' THEN 1
        ELSE 0
      END DESC
    LIMIT 1),
    CASE WHEN public.is_owner(_user_id) THEN 4 ELSE 0 END
  )
$$;