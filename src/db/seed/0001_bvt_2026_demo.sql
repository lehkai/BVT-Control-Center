insert into public.events (name, slug, year, start_date, end_date, status)
values ('BVT 2026', 'bvt-2026', 2026, '2026-07-10', '2026-07-12', 'planning')
on conflict (slug) do update
set name = excluded.name,
    year = excluded.year,
    start_date = excluded.start_date,
    end_date = excluded.end_date,
    status = excluded.status;

with event as (
  select id from public.events where slug = 'bvt-2026'
)
insert into public.areas (event_id, name, slug, description, sort_order)
select event.id, area.name, area.slug, area.description, area.sort_order
from event
cross join (
  values
    ('Allgemeines', 'allgemeines', 'Uebergreifende Organisation und Turnierkoordination.', 10),
    ('Aufbau', 'aufbau', 'Zelt, Infrastruktur und Flaechen vor Turnierbeginn.', 20),
    ('Gebaeude/Infrastruktur', 'gebaeude-infrastruktur', 'Strom, Wasser, Raeume, Wege und technische Basis.', 30),
    ('Catering', 'catering', 'Essen, Fruehstueck, Grill und Versorgung.', 40),
    ('Bar', 'bar', 'Barbetrieb, Schuetthuett und Getraenke.', 50),
    ('Helfer', 'helfer', 'Helferkoordination, Informationen und Schichten.', 60),
    ('Marketing/Kommunikation', 'marketing-kommunikation', 'Kommunikation, Aushang, Hinweise und Beschilderung.', 70),
    ('Turnierdurchfuehrung', 'turnierdurchfuehrung', 'Spielbetrieb, Turnierleitung und Kasse.', 80),
    ('Abbau', 'abbau', 'Rueckbau, Reinigung und Rueckgabe.', 90),
    ('Nachbearbeitung', 'nachbearbeitung', 'Feedback, Verbesserungen und Abschluss.', 100)
) as area(name, slug, description, sort_order)
where true
on conflict (event_id, slug) do update
set name = excluded.name,
    description = excluded.description,
    sort_order = excluded.sort_order;

with event as (
  select id from public.events where slug = 'bvt-2026'
),
area_lookup as (
  select slug, id from public.areas where event_id = (select id from event)
)
insert into public.stations (event_id, area_id, name, slug, description, location, sort_order, visible_to_helpers)
select
  event.id,
  area_lookup.id,
  station.name,
  station.slug,
  station.description,
  station.location,
  station.sort_order,
  true
from event
cross join (
  values
    ('turnierdurchfuehrung', 'Turnierleitung', 'turnierleitung', 'Zentrale Anlaufstelle fuer Spielbetrieb, Entscheidungen und Tageslage.', 'Turnierleitungszelt', 10),
    ('turnierdurchfuehrung', 'Geschaeftsstelle', 'geschaeftsstelle', 'Administration, Unterlagen und organisatorische Rueckfragen.', 'Geschaeftsstelle', 20),
    ('turnierdurchfuehrung', 'Kasse', 'kasse', 'Kassenbetrieb, Wechselgeld und Zahlungsfragen.', 'Eingang / Kasse', 30),
    ('bar', 'Bierzelt/Theke', 'bierzelt-theke', 'Getraenkeausgabe und Thekenbetrieb.', 'Bierzelt', 40),
    ('bar', 'Bar/Schuetthuett', 'bar-schuetthuett', 'Barbetrieb und Abendversorgung.', 'Schuetthuett', 50),
    ('catering', 'Essenszelt', 'essenszelt', 'Essensausgabe, Ordnung und Nachschub.', 'Essenszelt', 60),
    ('catering', 'Grill', 'grill', 'Grillstation und warme Speisen.', 'Grillbereich', 70),
    ('catering', 'Fruehstueck', 'fruehstueck', 'Fruehstuecksausgabe und Vorbereitung.', 'Fruehstuecksbereich', 80),
    ('catering', 'Spuelmobil', 'spuelmobil', 'Spuelen, Ruecklauf und Hygiene.', 'Spuelmobil', 90),
    ('gebaeude-infrastruktur', 'Parkplatz', 'parkplatz', 'Parkeinweisung und Verkehrsfluss.', 'Parkplatz', 100),
    ('turnierdurchfuehrung', 'Nachtbeach', 'nachtbeach', 'Nachtbeach-Betrieb, Licht und Musik.', 'Beachfeld', 110),
    ('aufbau', 'Aufbau Zelt', 'aufbau-zelt', 'Zeltaufbau, Material und Sicherung.', 'Festplatz', 120),
    ('aufbau', 'Aufbau Strom/Wasser', 'aufbau-strom-wasser', 'Strom- und Wasserversorgung fuer das Turniergelaende.', 'Gelaende', 130),
    ('marketing-kommunikation', 'Buehne/DJ', 'buehne-dj', 'Buehne, Musik und Durchsagen.', 'Buehne', 140),
    ('abbau', 'Muell/Ordnung', 'muell-ordnung', 'Muellpunkte, Sauberkeit und Abbauordnung.', 'Gelaende', 150),
    ('allgemeines', 'Sanitaets-/Sicherheitskontakt', 'sanitaets-sicherheitskontakt', 'Kontaktpunkt fuer Sicherheit, Sanitaet und Notfaelle.', 'Turnierleitung', 160)
) as station(area_slug, name, slug, description, location, sort_order)
join area_lookup on area_lookup.slug = station.area_slug
where true
on conflict (event_id, slug) do update
set area_id = excluded.area_id,
    name = excluded.name,
    description = excluded.description,
    location = excluded.location,
    sort_order = excluded.sort_order,
    visible_to_helpers = excluded.visible_to_helpers;

