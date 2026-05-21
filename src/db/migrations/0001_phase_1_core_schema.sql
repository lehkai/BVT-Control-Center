create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  year integer not null,
  start_date date,
  end_date date,
  status text not null default 'planning',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  display_name text,
  email text,
  phone text,
  role text not null default 'viewer' check (role in ('admin', 'orga', 'area_lead', 'station_lead', 'helper', 'viewer')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.current_user_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role
  from public.profiles
  where user_id = auth.uid()
    and is_active = true
  limit 1;
$$;

create or replace function public.is_orga_member()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(public.current_user_role() in ('admin', 'orga', 'area_lead', 'station_lead'), false);
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (user_id, display_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', new.raw_user_meta_data ->> 'name'),
    new.email,
    'viewer'
  )
  on conflict (user_id) do update
    set email = excluded.email,
        updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create table if not exists public.areas (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  name text not null,
  slug text not null,
  description text,
  responsible_user_id uuid references public.profiles(id) on delete set null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (event_id, slug)
);

create table if not exists public.stations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  area_id uuid references public.areas(id) on delete set null,
  name text not null,
  slug text not null,
  description text,
  location text,
  responsible_user_id uuid references public.profiles(id) on delete set null,
  status text not null default 'not_started' check (status in ('not_started', 'green', 'yellow', 'red', 'done')),
  visible_to_helpers boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (event_id, slug)
);

create table if not exists public.station_instructions (
  id uuid primary key default gen_random_uuid(),
  station_id uuid not null references public.stations(id) on delete cascade,
  title text not null,
  content text not null,
  safety_notes text,
  handover_notes text,
  helper_visible boolean not null default true,
  last_reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  area_id uuid references public.areas(id) on delete set null,
  station_id uuid references public.stations(id) on delete set null,
  title text not null,
  description text,
  status text not null default 'open' check (status in ('open', 'in_progress', 'blocked', 'done', 'archived')),
  priority text not null default 'medium' check (priority in ('low', 'medium', 'important', 'urgent', 'critical')),
  owner_id uuid references public.profiles(id) on delete set null,
  source text not null default 'manual',
  external_id text,
  start_date date,
  due_date date,
  turnier_day text,
  progress integer not null default 0 check (progress between 0 and 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.task_checklist_items (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references public.tasks(id) on delete cascade,
  title text not null,
  is_done boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.incidents (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  area_id uuid references public.areas(id) on delete set null,
  station_id uuid references public.stations(id) on delete set null,
  title text not null,
  description text,
  priority text not null default 'medium' check (priority in ('low', 'medium', 'high', 'critical')),
  status text not null default 'new' check (status in ('new', 'accepted', 'in_progress', 'resolved', 'closed')),
  reported_by_profile_id uuid references public.profiles(id) on delete set null,
  reported_by_name text,
  assigned_to uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  resolved_at timestamptz
);

create table if not exists public.knowledge_articles (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  title text not null,
  slug text not null,
  category text not null check (category in ('helferinfo', 'station', 'aufbau', 'abbau', 'sicherheit', 'jugendschutz', 'kasse', 'verpflegung', 'kommunikation')),
  content text not null,
  helper_visible boolean not null default true,
  station_id uuid references public.stations(id) on delete set null,
  source text,
  last_reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (event_id, slug)
);

create index if not exists idx_areas_event_id on public.areas(event_id);
create index if not exists idx_stations_event_id on public.stations(event_id);
create index if not exists idx_tasks_event_status_priority on public.tasks(event_id, status, priority);
create index if not exists idx_incidents_event_status_priority on public.incidents(event_id, status, priority);
create index if not exists idx_knowledge_event_visible on public.knowledge_articles(event_id, helper_visible);

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'events',
    'profiles',
    'areas',
    'stations',
    'station_instructions',
    'tasks',
    'task_checklist_items',
    'incidents',
    'knowledge_articles'
  ]
  loop
    execute format('drop trigger if exists set_%I_updated_at on public.%I', table_name, table_name);
    execute format(
      'create trigger set_%I_updated_at before update on public.%I for each row execute function public.set_updated_at()',
      table_name,
      table_name
    );
  end loop;
end;
$$;

alter table public.events enable row level security;
alter table public.profiles enable row level security;
alter table public.areas enable row level security;
alter table public.stations enable row level security;
alter table public.station_instructions enable row level security;
alter table public.tasks enable row level security;
alter table public.task_checklist_items enable row level security;
alter table public.incidents enable row level security;
alter table public.knowledge_articles enable row level security;

drop policy if exists "profiles_select_own_or_orga" on public.profiles;
drop policy if exists "profiles_update_own" on public.profiles;
drop policy if exists "orga_manage_events" on public.events;
drop policy if exists "authenticated_read_events" on public.events;
drop policy if exists "orga_manage_areas" on public.areas;
drop policy if exists "authenticated_read_areas" on public.areas;
drop policy if exists "orga_manage_stations" on public.stations;
drop policy if exists "helpers_read_visible_stations" on public.stations;
drop policy if exists "orga_manage_station_instructions" on public.station_instructions;
drop policy if exists "helpers_read_visible_station_instructions" on public.station_instructions;
drop policy if exists "orga_manage_tasks" on public.tasks;
drop policy if exists "orga_manage_task_checklist_items" on public.task_checklist_items;
drop policy if exists "orga_manage_incidents" on public.incidents;
drop policy if exists "anonymous_create_incidents" on public.incidents;
drop policy if exists "orga_manage_knowledge_articles" on public.knowledge_articles;
drop policy if exists "helpers_read_visible_knowledge_articles" on public.knowledge_articles;

create policy "profiles_select_own_or_orga" on public.profiles
  for select using (user_id = auth.uid() or public.is_orga_member());

create policy "profiles_update_own" on public.profiles
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "orga_manage_events" on public.events
  for all using (public.is_orga_member()) with check (public.is_orga_member());

create policy "authenticated_read_events" on public.events
  for select using (auth.role() = 'authenticated');

create policy "orga_manage_areas" on public.areas
  for all using (public.is_orga_member()) with check (public.is_orga_member());

create policy "authenticated_read_areas" on public.areas
  for select using (auth.role() = 'authenticated');

create policy "orga_manage_stations" on public.stations
  for all using (public.is_orga_member()) with check (public.is_orga_member());

create policy "helpers_read_visible_stations" on public.stations
  for select using (visible_to_helpers = true or public.is_orga_member());

create policy "orga_manage_station_instructions" on public.station_instructions
  for all using (public.is_orga_member()) with check (public.is_orga_member());

create policy "helpers_read_visible_station_instructions" on public.station_instructions
  for select using (helper_visible = true or public.is_orga_member());

create policy "orga_manage_tasks" on public.tasks
  for all using (public.is_orga_member()) with check (public.is_orga_member());

create policy "orga_manage_task_checklist_items" on public.task_checklist_items
  for all using (public.is_orga_member()) with check (public.is_orga_member());

create policy "orga_manage_incidents" on public.incidents
  for all using (public.is_orga_member()) with check (public.is_orga_member());

create policy "anonymous_create_incidents" on public.incidents
  for insert with check (true);

create policy "orga_manage_knowledge_articles" on public.knowledge_articles
  for all using (public.is_orga_member()) with check (public.is_orga_member());

create policy "helpers_read_visible_knowledge_articles" on public.knowledge_articles
  for select using (helper_visible = true or public.is_orga_member());
