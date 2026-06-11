# Projektstatus

Stand: 2026-06-11

Dieses Dokument beschreibt den verifizierten Ist-Stand des lokalen Workspace.
Es ist das laufende Arbeitsdokument und wird nach zusammenhaengenden
Implementierungsschritten aktualisiert.

## 1. Kurzfassung

Das BVT Control Center ist als Next.js-App mit Supabase-Anbindung aufgebaut.
Der lokale Workspace enthaelt einen nutzbaren Orga-Core, ein oeffentliches
Helferportal, Incident-Erfassung und -Bearbeitung, Feedback-Sichtung sowie eine
operative Live-Uebersicht.

Der naechste zusammenhaengende Produktblock ist der Improvement Loop von
Feedback ueber Improvement bis zur erzeugten Aufgabe.

## 2. Standgrenzen

### Lokaler Workspace

- Branch: `main`
- Letzter Commit: `4265ab5 Document current project status`
- Lokaler Workspace enthaelt umfangreiche gewollte, uncommittete Aenderungen.
- Die lokale Implementierung ist weiter als der letzte Commit und das bekannte
  Production Deployment.

### Git und Produktion

- Remote: `origin`
- Repository: https://github.com/lehkai/BVT-Control-Center
- Production URL: https://bvt-control-center.vercel.app
- Letzter lokal nachweisbarer Infrastruktur- und Production-Snapshot ist Commit
  `4265ab5` vom 2026-05-22.
- Der aktuelle Production- und Datenbankstand wurde am 2026-06-11 nicht erneut
  vollstaendig gegen Vercel verifiziert.
- Die oeffentlichen Production-Routen `/h`, `/h/stations`, `/h/info` und
  `/h/feedback` liefern `200`, zeigen aber weiterhin den alten
  Platzhalter-Stand.

### Datenbank

Im Workspace vorhanden:

1. `src/db/migrations/0001_phase_1_core_schema.sql`
2. `src/db/migrations/0002_feedback_loop.sql`
3. `src/db/migrations/0003_p0_security_hardening.sql`
4. `src/db/migrations/0004_p0_policy_roles.sql`
5. `src/db/seed/0001_bvt_2026_demo.sql`

Supabase-Projektstatus am 2026-06-11: `ACTIVE_HEALTHY`.

Das Kernschema und der Demo-Seed sind in Supabase vorhanden, wurden aber
offenbar vor der Migration-History manuell ausgefuehrt. In der
Supabase-Migration-History stehen:

- `20260523070515 feedback_loop`
- `20260611135042 p0_security_hardening`
- `20260611135255 p0_policy_roles`

Verifizierte Live-Daten:

- 1 Event
- 10 Bereiche
- 16 Stationen
- 4 Aufgaben
- 4 Wissensartikel
- 1 Feedbackpunkt

## 3. Verifizierter lokaler Funktionsstand

Statuswerte:

- `nutzbar`: zusammenhaengender Ablauf im lokalen Code vorhanden; benoetigte
  Migrationen muessen in der Zielumgebung ausgefuehrt sein
- `teilweise`: nutzbarer Ausschnitt vorhanden
- `Platzhalter`: Route vorhanden, Fachfunktion fehlt
- `offen`: weder Route noch zusammenhaengende Fachfunktion vorhanden

