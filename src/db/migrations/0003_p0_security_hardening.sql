alter function public.set_updated_at() set search_path = public;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

drop policy if exists "helpers_read_visible_stations" on public.stations;
create policy "helpers_read_visible_stations" on public.stations
  for select using (visible_to_helpers = true);

drop policy if exists "helpers_read_visible_station_instructions" on public.station_instructions;
create policy "helpers_read_visible_station_instructions" on public.station_instructions
  for select using (helper_visible = true);

drop policy if exists "helpers_read_visible_knowledge_articles" on public.knowledge_articles;
create policy "helpers_read_visible_knowledge_articles" on public.knowledge_articles
  for select using (helper_visible = true);

revoke execute on function public.current_user_role() from public, anon;
revoke execute on function public.is_orga_member() from public, anon;
grant execute on function public.current_user_role() to authenticated;
grant execute on function public.is_orga_member() to authenticated;

create or replace function public.protect_profile_security_fields()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if (
    new.id is distinct from old.id
    or new.user_id is distinct from old.user_id
    or new.role is distinct from old.role
    or new.is_active is distinct from old.is_active
    or new.created_at is distinct from old.created_at
  ) and public.current_user_role() is distinct from 'admin' then
    raise exception 'Only admins may change protected profile fields.'
      using errcode = '42501';
  end if;

  return new;
end;
$$;

drop trigger if exists protect_profile_security_fields on public.profiles;
create trigger protect_profile_security_fields
  before update on public.profiles
  for each row execute function public.protect_profile_security_fields();

revoke execute on function public.protect_profile_security_fields()
  from public, anon, authenticated;

drop policy if exists "anonymous_create_incidents" on public.incidents;
create policy "anonymous_create_incidents" on public.incidents
  for insert with check (
    status = 'new'
    and reported_by_profile_id is null
    and assigned_to is null
    and resolved_at is null
    and (
      (
        station_id is null
        and area_id is null
      )
      or exists (
        select 1
        from public.stations station
        where station.id = incidents.station_id
          and station.visible_to_helpers = true
          and station.event_id = incidents.event_id
          and station.area_id is not distinct from incidents.area_id
      )
    )
  );

alter table public.feedback_items
  drop constraint if exists feedback_items_category_check;

alter table public.feedback_items
  add constraint feedback_items_category_check
  check (
    category in (
      'organisation',
      'helfer',
      'stationen',
      'verpflegung',
      'kommunikation',
      'sicherheit',
      'turnier',
      'sonstiges'
    )
  ) not valid;

drop policy if exists "anonymous_create_feedback_items" on public.feedback_items;
create policy "anonymous_create_feedback_items" on public.feedback_items
  for insert with check (
    status = 'new'
    and source_type in ('participant', 'helper', 'form')
    and (
      (
        linked_station_id is null
        and linked_area_id is null
      )
      or exists (
        select 1
        from public.stations station
        where station.id = feedback_items.linked_station_id
          and station.visible_to_helpers = true
          and station.event_id = feedback_items.event_id
          and station.area_id is not distinct from feedback_items.linked_area_id
      )
    )
  );
