-- Performance: index every foreign-key column reported by Supabase advisors.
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

-- Explicitly deny direct client access to sensitive/backend-managed tables.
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

-- Optimize auth.uid() evaluation for each affected row.
drop policy if exists "Users manage own reading sessions" on public.reading_sessions;
create policy "Users manage own reading sessions" on public.reading_sessions for all to authenticated
using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "Users manage own syllabus progress" on public.syllabus_progress;
create policy "Users manage own syllabus progress" on public.syllabus_progress for all to authenticated
using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "Users manage own lesson progress" on public.lesson_progress;
create policy "Users manage own lesson progress" on public.lesson_progress for all to authenticated
using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "Users manage own quiz attempts" on public.quiz_attempts;
create policy "Users manage own quiz attempts" on public.quiz_attempts for all to authenticated
using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
