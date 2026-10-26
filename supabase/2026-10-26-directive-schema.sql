-- DRAFT (2026-10-26, owner's plan update): Directive LLC's SHARED Supabase project. NOT RUN.
-- Run in Supabase > SQL Editor once the owner says so; then Settings > API > Exposed schemas: add `directive`.
-- Never add triggers on auth.users. Every table has RLS. Names are prefixed or schema-scoped for Directive.

create schema if not exists directive;
grant usage on schema directive to service_role, authenticated;

-- 1. Move Directive's tables out of public (keeps data, policies and grants).
alter table if exists public.charter_applications set schema directive;
alter table if exists public.research_summaries set schema directive;
alter function if exists public.research_week_is_valid(jsonb) set schema directive;
revoke all on directive.charter_applications from anon, authenticated;
grant select, insert, update on directive.charter_applications to service_role;

-- 2. One membership list shared by every Directive LLC app (Directive, Stratum, Mainspring, Spool, Provisor).
create table if not exists public.app_memberships (
  user_id    uuid not null references auth.users(id) on delete cascade,
  app        text not null check (app in ('directive','stratum','mainspring','spool','provisor')),
  created_at timestamptz not null default now(),
  primary key (user_id, app)
);
alter table public.app_memberships enable row level security;
create policy "own memberships" on public.app_memberships for select to authenticated using (user_id = auth.uid());

-- 3. Directive's own profile row, created after sign-in by an idempotent RPC.
create table if not exists directive.profiles (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table directive.profiles enable row level security;
create policy "own directive profile" on directive.profiles for select to authenticated
  using (user_id = auth.uid() and exists (select 1 from public.app_memberships m where m.user_id = auth.uid() and m.app = 'directive'));

create or replace function directive.ensure_profile() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  insert into public.app_memberships (user_id, app) values (auth.uid(), 'directive') on conflict do nothing;
  insert into directive.profiles (user_id) values (auth.uid()) on conflict do nothing;
end $$;
revoke all on function directive.ensure_profile() from public, anon;
grant execute on function directive.ensure_profile() to authenticated;

-- 4. Delete Directive's data and membership only. Deleting the login itself (when no memberships remain, or
--    "delete everything") must be done server-side by an edge function `directive-delete-account` with the admin key.
create or replace function directive.delete_my_data() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  delete from directive.profiles where user_id = auth.uid();
  delete from public.app_memberships where user_id = auth.uid() and app = 'directive';
end $$;
revoke all on function directive.delete_my_data() from public, anon;
grant execute on function directive.delete_my_data() to authenticated;
