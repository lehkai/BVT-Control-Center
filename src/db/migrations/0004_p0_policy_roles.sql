alter policy "profiles_select_own_or_orga" on public.profiles
  to authenticated;

alter policy "profiles_update_own" on public.profiles
  to authenticated;

alter policy "orga_manage_events" on public.events
  to authenticated;

alter policy "authenticated_read_events" on public.events
  to authenticated;

alter policy "orga_manage_areas" on public.areas
  to authenticated;

alter policy "authenticated_read_areas" on public.areas
  to authenticated;

alter policy "orga_manage_stations" on public.stations
  to authenticated;

alter policy "helpers_read_visible_stations" on public.stations
  to anon, authenticated;

alter policy "orga_manage_station_instructions" on public.station_instructions
  to authenticated;

alter policy "helpers_read_visible_station_instructions" on public.station_instructions
  to anon, authenticated;

alter policy "orga_manage_tasks" on public.tasks
  to authenticated;

alter policy "orga_manage_task_checklist_items" on public.task_checklist_items
  to authenticated;

alter policy "orga_manage_incidents" on public.incidents
  to authenticated;

alter policy "anonymous_create_incidents" on public.incidents
  to anon, authenticated;

alter policy "orga_manage_knowledge_articles" on public.knowledge_articles
  to authenticated;

alter policy "helpers_read_visible_knowledge_articles" on public.knowledge_articles
  to anon, authenticated;

alter policy "orga_manage_feedback_items" on public.feedback_items
  to authenticated;

alter policy "anonymous_create_feedback_items" on public.feedback_items
  to anon, authenticated;