| Bereich | Status | Lokaler Stand |
| --- | --- | --- |
| Login und Routenschutz | nutzbar | Supabase-Login, Logout, Rollenpruefung und Schutz aller `/orga`-Routen |
| Rollenverwaltung | offen | Freischaltung derzeit nur manuell per Supabase/SQL |
| Dashboard | nutzbar | Offene Aufgaben, kritische Aufgaben, offene Incidents und rote Stationen |
| Aufgabenliste | nutzbar | Filter nach Bereich, Status und Prioritaet |
| Aufgabendetail | nutzbar | Metadaten, Status, Fortschritt und Checkliste |
| Aufgabenpflege | teilweise | Status, Fortschritt und Abhaken vorhanden; Inhalte, Verantwortliche und Checklisten-CRUD fehlen |
| Aufgabenimport | Platzhalter | `/orga/imports` vorhanden |
| Bereiche | nutzbar | Kennzahlen fuer Stationen, Aufgaben und Incidents |
| Bereichspflege | offen | Keine redaktionelle Bearbeitung |
| Stationen Orga | nutzbar | Liste, Verantwortliche, Incidents und Statuswechsel |
| Stationen Helfer | teilweise | Oeffentliche Liste vorhanden; Detailroute und Stationsanweisungen fehlen |
| Incident-Erfassung | nutzbar | Oeffentliches Formular mit Station, Prioritaet und Beschreibung |
| Incident Board | nutzbar | Liste, Filter, Detail und Statuswechsel |
| Incident-Zuweisung und Kommentare | offen | Datenfelder teilweise vorhanden, Bedienung und Kommentare fehlen |
| Wissen Orga | nutzbar | Liste und Filter |
| Wissen Helfer | nutzbar | Oeffentliche freigegebene Artikel |
| Wissenspflege | offen | Keine redaktionelle Bearbeitung |
| Feedback-Erfassung oeffentlich | nutzbar | Oeffentliches Formular mit Kategorie, Schwere und Station |
| Feedback-Erfassung intern | offen | Kein Orga-Formular zum manuellen Anlegen |
| Feedback-Sichtung | nutzbar | Liste, Filter und Statuswechsel |
| Improvement Loop | Platzhalter | `/orga/improvements` vorhanden; Datenmodell und Workflow fehlen |
| Live-Uebersicht | nutzbar | Dringende Aufgaben, offene Incidents und Stationsstatus |
| Tages-Runbooks | offen | Datenmodell, Tagesrouten und Checkpoints fehlen |
| Helferstartseite | nutzbar | Mobile Kachelnavigation |
| Ansprechpartner | Platzhalter | `/h/contacts` vorhanden |
| Lageplan | Platzhalter | `/h/map` vorhanden |
| Helfer und Schichten | Platzhalter | Orga-Routen vorhanden; Datenmodell und Import fehlen |
| Einstellungen | Platzhalter | `/orga/settings` vorhanden |

## 4. Lokales Datenmodell

In Migration `0001` definiert:

- `events`
- `profiles`
- `areas`
- `stations`
- `station_instructions`
- `tasks`
- `task_checklist_items`
- `incidents`
- `knowledge_articles`

In lokaler Migration `0002` definiert:

- `feedback_items`

In lokaler Migration `0003` definiert:

- Schutz sicherheitskritischer Profilfelder vor Self-Service-Aenderungen
- eingeschraenkte anonyme Insert-Policies fuer Incidents und Feedback
- verbindliche Feedback-Kategorien fuer neue Datensaetze

In lokaler Migration `0004` definiert:

- explizite Datenbankrollen fuer alle bestehenden RLS-Policies
- anonyme und angemeldete Nutzung freigegebener Helferfunktionen

Noch nicht als Migration vorhanden:

- `incident_comments`
- `improvement_items`
- `daily_runbooks`
- `daily_checkpoints`
- `helpers`
- `shifts`
- `shift_assignments`
- Einkaufsentitaeten

## 5. Technischer Stand

- Next.js `16.2.6`, React `19.2.4`, TypeScript und Tailwind CSS 4
- Supabase Server- und Browser-Clients vorhanden
- Datenzugriff liegt ueberwiegend in `src/lib/data`
- Schreibzugriffe erfolgen ueber lokale Server Actions
- Orga- und Helfer-Shell sowie Navigation vorhanden
- Oeffentliche Formulare validieren Pflichtfelder und erlaubte Auswahlwerte
- Fachseiten liefern bei fehlender lokaler Supabase-Konfiguration
  verstaendliche Empty- oder Hinweiszustaende

## 6. Bekannte Risiken und offene Nachweise

- Das Kernschema ist nicht in der Supabase-Migration-History registriert,
  obwohl Tabellen und Seed-Daten vorhanden sind.
- Es gibt keine automatisierte Testsuite; die Verifikation besteht derzeit aus
  Lint, TypeScript-Pruefung und Production Build.
