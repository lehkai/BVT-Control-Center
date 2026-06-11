# BVT Control Center - Projektspezifikation

Stand: 2026-06-11

Status: Verbindliche fachliche und technische Zielbeschreibung

## 1. Zweck und Dokumentgrenzen

Diese Spezifikation beschreibt dauerhaft das Ziel, den Umfang und die Regeln
des BVT Control Centers. Sie beschreibt nicht, welche Funktionen bereits
implementiert sind oder als Naechstes umgesetzt werden.

Ergaenzende Dokumente:

- `PROJECT_STATUS.md`: laufender, verifizierter Ist-Stand
- `PROJECT_PLAN.md`: priorisierte offene Arbeit
- `docs/AGENT_HANDOFF.md`: kurzer Einstieg fuer weitere Arbeit

Bei Widerspruechen zwischen Dokumentation und Systemverhalten gelten
tatsaechlich ausgefuehrte Datenbankmigrationen und implementierter Code fuer den
Ist-Stand. Aenderungen am fachlichen Ziel muessen in dieser Spezifikation
dokumentiert werden.

## 2. Produktziel

Das BVT Control Center ist das zentrale digitale Turnier-Cockpit fuer das
Bergstraesser Volleyballturnier. Es unterstuetzt die Planung vor dem Turnier,
die Helferinformation und die operative Steuerung waehrend Aufbau, Turnier und
Abbau.

Das System soll jederzeit vier Fragen beantworten:

1. Was muss als Naechstes getan werden?
2. Wo gibt es ein aktuelles Problem?
3. Wer ist fuer Aufgabe, Bereich oder Station verantwortlich?
4. Welche Information braucht eine helfende Person jetzt?

Der Produktnutzen entsteht durch eine verlaessliche gemeinsame Sicht auf
Aufgaben, Stationen, Meldungen, Wissen und Verbesserungen.

## 3. Zielgruppen und Berechtigungen

| Rolle | Hauptaufgabe | Zielzugriff |
| --- | --- | --- |
| `admin` | System, Events und Rollen verwalten | Voller Zugriff |
| `orga` | Gesamtplanung und Live-Steuerung | Voller operativer Zugriff |
| `area_lead` | Eigenen Bereich steuern | Bereichsbezogener Zugriff |
| `station_lead` | Eigene Station steuern | Stationsbezogener Zugriff |
| `helper` | Informationen und eigene Schichten nutzen | Helferportal und persoenliche Ansicht |
| `viewer` | Noch nicht freigeschaltetes Profil | Kein Orga-Zugriff |
| anonym | Freigegebene Inhalte lesen und Meldungen abgeben | Oeffentliche Funktionen |

Neue Supabase-Auth-Nutzer erhalten die Rolle `viewer`. Eine Freischaltung fuer
den Orga-Bereich erfolgt bewusst durch berechtigte Personen.

## 4. Produktumfang

### 4.1 MVP

- Geschuetzter Orga-Bereich mit Login
- Dashboard mit operativen Kennzahlen
- Aufgabenliste, Filter, Detailansicht, Status, Fortschritt und Checklisten
- Bereiche und Stationen mit Verantwortlichkeiten und Live-Status
- Incident-Erfassung durch Helfende und Incident-Bearbeitung durch die Orga
- Oeffentliches Helferportal mit Wissen, Stationen, Kontakten und Lageplan
- Feedback-Erfassung und Orga-Sichtung
- Feedback-zu-Verbesserung-zu-Aufgabe-Workflow
- Live-Uebersicht fuer dringende Aufgaben, Meldungen und Stationsstatus
- Tages-Runbooks fuer Aufbau, Turniertage und Abbau
- Redaktionelle Pflege der fuer den Betrieb benoetigten Inhalte

### 4.2 Nach dem MVP

- Helfer- und Schichtimport aus dem externen Helferplansystem
- Persoenliche Helferansicht per Token
- Check-in und Check-out
- Einkaufsplanung
- Push-Benachrichtigungen
- Offline-Unterstuetzung
- Teilnehmerportal, Spielplan und Ergebnisse
- Kassensystemintegration

### 4.3 Nicht Teil des aktuellen Ziels

- Ersatz des bestehenden Helferplansystems
- Ersatz des bestehenden Kassensystems
- Native iOS- oder Android-App
- Vollstaendiges Projektmanagement-System fuer beliebige Veranstaltungen
- Oeffentliche Selbstregistrierung fuer Orga-Rollen

## 5. Kernablaeufe

### 5.1 Aufgabe steuern

1. Orga filtert Aufgaben nach Bereich, Status, Prioritaet, Verantwortlichem oder
   Faelligkeit.
