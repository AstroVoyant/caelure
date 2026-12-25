-- membership_applications
DROP POLICY "Anyone can submit a membership application" ON public.membership_applications;
CREATE POLICY "Anyone can submit a pending membership application"
ON public.membership_applications FOR INSERT TO anon, authenticated
WITH CHECK (
  status = 'pending'
  AND reviewed_by IS NULL AND reviewed_at IS NULL AND review_notes IS NULL
  AND char_length(btrim(full_name)) BETWEEN 2 AND 120
  AND char_length(email) <= 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(btrim(why_join)) BETWEEN 40 AND 2000
  AND coalesce(char_length(occupation), 0) <= 160
  AND coalesce(char_length(location), 0) <= 160
  AND coalesce(char_length(instagram_handle), 0) <= 80
  AND coalesce(char_length(portfolio_url), 0) <= 300
);

-- orders
DROP POLICY "Anyone can create orders" ON public.orders;
CREATE POLICY "Anyone can place a pending order for an active product"
ON public.orders FOR INSERT TO anon, authenticated
WITH CHECK (
  status = 'pending'
  AND notes IS NULL
  AND char_length(buyer_email) <= 255 AND buyer_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND coalesce(char_length(buyer_name), 0) <= 200
  AND coalesce(char_length(payment_intent_id), 0) <= 200
  AND EXISTS (
    SELECT 1 FROM public.products pr
    WHERE pr.id = orders.product_id
      AND pr.is_active = true
      AND pr.profile_id = orders.seller_profile_id
      AND pr.price = orders.amount
      AND pr.currency = orders.currency
  )
);

-- reports
DROP POLICY "Anyone can submit reports" ON public.reports;
CREATE POLICY "Anyone can submit a pending report"
ON public.reports FOR INSERT TO anon, authenticated
WITH CHECK (
  status = 'pending'
  AND resolved_at IS NULL AND resolution_notes IS NULL
  AND char_length(btrim(reason)) BETWEEN 1 AND 200
  AND char_length(reporter_email) <= 255 AND reporter_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND coalesce(char_length(description), 0) <= 4000
);

-- copyright_takedowns
DROP POLICY "Anyone can submit takedown requests" ON public.copyright_takedowns;
CREATE POLICY "Anyone can submit a pending takedown request"
ON public.copyright_takedowns FOR INSERT TO anon, authenticated
WITH CHECK (
  status = 'pending'
  AND resolved_at IS NULL AND resolved_by IS NULL AND resolution_notes IS NULL
  AND report_id IS NULL
  AND char_length(btrim(claimant_name)) BETWEEN 1 AND 200
  AND char_length(claimant_email) <= 255 AND claimant_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(btrim(music_url)) BETWEEN 1 AND 2000
  AND coalesce(char_length(original_work_url), 0) <= 2000
  AND coalesce(char_length(description), 0) <= 4000
);

-- profile_views
DROP POLICY "Anyone can insert profile views" ON public.profile_views;
CREATE POLICY "Anyone can record a current profile view"
ON public.profile_views FOR INSERT TO anon, authenticated
WITH CHECK (
  viewed_at BETWEEN now() - interval '5 minutes' AND now() + interval '5 minutes'
  AND coalesce(char_length(user_agent), 0) <= 1000
  AND coalesce(char_length(referrer), 0) <= 2000
);

-- link_clicks
DROP POLICY "Anyone can insert link clicks" ON public.link_clicks;
CREATE POLICY "Anyone can record a current link click"
ON public.link_clicks FOR INSERT TO anon, authenticated
WITH CHECK (
  clicked_at BETWEEN now() - interval '5 minutes' AND now() + interval '5 minutes'
  AND coalesce(char_length(user_agent), 0) <= 1000
  AND coalesce(char_length(referrer), 0) <= 2000
);

-- battle_votes
DROP POLICY "Anyone can insert votes" ON public.battle_votes;
DROP POLICY "Anyone can view votes" ON public.battle_votes;
CREATE POLICY "Voters can vote once in a running battle"
ON public.battle_votes FOR INSERT TO anon, authenticated
WITH CHECK (
  (
    voter_identifier ~ '^anon_[0-9a-fA-F-]{36}$'
    OR voter_identifier = ((select auth.uid()))::text
  )
  AND EXISTS (
    SELECT 1 FROM public.profile_battles b
    WHERE b.id = battle_votes.battle_id
      AND b.status = 'active'
      AND b.ends_at > now()
      AND battle_votes.voted_for IN (b.profile_a_id, b.profile_b_id)
  )
);
CREATE POLICY "Members see own votes, moderators see all"
ON public.battle_votes FOR SELECT TO authenticated
USING (
  voter_identifier = ((select auth.uid()))::text
  OR (select public.is_moderator_or_owner((select auth.uid())))
);

CREATE OR REPLACE FUNCTION public.get_my_battle_vote(p_battle_id uuid, p_voter_identifier text)
RETURNS uuid
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT v.voted_for
  FROM public.battle_votes v
  WHERE v.battle_id = p_battle_id
    AND v.voter_identifier = p_voter_identifier
    AND (
      p_voter_identifier ~ '^anon_[0-9a-fA-F-]{36}$'
      OR p_voter_identifier = (auth.uid())::text
    )
  LIMIT 1;
$$;
REVOKE EXECUTE ON FUNCTION public.get_my_battle_vote(uuid, text) FROM public;
GRANT EXECUTE ON FUNCTION public.get_my_battle_vote(uuid, text) TO anon, authenticated, service_role;

-- user_roles
DROP POLICY "Anyone can view roles" ON public.user_roles;
CREATE POLICY "Members see own roles, moderators see all"
ON public.user_roles FOR SELECT TO authenticated
USING (
  user_id = (select auth.uid())
  OR (select public.is_moderator_or_owner((select auth.uid())))
);

-- profile_templates
DROP POLICY "Anyone can view public templates" ON public.profile_templates;
CREATE POLICY "Public templates and own templates are viewable"
ON public.profile_templates FOR SELECT TO anon, authenticated
USING (
  is_public = true
  OR EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = profile_templates.profile_id AND p.user_id = (select auth.uid())
  )
);

-- legal_pages
DROP POLICY "Anyone can view legal pages" ON public.legal_pages;
CREATE POLICY "Anyone can view legal pages that have content"
ON public.legal_pages FOR SELECT TO anon, authenticated
USING (char_length(btrim(content)) > 0);