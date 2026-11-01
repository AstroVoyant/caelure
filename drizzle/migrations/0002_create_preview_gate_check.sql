create or replace function public.can_preview_profile(p_username text, p_token uuid default null)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (
      select not p.invite_only
         or (p_token is not null and p.preview_token = p_token)
         or (auth.uid() is not null and p.user_id = auth.uid())
      from public.profiles p
      where p.username = p_username
    ),
    false
  );
$$;

grant execute on function public.can_preview_profile(text, uuid) to anon, authenticated;