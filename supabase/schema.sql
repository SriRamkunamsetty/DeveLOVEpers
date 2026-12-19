-- DeveLOVEpers database. Run once on a new Supabase project.
-- Every table has Row Level Security: the browser can only do what these rules allow.

create schema if not exists private;

-- ───────── tables ─────────

create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  email       text not null default '',
  full_name   text not null default '' check (char_length(full_name) <= 80),
  college     text not null default '' check (char_length(college) <= 120),
  branch      text not null default '' check (char_length(branch) <= 60),
  study_year  text not null default '' check (char_length(study_year) <= 20),
  goal_role   text check (char_length(goal_role) <= 60),
  role        text not null default 'student' check (role in ('student', 'admin')),
  blocked     boolean not null default false,
  theme       text not null default 'system' check (theme in ('system', 'light', 'dark')),
  last_route  text check (last_route is null or char_length(last_route) <= 120),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table public.courses (
  id          text primary key check (id ~ '^x-[a-z0-9]+(-[a-z0-9]+)*$' and char_length(id) <= 80),
  title       text not null check (char_length(title) between 1 and 80),
  category    text not null check (char_length(category) <= 30),
  level       text not null check (level in ('Beginner', 'Intermediate', 'Advanced')),
  hours       int  not null check (hours between 1 and 500),
  summary     text not null default '' check (char_length(summary) <= 160),
  lessons     jsonb not null check (jsonb_typeof(lessons) = 'array' and jsonb_array_length(lessons) between 1 and 60),
  published   boolean not null default true,
  created_by  uuid default auth.uid() references public.profiles (id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table public.progress (
  user_id     uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  course_id   text not null check (char_length(course_id) <= 80),
  done        int[] not null default '{}' check (cardinality(done) <= 200),
  updated_at  timestamptz not null default now(),
  primary key (user_id, course_id)
);

-- one row per student per day they studied (India time), used for streaks
create table public.activity (
  user_id  uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  day      date not null default ((now() at time zone 'Asia/Kolkata')::date),
  primary key (user_id, day)
);

create table public.notes (
  user_id     uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  course_id   text not null check (char_length(course_id) <= 80),
  lesson      int  not null check (lesson between 0 and 199),
  body        text not null check (char_length(body) between 1 and 2000),
  updated_at  timestamptz not null default now(),
  primary key (user_id, course_id, lesson)
);

-- Practice sets and quick-check quiz answers, synced across devices.
create table public.quiz_attempts (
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

-- Private code runner edits per lesson.
create table public.code_drafts (
  user_id     uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  course_id   text not null check (char_length(course_id) <= 80),
  lesson      int  not null check (lesson between 0 and 199),
  lang        text not null check (lang in ('html', 'js', 'python', 'sql')),
  code        text not null check (char_length(code) between 1 and 20000),
  updated_at  timestamptz not null default now(),
  primary key (user_id, course_id, lesson)
);

-- Persistent issued certificates with unique verification IDs.
create table public.certificates (
  user_id          uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  course_id        text not null check (char_length(course_id) <= 80),
  certificate_code text not null unique check (certificate_code ~ '^DLP-[A-Z0-9]{4}-[A-Z0-9]{4}$'),
  recipient_name   text not null check (char_length(recipient_name) between 1 and 80),
  course_title     text not null check (char_length(course_title) between 1 and 120),
  issued_at        timestamptz not null default now(),
  primary key (user_id, course_id)
);

create table public.announcements (
  id          bigint generated always as identity primary key,
  title       text not null check (char_length(title) between 1 and 120),
  body        text not null default '' check (char_length(body) <= 1000),
  created_at  timestamptz not null default now()
);

create table public.requests (
  id          bigint generated always as identity primary key,
  user_id     uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  kind        text not null check (kind in ('doubt', 'course')),
  message     text not null check (char_length(message) between 3 and 1000),
  reply       text check (char_length(reply) <= 1000),
  status      text not null default 'open' check (status in ('open', 'answered')),
  created_at  timestamptz not null default now(),
  replied_at  timestamptz
);

create index requests_user_idx on public.requests (user_id);
create index courses_created_by_idx on public.courses (created_by);
create index quiz_attempts_user_idx on public.quiz_attempts (user_id);
create index certificates_user_idx on public.certificates (user_id);

-- ───────── helper functions (not reachable from the API) ─────────

create function private.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles
                 where id = (select auth.uid()) and role = 'admin' and not blocked)
$$;

create function private.is_active() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()) and not blocked)
$$;

create function private.open_requests() returns bigint
language sql stable security definer set search_path = '' as $$
  select count(*) from public.requests where user_id = (select auth.uid()) and status = 'open'
$$;

-- every new account starts as a student; the role is never taken from the sign up form
create function private.new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, coalesce(new.email, ''), left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 80));
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function private.new_user();

create function private.guard_profile() returns trigger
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

create trigger guard_profile before update on public.profiles
  for each row execute function private.guard_profile();

create function private.touch() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end $$;

create trigger touch before update on public.profiles      for each row execute function private.touch();
create trigger touch before update on public.courses       for each row execute function private.touch();
create trigger touch before update on public.progress      for each row execute function private.touch();
create trigger touch before update on public.notes         for each row execute function private.touch();
create trigger touch before update on public.quiz_attempts for each row execute function private.touch();
create trigger touch before update on public.code_drafts   for each row execute function private.touch();

revoke all on all functions in schema private from public;
grant usage on schema private to authenticated;
grant execute on function private.is_admin(), private.is_active(), private.open_requests() to authenticated;

-- ───────── what each role may touch ─────────