2. Orga oeffnet eine Aufgabe.
3. Orga aktualisiert Inhalte, Zustaendigkeit, Status oder Fortschritt und pflegt
   Checklistenpunkte.
4. Dashboard, Tagesansicht und Live-Ansicht zeigen den neuen Zustand.

### 5.2 Problem melden und loesen

1. Eine helfende Person waehlt eine Station, Prioritaet und beschreibt das
   Problem.
2. Das System erzeugt eine Meldung im Status `new`.
3. Orga priorisiert die Meldung, weist sie zu und dokumentiert die Bearbeitung.
4. Die Meldung wird bis `resolved` oder `closed` nachverfolgt.

### 5.3 Feedback in Verbesserung ueberfuehren

1. Helfende Person oder Orga erfasst Feedback.
2. Orga bewertet Kategorie, Schwere und Relevanz.
3. Orga entscheidet: uebernehmen, ablehnen oder spaeter pruefen.
4. Bei Uebernahme entsteht ein Improvement Item.
5. Aus dem Improvement Item kann eine konkrete Aufgabe entstehen.
6. Die Verknuepfung zwischen Feedback, Verbesserung und Aufgabe bleibt sichtbar.

### 5.4 Tagesbetrieb steuern

1. Turnierleitung waehlt den aktuellen Tages-Runbook.
2. Die Ansicht zeigt Tagesziel, Koordination, Checkpoints, relevante Aufgaben,
   aktive Stationen und offene Meldungen.
3. Checkpoints und verknuepfte Aufgaben werden waehrend des Tages aktualisiert.

### 5.5 Helfer informieren

1. Eine helfende Person oeffnet das mobile Helferportal ohne Installation.
2. Sie findet wichtige Regeln, Stationen, Ansprechpartner und Lageplan.
3. Sie kann ein Problem oder Feedback in hoechstens drei Interaktionen ab der
   Startseite melden.

## 6. Funktionale Anforderungen

### 6.1 Authentifizierung und Rollen

- Login ueber Supabase Auth
- Geschuetzte Orga-Routen
- Aktive Rollen und Berechtigungen pruefen
- Rollen und Nutzer durch Admins verwalten
- Bereichs- und stationsbezogene Rechte unterstuetzen

### 6.2 Dashboard und Live-Betrieb

- Offene und kritische Aufgaben anzeigen
- Offene Incidents und kritische Stationszustaende anzeigen
- Aufgaben ohne Verantwortliche und kritische Deadlines anzeigen
- Offene Improvements und aktuelle Tageslage anzeigen
- Kennzahlen mit den zugehoerigen Arbeitslisten verlinken

### 6.3 Aufgaben

- Aufgaben anzeigen und filtern
- Aufgabe mit Metadaten und Checkliste anzeigen
- Status, Fortschritt, Verantwortliche und Inhalte pflegen
- Checklistenpunkte anlegen, bearbeiten und abhaken
- Aufgaben einem Turniertag zuordnen
- Aufgaben aus CSV/XLSX mit Vorschau und Validierung importieren

### 6.4 Bereiche, Stationen und Wissen

- Bereiche und Stationen anzeigen und redaktionell pflegen
- Verantwortliche und Live-Status pflegen
- Stationsdetails, Regeln, Sicherheits- und Uebergabehinweise anzeigen
- Wissensartikel anzeigen, filtern und redaktionell pflegen
- Nur freigegebene Inhalte oeffentlich anzeigen

### 6.5 Incidents

- Oeffentlich Probleme melden
- Incidents nach Status, Prioritaet, Bereich und Station filtern
- Status und Verantwortliche pflegen
- Kommentare und zeitliche Nachverfolgbarkeit bereitstellen

### 6.6 Feedback und Improvements

- Oeffentlich und intern Feedback erfassen
- Feedback filtern, bewerten und entscheiden
- Einen Feedbackpunkt hoechstens einmal in ein Improvement Item umwandeln
- Improvement Items mit Titel, Beschreibung, Entscheidung, Status, Wirkung,
  Aufwand, Verantwortlichem und Faelligkeit pflegen
- Ein uebernommenes Improvement Item hoechstens einmal in eine Aufgabe
  umwandeln
- Ursprung und Folgeobjekte dauerhaft verknuepfen

### 6.7 Tages-Runbooks

- Tages-Runbooks fuer Aufbau, Turniertage und Abbau pflegen
- Tagesziel, Koordinator und Notizen anzeigen
- Checkpoints mit Zeit, Status, Prioritaet, Aufgabe und Station pflegen

### 6.8 Helfer und Schichten

- Helfer, Schichten und Zuweisungen aus CSV/XLSX importieren
- Import vor dem Speichern validieren und anzeigen
- Persoenliche Helferansicht per Token bereitstellen
- Check-in, Check-out, Ausfall und Ersatz abbilden

