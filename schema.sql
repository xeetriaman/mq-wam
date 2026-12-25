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

-- Daily question counts for the teacher (functions/wam-teacher). Only the server can touch these.
create table public.wam_teacher_use (
  day date not null default (now() at time zone 'Australia/Sydney')::date,
  user_id uuid not null references auth.users (id) on delete cascade,
  n integer not null default 0,
  primary key (day, user_id)
);
alter table public.wam_teacher_use enable row level security;
revoke all on public.wam_teacher_use from public, anon, authenticated;
grant select, insert, update on public.wam_teacher_use to service_role;

-- Counts one question and says whether it is within the person's and the whole app's daily limit.
create function public.wam_teacher_take(uid uuid, per_person integer, everyone integer) returns boolean
language plpgsql security invoker set search_path = '' as $$
declare
  today date := (now() at time zone 'Australia/Sydney')::date;
  mine integer;
begin
  if (select coalesce(sum(u.n), 0) from public.wam_teacher_use u where u.day = today) >= everyone then return false; end if;
  insert into public.wam_teacher_use as u (day, user_id, n) values (today, uid, 1)
    on conflict (day, user_id) do update set n = u.n + 1 where u.n < per_person
    returning u.n into mine;
  return mine is not null;
end $$;
revoke all on function public.wam_teacher_take(uuid, integer, integer) from public, anon, authenticated;
grant execute on function public.wam_teacher_take(uuid, integer, integer) to service_role;
