-- Jan 2027 growth bundle: allow the new anonymous event names.
--   page_view  : a guide, Bug library or info page was opened (qt-track.js)
--   reminder   : "Remind me daily" or a channel button was tapped
--   level_pick : Beginner/Expert choice (sent since Dec 2026 but refused by the old list)
-- Run once in the Supabase SQL editor. Safe to run again.
alter table public.analytics_events drop constraint if exists analytics_events_event_check;
alter table public.analytics_events add constraint analytics_events_event_check check (event in
  ('visit','puzzle_start','puzzle_found','puzzle_fail','signin_sent','signin','share','signin_prompt','signin_click',
   'level_pick','page_view','reminder'));
