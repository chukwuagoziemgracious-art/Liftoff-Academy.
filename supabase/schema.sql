-- LiftOff Academy — Portable PostgreSQL / Supabase Schema (Extended Upgrade)
-- Run this SQL in your Supabase SQL Editor when connecting a Supabase project.

create extension if not exists "pgcrypto";

-- 1. Platform Configuration
create table if not exists public.app_settings (
  id text primary key default 'default',
  whatsapp_group_link text not null default 'https://chat.whatsapp.com/PLACEHOLDER-GROUP-LINK',
  admin_whatsapp_number text not null default 'PLACEHOLDER_ADMIN_NUMBER',
  academy_tagline text not null default 'You don’t have to be great to start, but you have to start to be great.',
  jamb_exam_date text,
  ai_tutor_enabled boolean not null default false,
  cooperative_tutorials_enabled boolean not null default true,
  mock_closing_policy text not null default 'auto_submit_saved',
  updated_at timestamptz not null default now()
);

-- 2. Access Codes
create table if not exists public.access_codes (
  id uuid primary key default gen_random_uuid(),
  code_hash text not null unique,
  code_preview text not null,
  label text not null default 'JAMB Cohort Access',
  max_uses integer not null default 1 check (max_uses > 0),
  uses_count integer not null default 0 check (uses_count >= 0),
  expires_at timestamptz,
  is_active boolean not null default true,
  created_by uuid,
  created_at timestamptz not null default now()
);

-- 3. User Profiles (Students & Administrators)
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null unique,
  phone text not null,
  password_hash text not null,
  role text not null default 'student' check (role in ('student', 'admin')),
  access_code_id uuid references public.access_codes(id) on delete set null,
  selected_subject_ids jsonb not null default '[]'::jsonb,
  subjects_locked boolean not null default false,
  pending_subject_change jsonb,
  available_reading_minutes integer not null default 180,
  preferred_reading_times jsonb not null default '["16:00","20:30"]'::jsonb,
  notifications_enabled boolean not null default false,
  recovery_code_hash text,
  recovery_expires_at timestamptz,
  created_at timestamptz not null default now()
);

-- 4. Subjects
create table if not exists public.subjects (
  id text primary key,
  slug text not null unique,
  name text not null,
  description text not null,
  accent_color text not null default 'emerald',
  is_core_compulsory boolean not null default false,
  sort_order integer not null default 0
);

-- 5. Lessons & Materials
create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  subject_id text not null references public.subjects(id) on delete cascade,
  topic text not null,
  title text not null,
  summary text not null,
  content text not null,
  material_title text,
  material_url text,
  duration_minutes integer not null default 20,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

-- 6. Structured JAMB Syllabus & Progress
create table if not exists public.syllabus_topics (
  id uuid primary key default gen_random_uuid(),
  subject_id text not null references public.subjects(id) on delete cascade,
  section text not null,
  title text not null,
  subtopics_json jsonb not null default '[]'::jsonb,
  objectives_json jsonb not null default '[]'::jsonb,
  recommended_minutes integer not null default 45,
  sort_order integer not null default 0,
  is_official_verified boolean not null default false
);

create table if not exists public.syllabus_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  topic_id uuid not null references public.syllabus_topics(id) on delete cascade,
  completed_at timestamptz not null default now(),
  unique (user_id, topic_id)
);

-- 7. Reading Timer Logs (Server-Verified)
create table if not exists public.reading_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  subject_id text not null references public.subjects(id) on delete cascade,
  started_at timestamptz not null,
  paused_at timestamptz,
  accumulated_seconds integer not null default 0,
  is_completed boolean not null default false,
  ended_at timestamptz,
  date_key text not null
);

-- 8. Quizzes & CBT
create table if not exists public.quizzes (
  id uuid primary key default gen_random_uuid(),
  subject_id text not null references public.subjects(id) on delete cascade,
  title text not null,
  description text not null,
  duration_minutes integer not null default 15,
  is_cbt boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  question_text text not null,
  options_json jsonb not null,
  correct_index integer not null check (correct_index between 0 and 3),
  explanation text not null,
  sort_order integer not null default 0
);

create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  score integer not null,
  total_questions integer not null,
  answers_json jsonb not null,
  completed_at timestamptz not null default now()
);

-- 9. Community Channels & Messages
create table if not exists public.community_channels (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null,
  subject_id text references public.subjects(id) on delete set null,
  is_general boolean not null default false
);

