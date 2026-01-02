-- Create a security definer function to check if user is owner
CREATE OR REPLACE FUNCTION public.is_owner(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE user_id = _user_id
      AND tier = 'owner'
  )
$$;

-- Allow owners to view all profiles
CREATE POLICY "Owners can view all profiles" 
ON public.profiles 
FOR SELECT 
USING (public.is_owner(auth.uid()));

-- Allow owners to update all profiles (for tier changes)
CREATE POLICY "Owners can update all profiles" 
ON public.profiles 
FOR UPDATE 
USING (public.is_owner(auth.uid()));

-- Allow owners to manage profile_badges
CREATE POLICY "Owners can insert profile badges" 
ON public.profile_badges 
FOR INSERT 
WITH CHECK (public.is_owner(auth.uid()));

CREATE POLICY "Owners can delete profile badges" 
ON public.profile_badges 
FOR DELETE 
USING (public.is_owner(auth.uid()));

-- Allow owners to update reports
CREATE POLICY "Owners can view all reports" 
ON public.reports 
FOR SELECT 
USING (public.is_owner(auth.uid()));

CREATE POLICY "Owners can update reports" 
ON public.reports 
FOR UPDATE 
USING (public.is_owner(auth.uid()));