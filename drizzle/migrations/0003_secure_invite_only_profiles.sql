-- Keep private profiles out of direct public table reads; owners and moderators retain their existing policies.
DROP POLICY IF EXISTS "Public can view profiles by username" ON public.profiles;
CREATE POLICY "Public can view public profiles by username"
  ON public.profiles FOR SELECT
  USING (username IS NOT NULL AND invite_only = false);

-- A visitor can no longer infer invite-only link visibility through NOT EXISTS when profile RLS hides the row.
DROP POLICY IF EXISTS "Public links are viewable by everyone" ON public.social_links;
CREATE POLICY "Public links are viewable by everyone"
  ON public.social_links FOR SELECT TO anon, authenticated
  USING (
    is_active = true
    AND EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = social_links.profile_id
        AND p.username IS NOT NULL
        AND p.invite_only = false
    )
  );

-- A field-allowlisted profile payload for public and invitation-key visitors; never returns preview_token.
CREATE OR REPLACE FUNCTION public.read_profile_page(p_username text, p_token uuid DEFAULT NULL)
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT jsonb_build_object(
    'id', p.id,
    'user_id', p.user_id,
    'display_name', p.display_name,
    'username', p.username,
    'bio', p.bio,
    'avatar_url', p.avatar_url,
    'video_background_url', p.video_background_url,
    'music_url', p.music_url,
    'theme', p.theme,
    'created_at', p.created_at,
    'updated_at', p.updated_at,
    'onboarding_completed', p.onboarding_completed,
    'name_decoration', p.name_decoration,
    'avatar_decoration', p.avatar_decoration,
    'image_background_url', p.image_background_url,
    'use_video_audio', p.use_video_audio,
    'font_family', p.font_family,
    'font_color', p.font_color,
    'bio_font_color', p.bio_font_color,
    'custom_font_url', p.custom_font_url,
    'tier', p.tier,
    'link_card_style', p.link_card_style,
    'greeting_message', p.greeting_message,
    'greeting_enabled', p.greeting_enabled,
    'page_effect', p.page_effect,
    'is_suspended', p.is_suspended,
    'suspension_reason', p.suspension_reason,
    'linked_artist_id', p.linked_artist_id,
    'shop_banner_url', p.shop_banner_url,
    'shop_description', p.shop_description,
    'shop_accent_color', p.shop_accent_color,
    'shop_layout', p.shop_layout,
    'show_product_count', p.show_product_count,
    'show_featured_first', p.show_featured_first,
    'current_atelier_id', p.current_atelier_id,
    'invite_only', p.invite_only,
    'allow_search_indexing', p.allow_search_indexing,
    'hide_view_counts', p.hide_view_counts,
    'enquiries_enabled', p.enquiries_enabled,
    'enquiries_note', p.enquiries_note
  )
  FROM public.profiles p
  WHERE p.username = p_username
    AND (
      p.invite_only = false
      OR (p_token IS NOT NULL AND p.preview_token = p_token)
      OR (auth.uid() IS NOT NULL AND p.user_id = auth.uid())
    );
$$;
REVOKE ALL ON FUNCTION public.read_profile_page(text, uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.read_profile_page(text, uuid) TO anon, authenticated, service_role;

-- Publicly readable keys are invalidated when a page transitions to invitation-only.
CREATE OR REPLACE FUNCTION public.rotate_preview_token_on_private_profile()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.invite_only = true AND OLD.invite_only = false THEN
    NEW.preview_token := gen_random_uuid();
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER profiles_rotate_preview_token_on_private
  BEFORE UPDATE OF invite_only ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.rotate_preview_token_on_private_profile();