revoke all on public.profiles, public.courses, public.progress, public.activity,
              public.notes, public.quiz_attempts, public.code_drafts, public.certificates,
              public.announcements, public.requests from anon, authenticated;

grant select on public.courses to anon;
grant select on public.profiles to authenticated;
-- "role" and "email" are not listed, so nobody can change them from the website
grant update (full_name, college, branch, study_year, goal_role, blocked, theme, last_route) on public.profiles to authenticated;
grant select, insert, update, delete on public.courses, public.progress, public.notes, public.quiz_attempts, public.code_drafts, public.certificates to authenticated;
grant select on public.activity to authenticated;
grant insert (user_id) on public.activity to authenticated;
grant select, insert, delete on public.announcements to authenticated;
grant select, delete on public.requests to authenticated;
grant insert (kind, message) on public.requests to authenticated;
grant update (reply, status, replied_at) on public.requests to authenticated;

alter table public.profiles      enable row level security;
alter table public.courses       enable row level security;
alter table public.progress      enable row level security;
alter table public.activity      enable row level security;
alter table public.notes         enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.code_drafts   enable row level security;
alter table public.certificates  enable row level security;
alter table public.announcements enable row level security;
alter table public.requests      enable row level security;

create policy "read own profile, admin reads all" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select private.is_admin()));
create policy "update own profile, admin updates all" on public.profiles for update to authenticated
  using (id = (select auth.uid()) or (select private.is_admin()))
  with check (id = (select auth.uid()) or (select private.is_admin()));

create policy "visitors read published courses" on public.courses for select to anon
  using (published);
create policy "students read published, admin reads all" on public.courses for select to authenticated
  using (published or (select private.is_admin()));
create policy "admin adds courses" on public.courses for insert to authenticated
  with check ((select private.is_admin()));
create policy "admin edits courses" on public.courses for update to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin deletes courses" on public.courses for delete to authenticated
  using ((select private.is_admin()));

create policy "read own progress, admin reads all" on public.progress for select to authenticated
  using (user_id = (select auth.uid()) or (select private.is_admin()));
create policy "save own progress" on public.progress for insert to authenticated
  with check (user_id = (select auth.uid()) and (select private.is_active()));
create policy "change own progress" on public.progress for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()) and (select private.is_active()));
create policy "remove own progress" on public.progress for delete to authenticated
  using (user_id = (select auth.uid()));

create policy "read own activity, admin reads all" on public.activity for select to authenticated
  using (user_id = (select auth.uid()) or (select private.is_admin()));
create policy "mark own activity" on public.activity for insert to authenticated
  with check (user_id = (select auth.uid()) and (select private.is_active()));

-- notes are private: even the admin cannot read them
create policy "read own notes" on public.notes for select to authenticated
  using (user_id = (select auth.uid()));
create policy "add own notes" on public.notes for insert to authenticated
  with check (user_id = (select auth.uid()) and (select private.is_active()));
create policy "edit own notes" on public.notes for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()) and (select private.is_active()));
create policy "delete own notes" on public.notes for delete to authenticated
  using (user_id = (select auth.uid()));

create policy "read own quiz attempts, admin reads all" on public.quiz_attempts for select to authenticated
  using (user_id = (select auth.uid()) or (select private.is_admin()));
create policy "save own quiz attempts" on public.quiz_attempts for insert to authenticated
  with check (user_id = (select auth.uid()) and (select private.is_active()));
create policy "update own quiz attempts" on public.quiz_attempts for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()) and (select private.is_active()));
create policy "delete own quiz attempts" on public.quiz_attempts for delete to authenticated
  using (user_id = (select auth.uid()));

-- code drafts are private: even the admin cannot read them
create policy "read own code drafts" on public.code_drafts for select to authenticated
  using (user_id = (select auth.uid()));
create policy "save own code drafts" on public.code_drafts for insert to authenticated
  with check (user_id = (select auth.uid()) and (select private.is_active()));
create policy "update own code drafts" on public.code_drafts for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()) and (select private.is_active()));
create policy "delete own code drafts" on public.code_drafts for delete to authenticated
  using (user_id = (select auth.uid()));

create policy "read own certificates, admin reads all" on public.certificates for select to authenticated
  using (user_id = (select auth.uid()) or (select private.is_admin()));
create policy "issue own certificate" on public.certificates for insert to authenticated
  with check (user_id = (select auth.uid()) and (select private.is_active()));
create policy "update own certificate name" on public.certificates for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()) and (select private.is_active()));
create policy "delete own certificate" on public.certificates for delete to authenticated
  using (user_id = (select auth.uid()) or (select private.is_admin()));

create policy "logged in users read announcements" on public.announcements for select to authenticated
  using (true);
create policy "admin posts announcements" on public.announcements for insert to authenticated
  with check ((select private.is_admin()));
create policy "admin deletes announcements" on public.announcements for delete to authenticated
  using ((select private.is_admin()));

create policy "read own requests, admin reads all" on public.requests for select to authenticated
  using (user_id = (select auth.uid()) or (select private.is_admin()));
create policy "ask a question" on public.requests for insert to authenticated
  with check (user_id = (select auth.uid()) and (select private.is_active())
              and (select private.open_requests()) < 10);
create policy "admin replies" on public.requests for update to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "delete own request or admin" on public.requests for delete to authenticated
  using (user_id = (select auth.uid()) or (select private.is_admin()));

-- ───────── admin summaries (they obey the rules above) ─────────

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

create function public.admin_stats() returns jsonb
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

-- ───────── live updates ─────────

alter publication supabase_realtime add table
  public.profiles, public.courses, public.progress, public.activity,
  public.quiz_attempts, public.code_drafts, public.certificates,
  public.announcements, public.requests;
