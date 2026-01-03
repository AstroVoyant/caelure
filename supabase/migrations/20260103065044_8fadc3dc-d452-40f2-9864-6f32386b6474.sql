-- Create enum for user roles
CREATE TYPE public.app_role AS ENUM ('owner', 'moderator', 'platform_moderator');

-- Create user_roles table
CREATE TABLE public.user_roles (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    role app_role NOT NULL,
    assigned_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
    assigned_at timestamp with time zone NOT NULL DEFAULT now(),
    UNIQUE (user_id, role)
);

-- Enable RLS
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Function to check if user is any type of moderator or owner
CREATE OR REPLACE FUNCTION public.is_moderator_or_owner(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role IN ('owner', 'moderator', 'platform_moderator')
  ) OR public.is_owner(_user_id)
$$;

-- RLS policies for user_roles table
CREATE POLICY "Anyone can view roles"
ON public.user_roles
FOR SELECT
USING (true);

CREATE POLICY "Owners can manage roles"
ON public.user_roles
FOR ALL
USING (public.is_owner(auth.uid()));

-- Update profiles policies to allow moderators to view and update
CREATE POLICY "Moderators can view all profiles"
ON public.profiles
FOR SELECT
USING (public.is_moderator_or_owner(auth.uid()));

CREATE POLICY "Moderators can update profiles"
ON public.profiles
FOR UPDATE
USING (public.is_moderator_or_owner(auth.uid()));

-- Create moderator_actions table to log actions
CREATE TABLE public.moderator_actions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    moderator_id uuid REFERENCES auth.users(id) ON DELETE SET NULL NOT NULL,
    target_profile_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    action_type text NOT NULL,
    reason text,
    details jsonb,
    created_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.moderator_actions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Moderators can view actions"
ON public.moderator_actions
FOR SELECT
USING (public.is_moderator_or_owner(auth.uid()));

CREATE POLICY "Moderators can insert actions"
ON public.moderator_actions
FOR INSERT
WITH CHECK (public.is_moderator_or_owner(auth.uid()));

-- Add realtime for moderator_actions
ALTER PUBLICATION supabase_realtime ADD TABLE public.moderator_actions;