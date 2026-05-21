# Datenmodell

## 1. Kernentitäten

### events

Turnierjahr bzw. Veranstaltung.

Felder:
- id uuid primary key
- name text
- slug text unique
- year integer
- start_date date
- end_date date
- status text
- created_at timestamp
- updated_at timestamp

### profiles

Erweiterung der Supabase-User.

Felder:
- id uuid primary key
- user_id uuid references auth.users
- display_name text
- email text
- phone text
- role text
- is_active boolean
- created_at timestamp
- updated_at timestamp

Rollen:
- admin
- orga
- area_lead
- station_lead
- helper
- viewer

### areas

Organisatorische Bereiche.

Felder:
- id uuid primary key
- event_id uuid references events
- name text
- slug text
- description text
- responsible_user_id uuid references profiles
- sort_order integer
- created_at timestamp
- updated_at timestamp

Beispiele:
- Aufbau
- Gebäude/Infrastruktur
- Catering
- Bar
- Helfer
- Marketing/Kommunikation
- Turnierdurchführung
- Abbau
- Nachbearbeitung

### stations

Operative Stationen während Aufbau und Turnier.

Felder:
- id uuid primary key
- event_id uuid references events
- area_id uuid references areas
- name text
- slug text
- description text
- location text
- responsible_user_id uuid references profiles
- status text
- visible_to_helpers boolean
- sort_order integer
- created_at timestamp
- updated_at timestamp

Status:
- not_started
- green
- yellow
- red
- done

### station_instructions

Stationsbeschreibungen für Helfer.

Felder:
- id uuid primary key
- station_id uuid references stations
- title text
- content text
- safety_notes text
- handover_notes text
- helper_visible boolean
- last_reviewed_at timestamp
- created_at timestamp
- updated_at timestamp

### tasks

Aufgaben aus Projektplan, Feedback oder manuell.

Felder:
- id uuid primary key
- event_id uuid references events
- area_id uuid references areas
- station_id uuid references stations nullable
- title text
- description text
- status text
- priority text
- owner_id uuid references profiles nullable
- source text
- external_id text nullable
- start_date date nullable
- due_date date nullable
- turnier_day text nullable
- progress integer default 0
- created_at timestamp
- updated_at timestamp

Status:
- open
- in_progress
- blocked
- done
- archived

Priorität:
- low
- medium
- important
- urgent
- critical

Source:
- manual
- import_project_plan
- feedback
- improvement
- procurement
- knowledge

### task_checklist_items

Felder:
- id uuid primary key
- task_id uuid references tasks
- title text
- is_done boolean
- sort_order integer
- created_at timestamp
- updated_at timestamp

### helpers

Helferprofile unabhängig von Orga-Usern.

Felder:
- id uuid primary key
- event_id uuid references events
- name text
- email text nullable
- phone text nullable
- team_name text nullable
- notes text nullable
- token text unique
- created_at timestamp
- updated_at timestamp

### shifts

Schichten.

Felder:
- id uuid primary key
- event_id uuid references events
- station_id uuid references stations
- title text
- start_time timestamp
- end_time timestamp
- required_helpers integer
- source text
- external_id text nullable
- notes text
- created_at timestamp
- updated_at timestamp

### shift_assignments

Zuweisung Helfer zu Schichten.

Felder:
- id uuid primary key
- shift_id uuid references shifts
- helper_id uuid references helpers
- status text
- checked_in_at timestamp nullable
- checked_out_at timestamp nullable
- created_at timestamp
- updated_at timestamp

Status:
- assigned
- confirmed
- checked_in
- checked_out
- no_show
- replaced

### incidents

Live-Meldungen.

Felder:
- id uuid primary key
- event_id uuid references events
- area_id uuid references areas nullable
- station_id uuid references stations nullable
- title text
- description text
- priority text
- status text
- reported_by_profile_id uuid references profiles nullable
- reported_by_helper_id uuid references helpers nullable
- reported_by_name text nullable
- assigned_to uuid references profiles nullable
- created_at timestamp
- updated_at timestamp
- resolved_at timestamp nullable

Status:
- new
- accepted
- in_progress
- resolved
- closed

Priorität:
- low
- medium
- high
- critical

### incident_comments

Felder:
- id uuid primary key
- incident_id uuid references incidents
- author_profile_id uuid references profiles nullable
- author_name text nullable
- comment text
- created_at timestamp

### daily_runbooks

Tagessteuerung.

Felder:
- id uuid primary key
- event_id uuid references events
- day_key text
- title text
- goal text
- coordinator_id uuid references profiles nullable
- notes text
- created_at timestamp
- updated_at timestamp

Day Keys:
- tuesday_setup
- thursday_setup
- friday_setup
- saturday_tournament
- sunday_tournament_teardown
- monday_teardown

### daily_checkpoints

Felder:
- id uuid primary key
- runbook_id uuid references daily_runbooks
- time_of_day time nullable
- title text
- description text
- status text
- priority text
- linked_task_id uuid references tasks nullable
- linked_station_id uuid references stations nullable
- sort_order integer
- created_at timestamp
- updated_at timestamp

### knowledge_articles

Wissensartikel.

Felder:
- id uuid primary key
- event_id uuid references events
- title text
- slug text
- category text
- content text
- helper_visible boolean
- station_id uuid references stations nullable
- source text
- last_reviewed_at timestamp
- created_at timestamp
- updated_at timestamp

Kategorien:
- helferinfo
- station
- aufbau
- abbau
- sicherheit
- jugendschutz
- kasse
- verpflegung
- kommunikation

### feedback_items

Feedbackpunkte.

Felder:
- id uuid primary key
- event_id uuid references events
- source_event_year integer
- source_type text
- source_name text nullable
- category text
- title text
- content text
- severity text
- status text
- linked_area_id uuid references areas nullable
- linked_station_id uuid references stations nullable
- created_at timestamp
- updated_at timestamp

Source Type:
- participant
- helper
- orga
- area_lead
- document
- email
- form

Status:
- new
- reviewed
- converted
- rejected
- closed

Severity:
- low
- medium
- high
- critical

### improvement_items

Verbesserungen aus Feedback.

Felder:
- id uuid primary key
- event_id uuid references events
- feedback_item_id uuid references feedback_items nullable
- title text
- description text
- category text
- impact text
- effort text
- decision_status text
- owner_id uuid references profiles nullable
- due_date date nullable
- converted_task_id uuid references tasks nullable
- status text
- created_at timestamp
- updated_at timestamp

Decision Status:
- open
- accepted
- rejected
- later

Status:
- open
- planned
- implemented
- effectiveness_review
- closed

### announcements

Kurzinformationen an Helfer oder Orga.

Felder:
- id uuid primary key
- event_id uuid references events
- audience text
- title text
- content text
- priority text
- published_at timestamp nullable
- expires_at timestamp nullable
- created_at timestamp
- updated_at timestamp

Audience:
- orga
- helpers
- station
- public