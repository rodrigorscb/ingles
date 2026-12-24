-- Daily heartbeat so the free Supabase project is not paused for inactivity.
-- The Vercel cron (/api/keepalive) calls public.keepalive() through PostgREST.
-- Safe additive migration: one single-row table and one function.

create table if not exists public.keepalive_heartbeat (
  id smallint primary key default 1 check (id = 1),
  pinged_at timestamptz not null default now(),
  ping_count bigint not null default 0
);

alter table public.keepalive_heartbeat enable row level security;
-- No policies: the table is only touched by the security definer function below.
revoke all on public.keepalive_heartbeat from anon, authenticated;

create or replace function public.keepalive()
returns timestamptz
language sql
security definer
set search_path = ''
as $$
  insert into public.keepalive_heartbeat (id, pinged_at, ping_count)
  values (1, now(), 1)
  on conflict (id) do update
    set pinged_at = now(), ping_count = public.keepalive_heartbeat.ping_count + 1
  returning pinged_at;
$$;

revoke all on function public.keepalive() from public;
grant execute on function public.keepalive() to anon, authenticated;