create table if not exists public.community_messages (
  id uuid primary key default gen_random_uuid(),
  channel_id uuid not null references public.community_channels(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  author_name text not null,
  author_role text not null default 'student',
  content text not null,
  is_pinned boolean not null default false,
  created_at timestamptz not null default now()
);

-- 10. Cooperative Tutorials, Daily Assignments, Weekly Mock Exams, Bible Passages, Notifications
create table if not exists public.app_documents (
  key text primary key,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  author_name text not null,
  created_at timestamptz not null default now()
);

-- Enable RLS
alter table public.app_settings enable row level security;
alter table public.access_codes enable row level security;
alter table public.profiles enable row level security;
alter table public.subjects enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.syllabus_topics enable row level security;
alter table public.syllabus_progress enable row level security;
alter table public.reading_sessions enable row level security;
alter table public.quizzes enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.community_channels enable row level security;
alter table public.community_messages enable row level security;
alter table public.app_documents enable row level security;
alter table public.announcements enable row level security;

create policy "Public read non-sensitive app settings"
  on public.app_settings for select using (true);

create policy "Authenticated users read subjects"
  on public.subjects for select to authenticated using (true);

create policy "Authenticated users read lessons"
  on public.lessons for select to authenticated using (true);

create policy "Authenticated users read syllabus"
  on public.syllabus_topics for select to authenticated using (true);

create policy "Users manage own reading sessions"
  on public.reading_sessions for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own syllabus progress"
  on public.syllabus_progress for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own lesson progress"
  on public.lesson_progress for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own quiz attempts"
  on public.quiz_attempts for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);


-- Backend integrity hardening: indexes and explicit client-role denials.
create index if not exists idx_community_channels_subject_id on public.community_channels(subject_id);
create index if not exists idx_community_messages_channel_id on public.community_messages(channel_id);
create index if not exists idx_community_messages_user_id on public.community_messages(user_id);
create index if not exists idx_lesson_progress_lesson_id on public.lesson_progress(lesson_id);
create index if not exists idx_lessons_subject_id on public.lessons(subject_id);
create index if not exists idx_profiles_access_code_id on public.profiles(access_code_id);
create index if not exists idx_quiz_attempts_quiz_id on public.quiz_attempts(quiz_id);
create index if not exists idx_quiz_attempts_user_id on public.quiz_attempts(user_id);
create index if not exists idx_quiz_questions_quiz_id on public.quiz_questions(quiz_id);
create index if not exists idx_quizzes_subject_id on public.quizzes(subject_id);
create index if not exists idx_reading_sessions_subject_id on public.reading_sessions(subject_id);
create index if not exists idx_reading_sessions_user_id on public.reading_sessions(user_id);
create index if not exists idx_syllabus_progress_topic_id on public.syllabus_progress(topic_id);
create index if not exists idx_syllabus_topics_subject_id on public.syllabus_topics(subject_id);

-- Backend-managed/sensitive tables must never be accessed directly by public client roles.
drop policy if exists "Deny direct client access" on public.access_codes;
create policy "Deny direct client access" on public.access_codes for all to anon, authenticated using (false) with check (false);
revoke all on table public.access_codes from anon, authenticated;
drop policy if exists "Deny direct client access" on public.announcements;
create policy "Deny direct client access" on public.announcements for all to anon, authenticated using (false) with check (false);
revoke all on table public.announcements from anon, authenticated;
drop policy if exists "Deny direct client access" on public.app_documents;
create policy "Deny direct client access" on public.app_documents for all to anon, authenticated using (false) with check (false);
revoke all on table public.app_documents from anon, authenticated;
drop policy if exists "Deny direct client access" on public.community_channels;
create policy "Deny direct client access" on public.community_channels for all to anon, authenticated using (false) with check (false);
revoke all on table public.community_channels from anon, authenticated;
drop policy if exists "Deny direct client access" on public.community_messages;
create policy "Deny direct client access" on public.community_messages for all to anon, authenticated using (false) with check (false);
revoke all on table public.community_messages from anon, authenticated;
drop policy if exists "Deny direct client access" on public.profiles;
create policy "Deny direct client access" on public.profiles for all to anon, authenticated using (false) with check (false);
revoke all on table public.profiles from anon, authenticated;
drop policy if exists "Deny direct client access" on public.quiz_questions;
create policy "Deny direct client access" on public.quiz_questions for all to anon, authenticated using (false) with check (false);
revoke all on table public.quiz_questions from anon, authenticated;
drop policy if exists "Deny direct client access" on public.quizzes;
create policy "Deny direct client access" on public.quizzes for all to anon, authenticated using (false) with check (false);
revoke all on table public.quizzes from anon, authenticated;

-- Evaluate auth.uid() once per statement rather than once per row.
drop policy if exists "Users manage own reading sessions" on public.reading_sessions;
create policy "Users manage own reading sessions" on public.reading_sessions for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "Users manage own syllabus progress" on public.syllabus_progress;
create policy "Users manage own syllabus progress" on public.syllabus_progress for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "Users manage own lesson progress" on public.lesson_progress;
create policy "Users manage own lesson progress" on public.lesson_progress for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "Users manage own quiz attempts" on public.quiz_attempts;
create policy "Users manage own quiz attempts" on public.quiz_attempts for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