## 7. Verbindliches Ziel-Datenmodell

Kernentitaeten:

- `events`
- `profiles`
- `areas`
- `stations`
- `station_instructions`
- `tasks`
- `task_checklist_items`
- `incidents`
- `incident_comments`
- `knowledge_articles`
- `feedback_items`
- `improvement_items`
- `daily_runbooks`
- `daily_checkpoints`
- `helpers`
- `shifts`
- `shift_assignments`

### 7.1 Verbindliche Statuswerte

Task:

- Status: `open`, `in_progress`, `blocked`, `done`, `archived`
- Prioritaet: `low`, `medium`, `important`, `urgent`, `critical`

Incident:

- Status: `new`, `accepted`, `in_progress`, `resolved`, `closed`
- Prioritaet: `low`, `medium`, `high`, `critical`

Station:

- Status: `not_started`, `green`, `yellow`, `red`, `done`

Feedback:

- Status: `new`, `reviewed`, `converted`, `rejected`, `closed`
- Schwere: `low`, `medium`, `high`, `critical`

Improvement:

- Entscheidung: `open`, `accepted`, `rejected`, `later`
- Status: `open`, `planned`, `implemented`, `effectiveness_review`, `closed`
- Wirkung und Aufwand: `low`, `medium`, `high`

### 7.2 Verbindliche Regeln fuer Improvements

- `feedback_item_id` ist optional, aber eindeutig, sobald es gesetzt ist.
- Ein Improvement Item erzeugt hoechstens eine Aufgabe.
- Beim Erzeugen einer Aufgabe wird `converted_task_id` gesetzt und der
  Improvement-Status auf `planned` gesetzt.
- Die Aufgabe verweist mit `source = 'improvement'` belastbar auf den Ursprung.
- Beim Umwandeln eines Feedbackpunkts wird dessen Status auf `converted`
  gesetzt.

## 8. Technische Leitplanken

- Next.js App Router, React, TypeScript und Tailwind CSS
- Supabase Auth und PostgreSQL mit Row Level Security
- Vercel als Deployment-Ziel
- Datenzugriff serverseitig ueber die vorhandenen Supabase-Clients
- Schreibzugriffe ueber Server Actions
- Additive, nachvollziehbare Datenbankmigrationen
- Konsistente Statuswerte zwischen SQL, TypeScript und UI
- Mobile-first ab 360 Pixel Breite
- Grosse Touch-Ziele und deutsche, verstaendliche Oberflaechentexte
- Kritische Zustaende nicht nur ueber Farbe kennzeichnen

## 9. Sicherheit und Datenschutz

- Der Orga-Bereich prueft Authentifizierung, aktive Profile und Berechtigungen.
- RLS bleibt fuer alle fachlichen Tabellen aktiviert.
- Anonyme Nutzer lesen nur explizit freigegebene Inhalte.
- Anonyme Nutzer duerfen Incidents und Feedback anlegen, aber nicht lesen,
  aendern oder loeschen.
- `SUPABASE_SERVICE_ROLE_KEY` darf nie im Browser oder oeffentlichen Code
  verwendet werden.
- Personenbezogene Daten werden nur erhoben, wenn sie fuer den Ablauf benoetigt
  werden.
- Oeffentliche Fehlermeldungen enthalten keine Datenbankdetails.
- Freitext wird als Text behandelt; HTML wird nicht ungeprueft gerendert.
- Oeffentliche Formulare erhalten vor produktivem Einsatz einen Schutz gegen
  Missbrauch.

## 10. Qualitaetsanforderungen

- Leere Datenbestaende erhalten sinnvolle Empty States.
- Datenbankfehler fuehren zu verstaendlichen Fehlerzustaenden.
- Schreibaktionen validieren IDs, Statuswerte und erlaubte Felder.
- Umwandlungsaktionen sind idempotent.
- Listen laden nur benoetigte Daten und erhalten passende Indizes.
- TypeScript, ESLint und Production Build laufen erfolgreich.
- Migrationen, Datenbanktypen und RLS-Policies stimmen ueberein.

## 11. Offene Produktentscheidungen

1. Soll die UI dauerhaft nur ein aktives Event anzeigen oder mehrere Events
   auswaehlbar machen?
2. Welche konkreten Rechte erhalten `area_lead` und `station_lead`?
3. Wie wird der oeffentliche Formularzugriff gegen Spam geschuetzt?
4. Wer pflegt Ansprechpartner, und welche Kontaktdaten duerfen oeffentlich sein?
5. In welchem Format liegt der Lageplan vor?
6. Welches CSV/XLSX-Format liefert das externe Helferplansystem?

Bis zur Entscheidung gilt: keine komplexe Generalisierung auf Verdacht bauen.
