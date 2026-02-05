-- Create order notifications table
CREATE TABLE public.order_notifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  seller_profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  notification_type TEXT NOT NULL DEFAULT 'new_order',
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on notifications
ALTER TABLE public.order_notifications ENABLE ROW LEVEL SECURITY;

-- Sellers can view their own notifications
CREATE POLICY "Sellers can view their own notifications"
  ON public.order_notifications
  FOR SELECT
  USING (seller_profile_id IN (
    SELECT id FROM public.profiles WHERE user_id = auth.uid()
  ));

-- Sellers can update their own notifications (mark as read)
CREATE POLICY "Sellers can update their own notifications"
  ON public.order_notifications
  FOR UPDATE
  USING (seller_profile_id IN (
    SELECT id FROM public.profiles WHERE user_id = auth.uid()
  ));

-- Add artist_id to profiles for linked artist accounts
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS linked_artist_id UUID REFERENCES public.artists(id);

-- Add shop customization columns to profiles
ALTER TABLE public.profiles 
  ADD COLUMN IF NOT EXISTS shop_banner_url TEXT,
  ADD COLUMN IF NOT EXISTS shop_description TEXT,
  ADD COLUMN IF NOT EXISTS shop_accent_color TEXT DEFAULT '#8B5CF6',
  ADD COLUMN IF NOT EXISTS shop_layout TEXT DEFAULT 'grid',
  ADD COLUMN IF NOT EXISTS show_product_count BOOLEAN DEFAULT true,
  ADD COLUMN IF NOT EXISTS show_featured_first BOOLEAN DEFAULT true;

-- Create function to auto-create notification when order is placed
CREATE OR REPLACE FUNCTION public.create_order_notification()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.order_notifications (order_id, seller_profile_id, notification_type)
  VALUES (NEW.id, NEW.seller_profile_id, 'new_order');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create trigger for order notifications
DROP TRIGGER IF EXISTS on_order_created ON public.orders;
CREATE TRIGGER on_order_created
  AFTER INSERT ON public.orders
  FOR EACH ROW
  EXECUTE FUNCTION public.create_order_notification();

-- Create has_artist_role function to check if user is an artist
CREATE OR REPLACE FUNCTION public.has_artist_role(_user_id uuid)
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
      AND role = 'artist'
  )
$$;

-- Artists can read and write their own tracks
CREATE POLICY "Artists can insert their own tracks"
  ON public.music_library
  FOR INSERT
  WITH CHECK (
    uploaded_by = auth.uid() AND 
    public.has_artist_role(auth.uid())
  );

CREATE POLICY "Artists can update their own tracks"
  ON public.music_library
  FOR UPDATE
  USING (
    uploaded_by = auth.uid() AND 
    public.has_artist_role(auth.uid())
  );

CREATE POLICY "Artists can delete their own tracks"
  ON public.music_library
  FOR DELETE
  USING (
    uploaded_by = auth.uid() AND 
    public.has_artist_role(auth.uid())
  );

-- Enable realtime for notifications
ALTER PUBLICATION supabase_realtime ADD TABLE public.order_notifications;