-- Aplicada en proyecto familiar. No modifica tablas existentes.
create table if not exists public.study_final_training_events (
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 profile_id text not null check (profile_id in ('p1','p2')),
 event_id text not null check (length(event_id) between 1 and 120),
 block_id text not null check (length(block_id) between 1 and 80),
 item_id text not null check (length(item_id) between 1 and 80),
 occurred_at timestamptz not null,
 payload jsonb not null check (jsonb_typeof(payload)='object'),
 created_at timestamptz not null default now(),
 primary key(user_id,profile_id,event_id)
);
alter table public.study_final_training_events enable row level security;
revoke all on public.study_final_training_events from public, anon, authenticated;
grant select,insert on public.study_final_training_events to authenticated;
drop policy if exists "read own final training" on public.study_final_training_events;
create policy "read own final training" on public.study_final_training_events for select to authenticated using ((select auth.uid())=user_id);
drop policy if exists "insert own final training" on public.study_final_training_events;
create policy "insert own final training" on public.study_final_training_events for insert to authenticated with check ((select auth.uid())=user_id);
create index if not exists study_final_training_profile_time on public.study_final_training_events(user_id,profile_id,occurred_at,event_id);