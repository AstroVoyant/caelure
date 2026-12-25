ALTER TABLE public.orders ADD COLUMN product_name text, ADD COLUMN seller_name text;
ALTER TABLE public.orders ALTER COLUMN seller_profile_id DROP NOT NULL;
ALTER TABLE public.orders ALTER COLUMN product_id DROP NOT NULL;
ALTER TABLE public.orders DROP CONSTRAINT orders_seller_profile_id_fkey;
ALTER TABLE public.orders ADD CONSTRAINT orders_seller_profile_id_fkey FOREIGN KEY (seller_profile_id) REFERENCES public.profiles(id) ON DELETE SET NULL;
ALTER TABLE public.orders DROP CONSTRAINT orders_product_id_fkey;
ALTER TABLE public.orders ADD CONSTRAINT orders_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS orders_seller_profile_id_idx ON public.orders (seller_profile_id);
CREATE INDEX IF NOT EXISTS orders_product_id_idx ON public.orders (product_id);

CREATE OR REPLACE FUNCTION public.prepare_account_deletion(_user_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  _profile_id uuid;
BEGIN
  IF public.is_moderator_or_owner(_user_id) THEN
    RAISE EXCEPTION 'STAFF_ACCOUNT';
  END IF;

  SELECT id INTO _profile_id FROM public.profiles WHERE user_id = _user_id;

  -- Keep order history readable once the page and its products are gone.
  IF _profile_id IS NOT NULL THEN
    UPDATE public.orders o
      SET product_name = COALESCE(o.product_name, (SELECT pr.name FROM public.products pr WHERE pr.id = o.product_id)),
          seller_name = COALESCE(o.seller_name, (SELECT p.display_name FROM public.profiles p WHERE p.id = o.seller_profile_id))
      WHERE o.seller_profile_id = _profile_id;
  END IF;

  -- Subscriptions this member bought: earnings rows stay, without the link.
  UPDATE public.artist_earnings e SET subscription_id = NULL
    WHERE e.subscription_id IN (
      SELECT s.id FROM public.artist_subscriptions s
      WHERE s.user_id = _user_id OR (_profile_id IS NOT NULL AND s.profile_id = _profile_id)
    );
  DELETE FROM public.artist_subscriptions s
    WHERE s.user_id = _user_id OR (_profile_id IS NOT NULL AND s.profile_id = _profile_id);

  -- The member's artist listing: detached and anonymised, so other members' payment records stay valid.
  UPDATE public.profiles SET linked_artist_id = NULL
    WHERE linked_artist_id IN (
      SELECT a.id FROM public.artists a
      WHERE a.user_id = _user_id OR (_profile_id IS NOT NULL AND a.profile_id = _profile_id)
    );
  UPDATE public.artists a
    SET user_id = NULL, profile_id = NULL, is_active = false,
        artist_name = 'Former artist', bio = NULL, avatar_url = NULL, payment_link = NULL
    WHERE a.user_id = _user_id OR (_profile_id IS NOT NULL AND a.profile_id = _profile_id);

  DELETE FROM public.music_library WHERE uploaded_by = _user_id;
  DELETE FROM public.guestbook_entries WHERE author_user_id = _user_id;
  DELETE FROM public.artist_applications WHERE user_id = _user_id;
  DELETE FROM public.tier_upgrade_requests WHERE user_id = _user_id;
  DELETE FROM public.discount_redemptions WHERE user_id = _user_id;
  DELETE FROM public.copyright_confirmations WHERE user_id = _user_id;

  IF _profile_id IS NOT NULL THEN
    DELETE FROM public.battle_votes WHERE voted_for = _profile_id;
    DELETE FROM public.profiles WHERE id = _profile_id;
  END IF;
  DELETE FROM public.battle_votes WHERE voter_identifier = _user_id::text;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.prepare_account_deletion(uuid) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.prepare_account_deletion(uuid) TO service_role;