with event as (
  select id from public.events where slug = 'bvt-2026'
),
station_lookup as (
  select slug, id from public.stations where event_id = (select id from event)
)
insert into public.knowledge_articles (event_id, title, slug, category, content, helper_visible, station_id, source, last_reviewed_at)
select
  event.id,
  article.title,
  article.slug,
  article.category,
  article.content,
  true,
  station_lookup.id,
  'seed',
  now()
from event
cross join (
  values
    ('Puenktlichkeit und Anmeldung', 'puenktlichkeit-und-anmeldung', 'helferinfo', 'Bitte sei rechtzeitig vor Schichtbeginn an deiner Station. Wenn etwas dazwischenkommt, melde dich fruehzeitig bei der Turnierleitung.', null),
    ('Sauberkeit und Muell', 'sauberkeit-und-muell', 'helferinfo', 'Halte deine Station sauber und melde volle Muellpunkte direkt ueber das Helferportal.', 'muell-ordnung'),
    ('Kassenregeln Basis', 'kassenregeln-basis', 'kasse', 'Bei Kassenfragen oder fehlendem Wechselgeld bitte nicht improvisieren, sondern eine Meldung an die Orga absetzen.', 'kasse'),
    ('Problem melden', 'problem-melden', 'kommunikation', 'Bei Strom, Wasser, Sicherheit, fehlenden Helfern oder Materialproblemen bitte sofort eine Meldung mit Station und Prioritaet erfassen.', null)
) as article(title, slug, category, content, station_slug)
left join station_lookup on station_lookup.slug = article.station_slug
where true
on conflict (event_id, slug) do update
set title = excluded.title,
    category = excluded.category,
    content = excluded.content,
    helper_visible = excluded.helper_visible,
    station_id = excluded.station_id,
    source = excluded.source,
    last_reviewed_at = excluded.last_reviewed_at;

with event as (
  select id from public.events where slug = 'bvt-2026'
),
area_lookup as (
  select slug, id from public.areas where event_id = (select id from event)
)
insert into public.tasks (event_id, area_id, title, description, status, priority, source, due_date, turnier_day)
select
  event.id,
  area_lookup.id,
  task.title,
  task.description,
  'open',
  task.priority,
  'manual',
  task.due_date::date,
  task.turnier_day
from event
cross join (
  values
    ('aufbau', 'Zeltaufbau final planen', 'Material, Helferbedarf und Zeitfenster fuer Dienstag abstimmen.', 'urgent', '2026-07-07', 'tuesday_setup'),
    ('catering', 'Fruehstuecksmengen pruefen', 'Feedback aus 2025 in Mengenplanung ueberfuehren.', 'important', '2026-06-30', 'saturday_tournament'),
    ('helfer', 'Helferinfo aktualisieren', 'Regeln und Ansprechpartner fuer 2026 pruefen.', 'important', '2026-06-15', null),
    ('turnierdurchfuehrung', 'Kassen-Wechselgeld pruefen', 'Wechselgeld, Kassenregeln und Verantwortliche festlegen.', 'critical', '2026-07-09', 'friday_setup')
) as task(area_slug, title, description, priority, due_date, turnier_day)
join area_lookup on area_lookup.slug = task.area_slug
where not exists (
  select 1
  from public.tasks existing
  where existing.event_id = event.id
    and existing.title = task.title
);
