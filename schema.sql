-- One private plan per person. Already applied to the Supabase project "personal-apps".
create table public.wam_app_state (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  data jsonb not null check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 65536),
  updated_at timestamptz not null default now()
);
alter table public.wam_app_state enable row level security;
revoke all on public.wam_app_state from anon, authenticated;
grant select, insert, update on public.wam_app_state to authenticated;
create policy "Read own WAM plan" on public.wam_app_state for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "Insert own WAM plan" on public.wam_app_state for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "Update own WAM plan" on public.wam_app_state for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
