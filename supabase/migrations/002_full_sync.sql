-- DeveLOVEpers migration 002: deep Supabase persistence for all app data.
-- Safe to run on an existing project that already has supabase/schema.sql applied.
-- Idempotent where possible so re-running does not break existing tables or data.

-- ───────── profile preferences & resume state ─────────

alter table public.profiles
  add column if not exists theme text not null default 'system',
  add column if not exists last_route text,
  add column if not exists updated_at timestamptz not null default now();

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'profiles_theme_check' and conrelid = 'public.profiles'::regclass
  ) then
    alter table public.profiles
      add constraint profiles_theme_check check (theme in ('system', 'light', 'dark'));
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'profiles_last_route_len_check' and conrelid = 'public.profiles'::regclass
  ) then
    alter table public.profiles
      add constraint profiles_last_route_len_check check (last_route is null or char_length(last_route) <= 120);
  end if;
end $$;

create or replace function private.guard_profile() returns trigger
language plpgsql set search_path = '' as $$
begin
  if auth.uid() is not null then
    if old.id <> auth.uid() and
       (new.full_name, new.college, new.branch, new.study_year, new.goal_role, new.theme, new.last_route)
       is distinct from (old.full_name, old.college, old.branch, old.study_year, old.goal_role, old.theme, old.last_route) then
      raise exception 'You can only edit your own details';
    end if;
    if new.blocked is distinct from old.blocked and (not private.is_admin() or old.role = 'admin') then
      raise exception 'Only an admin can pause a student';
    end if;
  end if;
  return new;
end $$;

drop trigger if exists touch on public.profiles;
create trigger touch before update on public.profiles
  for each row execute function private.touch();

-- Keep "role" and "email" non-updatable from the client.
grant update (full_name, college, branch, study_year, goal_role, blocked, theme, last_route)
  on public.profiles to authenticated;

-- ───────── quiz_attempts (Practice sets + Quick check quizzes) ─────────

create table if not exists public.quiz_attempts (
  user_id        uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  course_id      text not null check (char_length(course_id) <= 80),
  quiz_kind      text not null default 'practice' check (quiz_kind in ('practice', 'quick')),
  answers        jsonb not null default '{}'::jsonb
                   check (jsonb_typeof(answers) = 'object' and char_length(answers::text) <= 20000),
  answered_count int not null default 0 check (answered_count between 0 and 500),
  correct_count  int not null default 0 check (correct_count between 0 and 500 and correct_count <= answered_count),
  updated_at     timestamptz not null default now(),
  primary key (user_id, course_id, quiz_kind)
);

drop trigger if exists touch on public.quiz_attempts;
create trigger touch before update on public.quiz_attempts
  for each row execute function private.touch();

revoke all on public.quiz_attempts from anon, authenticated;
grant select, insert, update, delete on public.quiz_attempts to authenticated;
alter table public.quiz_attempts enable row level security;

drop policy if exists "read own quiz attempts, admin reads all" on public.quiz_attempts;
drop policy if exists "save own quiz attempts" on public.quiz_attempts;
drop policy if exists "update own quiz attempts" on public.quiz_attempts;
drop policy if exists "delete own quiz attempts" on public.quiz_attempts;

create policy "read own quiz attempts, admin reads all" on public.quiz_attempts for select to authenticated
  using (user_id = (select auth.uid()) or (select private.is_admin()));
create policy "save own quiz attempts" on public.quiz_attempts for insert to authenticated
  with check (user_id = (select auth.uid()) and (select private.is_active()));
create policy "update own quiz attempts" on public.quiz_attempts for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()) and (select private.is_active()));
create policy "delete own quiz attempts" on public.quiz_attempts for delete to authenticated
  using (user_id = (select auth.uid()));

-- ───────── code_drafts (private in-browser runner edits per lesson) ─────────

create table if not exists public.code_drafts (
  user_id     uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  course_id   text not null check (char_length(course_id) <= 80),
  lesson      int  not null check (lesson between 0 and 199),
  lang        text not null check (lang in ('html', 'js', 'python', 'sql')),
  code        text not null check (char_length(code) between 1 and 20000),
  updated_at  timestamptz not null default now(),
  primary key (user_id, course_id, lesson)
);

drop trigger if exists touch on public.code_drafts;
create trigger touch before update on public.code_drafts
  for each row execute function private.touch();

revoke all on public.code_drafts from anon, authenticated;
grant select, insert, update, delete on public.code_drafts to authenticated;
alter table public.code_drafts enable row level security;

drop policy if exists "read own code drafts" on public.code_drafts;
drop policy if exists "save own code drafts" on public.code_drafts;
drop policy if exists "update own code drafts" on public.code_drafts;
drop policy if exists "delete own code drafts" on public.code_drafts;

