-- Create table to track copyright confirmations when users upload music
CREATE TABLE public.copyright_confirmations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  music_url TEXT NOT NULL,
  file_name TEXT,
  confirmed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  ip_address TEXT,
  user_agent TEXT
);

-- Enable RLS
ALTER TABLE public.copyright_confirmations ENABLE ROW LEVEL SECURITY;

-- Policies for copyright confirmations
CREATE POLICY "Users can insert their own confirmations"
ON public.copyright_confirmations
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Owners and admins can view all confirmations"
ON public.copyright_confirmations
FOR SELECT
USING (is_admin_or_owner(auth.uid()));

CREATE POLICY "Users can view their own confirmations"
ON public.copyright_confirmations
FOR SELECT
USING (auth.uid() = user_id);

-- Add copyright_report reason to reports if needed (already has 'reason' field)
-- Add a new report type for copyright specifically

-- Create table for copyright takedown requests
CREATE TABLE public.copyright_takedowns (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  report_id UUID REFERENCES public.reports(id) ON DELETE SET NULL,
  music_url TEXT NOT NULL,
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  claimant_name TEXT NOT NULL,
  claimant_email TEXT NOT NULL,
  original_work_url TEXT,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  resolved_at TIMESTAMP WITH TIME ZONE,
  resolved_by UUID,
  resolution_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.copyright_takedowns ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Anyone can submit takedown requests"
ON public.copyright_takedowns
FOR INSERT
WITH CHECK (true);

CREATE POLICY "Owners and admins can view all takedowns"
ON public.copyright_takedowns
FOR SELECT
USING (is_admin_or_owner(auth.uid()));

CREATE POLICY "Owners and admins can update takedowns"
ON public.copyright_takedowns
FOR UPDATE
USING (is_admin_or_owner(auth.uid()));

CREATE POLICY "Profile owners can view their takedowns"
ON public.copyright_takedowns
FOR SELECT
USING (EXISTS (
  SELECT 1 FROM profiles p
  WHERE p.id = copyright_takedowns.profile_id
  AND p.user_id = auth.uid()
));