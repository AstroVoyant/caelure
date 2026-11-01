-- Invite-only pages: gate public link visibility behind the member's preview token.
-- The public select policy now excludes links belonging to invite-only profiles;
-- invited guests read links through the security-definer RPC with the token.

drop policy "Public links are viewable by everyone" on public.social_links;

create policy "Public links are viewable by everyone"
  on public.social_links
  for select
  to anon, authenticated
  using (
    is_active = true
    and not exists (
      select 1 from public.profiles p
      where p.id = social_links.profile_id
        and p.invite_only = true
    )
  );

-- Security-definer reader: public pages, token holders, and the owner themself.
create or replace function public.preview_profile_page(p_username text, p_token uuid default null)
returns setof public.social_links
language sql
stable
security definer
set search_path = public
as $$
  select l.*
  from public.social_links l
  join public.profiles p on p.id = l.profile_id
  where p.username = p_username
    and l.is_active
    and (
      p.invite_only = false
      or (p_token is not null and p.preview_token = p_token)
      or (auth.uid() is not null and p.user_id = auth.uid())
    )
  order by l.display_order asc;
$$;

grant execute on function public.preview_profile_page(text, uuid) to anon, authenticated;
grant select on public.profiles to anon;

comment on function public.preview_profile_page(text, uuid) IS
  'Reads the active links of a public profile; invite-only pages require the member''s preview_token.';