-- code drafts are private, like notes: even the admin cannot read them
create policy "read own code drafts" on public.code_drafts for select to authenticated
  using (user_id = (select auth.uid()));
create policy "save own code drafts" on public.code_drafts for insert to authenticated
  with check (user_id = (select auth.uid()) and (select private.is_active()));
create policy "update own code drafts" on public.code_drafts for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()) and (select private.is_active()));
create policy "delete own code drafts" on public.code_drafts for delete to authenticated
  using (user_id = (select auth.uid()));

-- ───────── certificates (persistent issued certificates & verification IDs) ─────────

create table if not exists public.certificates (
  user_id          uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  course_id        text not null check (char_length(course_id) <= 80),
  certificate_code text not null unique check (certificate_code ~ '^DLP-[A-Z0-9]{4}-[A-Z0-9]{4}$'),
  recipient_name   text not null check (char_length(recipient_name) between 1 and 80),
  course_title     text not null check (char_length(course_title) between 1 and 120),
  issued_at        timestamptz not null default now(),
  primary key (user_id, course_id)
);

revoke all on public.certificates from anon, authenticated;
grant select, insert, update, delete on public.certificates to authenticated;
alter table public.certificates enable row level security;

drop policy if exists "read own certificates, admin reads all" on public.certificates;
drop policy if exists "issue own certificate" on public.certificates;
drop policy if exists "update own certificate name" on public.certificates;
drop policy if exists "delete own certificate" on public.certificates;

create policy "read own certificates, admin reads all" on public.certificates for select to authenticated
  using (user_id = (select auth.uid()) or (select private.is_admin()));
create policy "issue own certificate" on public.certificates for insert to authenticated
  with check (user_id = (select auth.uid()) and (select private.is_active()));
create policy "update own certificate name" on public.certificates for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()) and (select private.is_active()));
create policy "delete own certificate" on public.certificates for delete to authenticated
  using (user_id = (select auth.uid()) or (select private.is_admin()));

-- ───────── indexes for dashboard joins ─────────

create index if not exists quiz_attempts_user_idx on public.quiz_attempts (user_id);
create index if not exists certificates_user_idx on public.certificates (user_id);

-- ───────── updated admin summaries (security invoker) ─────────

drop view if exists public.student_overview;
create view public.student_overview with (security_invoker = on) as
  select p.id, p.email, p.full_name, p.college, p.branch, p.study_year, p.goal_role,
         p.role, p.blocked, p.created_at,
         coalesce((select sum(cardinality(g.done)) from public.progress g where g.user_id = p.id), 0)::int as lessons_done,
         (select count(*) from public.progress g where g.user_id = p.id)::int as courses_started,
         (select max(a.day) from public.activity a where a.user_id = p.id) as last_active,
         coalesce((select sum(q.answered_count) from public.quiz_attempts q where q.user_id = p.id), 0)::int as quiz_answered,
         coalesce((select sum(q.correct_count) from public.quiz_attempts q where q.user_id = p.id), 0)::int as quiz_correct,
         (select count(*) from public.certificates c where c.user_id = p.id)::int as certificates_count
  from public.profiles p;

revoke all on public.student_overview from anon, authenticated;
grant select on public.student_overview to authenticated;

create or replace function public.admin_stats() returns jsonb
language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'students',            (select count(*) from public.profiles where role = 'student'),
    'active_today',        (select count(*) from public.activity where day = (now() at time zone 'Asia/Kolkata')::date),
    'lessons_done',        (select coalesce(sum(cardinality(done)), 0) from public.progress),
    'open_requests',       (select count(*) from public.requests where status = 'open'),
    'quiz_answered',       (select coalesce(sum(answered_count), 0) from public.quiz_attempts),
    'quiz_correct',        (select coalesce(sum(correct_count), 0) from public.quiz_attempts),
    'certificates_issued', (select count(*) from public.certificates),
    'top_courses',         (select coalesce(jsonb_agg(t), '[]'::jsonb) from (
                              select course_id as id, count(*) as total from public.progress
                              group by course_id order by total desc, course_id limit 6) t),
    'top_goals',           (select coalesce(jsonb_agg(t), '[]'::jsonb) from (
                              select goal_role as id, count(*) as total from public.profiles
                              where goal_role is not null and goal_role <> ''
                              group by goal_role order by total desc, goal_role limit 6) t)
  )
$$;

revoke execute on function public.admin_stats() from public, anon;
grant execute on function public.admin_stats() to authenticated;

-- ───────── realtime publication ─────────

do $$
declare
  t text;
begin
  foreach t in array array['quiz_attempts', 'code_drafts', 'certificates'] loop
    if not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = t
    ) then
      execute format('alter publication supabase_realtime add table public.%I', t);
    end if;
  end loop;
end $$;
