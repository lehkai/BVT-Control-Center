create table if not exists public.feedback_items (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  source_event_year integer,
  source_type text not null default 'form' check (source_type in ('participant', 'helper', 'orga', 'area_lead', 'document', 'email', 'form')),
  source_name text,
  category text not null default 'sonstiges',
  title text not null,
  content text not null,
  severity text not null default 'medium' check (severity in ('low', 'medium', 'high', 'critical')),
  status text not null default 'new' check (status in ('new', 'reviewed', 'converted', 'rejected', 'closed')),
  linked_area_id uuid references public.areas(id) on delete set null,
  linked_station_id uuid references public.stations(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_feedback_items_event_status
  on public.feedback_items(event_id, status);

create index if not exists idx_feedback_items_event_category
  on public.feedback_items(event_id, category);

drop trigger if exists set_feedback_items_updated_at on public.feedback_items;
create trigger set_feedback_items_updated_at
  before update on public.feedback_items
  for each row execute function public.set_updated_at();

alter table public.feedback_items enable row level security;

drop policy if exists "orga_manage_feedback_items" on public.feedback_items;
drop policy if exists "anonymous_create_feedback_items" on public.feedback_items;

create policy "orga_manage_feedback_items" on public.feedback_items
  for all using (public.is_orga_member()) with check (public.is_orga_member());

create policy "anonymous_create_feedback_items" on public.feedback_items
  for insert with check (true);
