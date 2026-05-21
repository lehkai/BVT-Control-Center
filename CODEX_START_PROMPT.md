Du bist ein erfahrener Senior Fullstack Developer und Software Architect.

Wir bauen das Projekt "BVT Control Center".

## Ziel

Erstelle eine mobile-first Web-App/PWA für die Organisation, Helferkoordination und den Live-Betrieb eines großen Volleyballturniers.

Die App soll mit folgendem Stack gebaut werden:

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase
- PostgreSQL
- Supabase Auth
- Supabase Row Level Security
- Vercel Deployment

## Produktkontext

Das BVT Control Center soll als digitales Turnier-Cockpit dienen.

Zielgruppen:
- Admin
- Turnierleitung / Orga-Team
- Bereichsleitung
- Stationsleitung
- Helfer
- später Turnierteilnehmer / Öffentlichkeit

MVP-Fokus:
1. Orga-Dashboard
2. Aufgaben & Checklisten
3. Bereiche & Stationen
4. Helferportal Basis
5. Wissensbereich / Helferinfos
6. Live-Meldungen / Incident Board
7. Live-Tagesmodus
8. Feedback → Improvement Loop

## Architekturvorgaben

Baue eine modulare Next.js App mit sauberer Domänenstruktur.

Vorgeschlagene Ordnerstruktur:

src/
  app/
    orga/
      dashboard/
      tasks/
      live/
      incidents/
      areas/
      stations/
      helpers/
      shifts/
      knowledge/
      feedback/
      improvements/
      imports/
      settings/
    h/
      page.tsx
      info/
      stations/
      report/
      contacts/
      map/
      feedback/
      me/[token]/
    login/
  components/
    layout/
    dashboard/
    tasks/
    incidents/
    stations/
    helpers/
    knowledge/
    feedback/
    ui/
  lib/
    supabase/
    validations/
    utils/
    imports/
  types/
  db/
    migrations/
    seed/

## Datenmodell

Lege Supabase/PostgreSQL Tabellen für folgende Entitäten an:

- events
- profiles
- areas
- stations
- station_instructions
- tasks
- task_checklist_items
- helpers
- shifts
- shift_assignments
- incidents
- incident_comments
- daily_runbooks
- daily_checkpoints
- knowledge_articles
- feedback_items
- improvement_items
- announcements

Statuswerte:

Task Status:
- open
- in_progress
- blocked
- done
- archived

Task Priority:
- low
- medium
- important
- urgent
- critical

Incident Status:
- new
- accepted
- in_progress
- resolved
- closed

Incident Priority:
- low
- medium
- high
- critical

Station Status:
- not_started
- green
- yellow
- red
- done

Roles:
- admin
- orga
- area_lead
- station_lead
- helper
- viewer

## Erste Implementierungsphase

Bitte beginne mit Phase 0 und Phase 1:

### Phase 0
- Next.js App mit TypeScript initialisieren
- Tailwind CSS einrichten
- shadcn/ui einrichten
- Supabase Client einrichten
- Basislayout für Orga und Helferportal erstellen
- Navigation vorbereiten
- Environment Variables dokumentieren

### Phase 1
- SQL Migrationen für die Kernentitäten erstellen:
  - events
  - profiles
  - areas
  - stations
  - station_instructions
  - tasks
  - task_checklist_items
  - incidents
  - knowledge_articles
- Supabase Auth anbinden
- Login-Seite erstellen
- Orga-Routen schützen
- Seed-Daten für ein Demo-Event "BVT 2026" erstellen

## UI-Anforderungen

Design:
- mobile-first
- klar
- ruhig
- gut lesbar
- große Touch-Flächen
- Kachelstruktur im Helferportal
- Dashboard-Karten im Orga-Bereich

Orga Navigation:
- Dashboard
- Aufgaben
- Live
- Meldungen
- Bereiche
- Stationen
- Helfer
- Wissen
- Feedback
- Verbesserungen
- Einstellungen

Helferportal:
- Startseite mit Kacheln
- Wichtige Infos
- Stationen
- Problem melden
- Ansprechpartner
- Feedback geben

## Akzeptanzkriterien für ersten Commit

- Projekt läuft lokal mit `npm run dev`.
- Tailwind funktioniert.
- shadcn/ui ist nutzbar.
- Supabase Client ist konfiguriert.
- Login-Seite existiert.
- Orga Layout existiert.
- Helferportal Startseite `/h` existiert.
- Dashboard Route `/orga/dashboard` existiert.
- SQL Migrationen für Kernschema liegen im Projekt.
- Seed-Daten für BVT 2026 liegen vor.
- README beschreibt Setup-Schritte.

## Vorgehen

Arbeite inkrementell.
Erstelle zuerst eine saubere Projektstruktur.
Erstelle danach die Datenbankmigrationen.
Erstelle danach die ersten Seiten und Layouts.
Kommentiere wichtige Architekturentscheidungen kurz im Code oder in Markdown-Dateien.
Keine unnötige Komplexität.
Noch keine native App.
Noch keine komplexe Teilnehmerplattform.
Noch keine Kassensystemintegration.
Noch keine Push Notifications.

Starte jetzt mit der Projektinitialisierung.