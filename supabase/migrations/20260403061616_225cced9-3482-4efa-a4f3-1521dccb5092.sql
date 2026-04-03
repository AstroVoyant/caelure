
-- Create platform notifications table
CREATE TABLE public.platform_notifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  notification_type TEXT NOT NULL DEFAULT 'announcement',
  target_audience TEXT NOT NULL DEFAULT 'all',
  sent_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  is_active BOOLEAN NOT NULL DEFAULT true
);

-- Create user notification reads (tracks which user read which notification)
CREATE TABLE public.user_notification_reads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  notification_id UUID REFERENCES public.platform_notifications(id) ON DELETE CASCADE NOT NULL,
  read_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, notification_id)
);

-- Enable RLS
ALTER TABLE public.platform_notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_notification_reads ENABLE ROW LEVEL SECURITY;

-- RLS policies for platform_notifications
CREATE POLICY "Anyone authenticated can view active notifications"
  ON public.platform_notifications FOR SELECT TO authenticated
  USING (is_active = true);

CREATE POLICY "Owners can manage notifications"
  ON public.platform_notifications FOR ALL
  USING (public.is_owner(auth.uid()));

-- RLS policies for user_notification_reads
CREATE POLICY "Users can view own reads"
  ON public.user_notification_reads FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can mark as read"
  ON public.user_notification_reads FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Enable realtime for notifications
ALTER PUBLICATION supabase_realtime ADD TABLE public.platform_notifications;