- Datenabfragen und oeffentliche Formulare waehlen derzeit implizit das erste
  sichtbare Event beziehungsweise die erste sichtbare Station als Eventquelle.
- Oeffentliche Incident- und Feedback-Formulare haben noch keinen Spam- oder
  Rate-Limit-Schutz.
- Server Actions zeigen bei Schreibfehlern nicht durchgaengig einen sichtbaren
  Fehlerzustand.
- Oeffentliche Stationslisten koennen Bereichsnamen derzeit wegen der
  geschuetzten `areas`-Policy nicht aufloesen.
- Bereichs- und Stationsleitungen besitzen derzeit denselben vollen
  Orga-Zugriff wie `orga`.
- Das Supabase-Projekt war beim P0-Review `INACTIVE` und wurde fuer die weitere
  Verifikation erfolgreich wiederhergestellt.
- Der Security Advisor meldet weiterhin, dass angemeldete Nutzer die
  `SECURITY DEFINER`-Hilfsfunktionen `current_user_role` und `is_orga_member`
  direkt aufrufen koennen; beide liefern nur die eigene Rolleninformation.
- Supabase Auth Leaked Password Protection ist noch deaktiviert.
- Die Supabase Performance Advisors melden mehrere fehlende
  Fremdschluessel-Indizes und RLS-Optimierungshinweise.

## 7. Verifikation

Am 2026-06-11 im lokalen Workspace erfolgreich:

- `git diff --check`
- `pnpm lint`
- `pnpm exec tsc --noEmit`
- `pnpm build`
- lokaler Read-only-Routentest gegen echte Supabase-Daten:
  - `/h/stations`: Stationen wie Turnierleitung, Kasse und Spuelmobil sichtbar
  - `/h/info`: Seed-Wissensartikel sichtbar
  - `/h/feedback` und `/h/report`: Formulare und Stationsauswahl sichtbar
  - `/orga/feedback`: ohne Session korrekte Weiterleitung zu `/login`
- anonyme Rollback-Inserts fuer gueltiges Feedback und gueltige Incidents
- Ablehnung anonymer Inserts mit internem Status oder ungueltiger Kategorie
- oeffentlicher Feedback-Submit ueber `/h/feedback` gegen die echte Datenbank:
  Speicherung und Erfolgszustand verifiziert, Testdatensatz anschliessend
  geloescht
- `/orga/feedback` ohne aktive Session: korrekte Weiterleitung zu
  `/login?next=%2Forga%2Ffeedback`; authentifizierte Sichtung bleibt offen
- Production-Smoke-Test gegen `https://bvt-control-center.vercel.app`:
  - `/h/stations`: echte Stationsdaten sichtbar
  - `/h/info`: echte Wissensartikel sichtbar
  - `/h/feedback`: Formular und echte Stationsauswahl sichtbar
  - `/orga/feedback`: ohne Session korrekte Weiterleitung zum Login

Der Production Build erzeugt 25 Routen. Dynamische Kernrouten fuer Aufgaben,
Incidents, Feedback, Wissen, Bereiche, Stationen und Live-Ansicht werden
erfolgreich gebaut.

## 8. Deployment

Der verifizierte Funktionsstand wurde am 2026-06-11 aus `main` deployed:

- Git-Commit: `9b0647341af6b3c56b9a058ab9afec92cc2028db`
- Vercel-Projekt: `bvt-control-center`
- Production-URL: `https://bvt-control-center.vercel.app`
- Deployment-ID: `dpl_5pbKmThbCwrqRrdRR1arNSZ5U8Zg`
- Deployment-Status: `READY`

## 9. Dokumentationsregeln

- Produktziel und dauerhafte Anforderungen: `docs/PROJECT_SPECIFICATION.md`
- Aktueller lokaler und verifizierter Stand: `PROJECT_STATUS.md`
- Priorisierte offene Arbeit: `PROJECT_PLAN.md`
- `IMPLEMENTATION_PLAN.md` bleibt nur als historischer Phasenplan erhalten.
