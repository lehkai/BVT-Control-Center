# Project Plan

Stand: 2026-06-11

Status: Laufender, priorisierter Umsetzungsplan

Dieser Plan enthaelt alle aus Spezifikation und Workspace bekannten offenen
Punkte. Er wird nach jedem zusammenhaengenden Arbeitspaket aktualisiert.

## Arbeitsregeln

- Bestehende uncommittete Aenderungen nicht verwerfen.
- Vor jeder Umsetzung `PROJECT_STATUS.md` und die betroffenen Dateien lesen.
- Datenbankaenderungen nur als neue additive Migration anlegen.
- Neue Tabellen mit RLS, expliziten Policies, Indizes und TypeScript-Typen
  ausliefern.
- Statuswerte zwischen SQL, TypeScript und UI identisch halten.
- Nach jedem Arbeitspaket Statusdokument und Plan aktualisieren.
- Abschlusspruefung: `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build`.

## P0 - Aktuellen Arbeitsstand sichern und deploybar machen

Ziel: Der dokumentierte lokale Funktionsstand wird nachvollziehbar, migrierbar
und produktionsfaehig.

- [x] Uncommittete Fachfunktionen als zusammenhaengenden Stand reviewen.
- [x] Migration `0002_feedback_loop.sql` gegen das Ziel-Schema pruefen.
- [x] Migration `0002` in der vorgesehenen Supabase-Umgebung ausfuehren.
- [x] Security-Hardening-Migration `0003_p0_security_hardening.sql` gegen
  Supabase ausfuehren und verifizieren.
- [x] Policy-Rollen-Migration `0004_p0_policy_roles.sql` gegen Supabase
  ausfuehren und verifizieren.
- [x] Oeffentliche Feedback-Datenzugriffe und anonyme Insert-Policy gegen die
  echte Datenbank testen.
- [x] Oeffentlichen Feedback-Submit end-to-end gegen die echte Datenbank testen
  und Testdaten anschliessend bereinigen.
- [ ] Feedback-Sichtung in der Orga-Ansicht mit echter Login-Session
  end-to-end testen.
- [ ] Login und Orga-Routenschutz mit einem freigeschalteten Nutzer testen.
- [ ] Aktuellen Stand committen und nach Vercel deployen.
- [ ] Production-Routen, Supabase-Migrationen und Deployment-ID in
  `PROJECT_STATUS.md` dokumentieren.

Definition of Done:

- Lokaler Stand, Git, Supabase und Vercel zeigen denselben Funktionsumfang.
- Alle Kernrouten laden in Production.
- Lint, TypeScript und Production Build sind erfolgreich.

## P1 - Improvement Loop

Ziel: Feedback wird nachvollziehbar in eine Verbesserung und anschliessend in
eine Aufgabe ueberfuehrt.

- [ ] Additive Migration fuer `improvement_items` mit RLS, Policies und Indizes
  anlegen.
- [ ] Eindeutige Relation von Feedback zu Improvement und von Improvement zu
  Aufgabe absichern.
- [ ] Datenbanktypen um Improvement-Status, Entscheidung, Wirkung und Aufwand
  erweitern.
- [ ] Internes Orga-Formular zum manuellen Erfassen von Feedback erstellen.
- [ ] Feedback-Detailansicht mit Entscheidung und verknuepften Folgeobjekten
  erstellen.
- [ ] Datenzugriff fuer Improvement-Liste und Improvement-Detail implementieren.
- [ ] Feedback hoechstens einmal idempotent in ein Improvement umwandeln.
- [ ] Improvement-Status, Entscheidung, Verantwortlichen und Faelligkeit
  pflegen.
- [ ] Ein akzeptiertes Improvement hoechstens einmal in eine Aufgabe umwandeln.
- [ ] Ursprung und Folgeobjekte in Feedback, Improvement und Aufgabe anzeigen.
- [ ] Dashboard-Kennzahl fuer offene Improvements ergaenzen.
- [ ] Fehlerzustaende fuer alle Umwandlungsaktionen sichtbar machen.

Definition of Done:

- Der Ablauf Feedback -> Improvement -> Aufgabe ist vollständig nutzbar.
- Alle Relationen und Statuswechsel sind nachvollziehbar und idempotent.

## P2 - Redaktionelle Pflege und operative Verantwortlichkeiten

Ziel: Die Orga kann Kerninhalte ohne direkten Datenbankzugriff pflegen.

- [ ] Aufgabeninhalte, Prioritaet, Bereich, Station, Verantwortlichen und
  Faelligkeit bearbeiten.
- [ ] Aufgabenfilter um Verantwortlichen und Faelligkeit erweitern.
- [ ] Checklistenpunkte anlegen, bearbeiten, sortieren und entfernen.
- [ ] Bereiche redaktionell pflegen und Verantwortliche zuweisen.
- [ ] Stationen redaktionell pflegen und Verantwortliche zuweisen.
- [ ] Stationsdetailroute fuer Orga erstellen.
- [ ] Stationsanweisungen, Sicherheits- und Uebergabehinweise pflegen.
- [ ] Oeffentliche Stationsdetailroute mit freigegebenen Anweisungen erstellen.
- [ ] Wissensartikel anlegen, bearbeiten, freigeben und archivieren.
- [ ] Event- und Systemeinstellungen in `/orga/settings` pflegen.
- [ ] Rollen- und Nutzerverwaltung fuer Admins bereitstellen.
- [ ] Rechte fuer `area_lead` und `station_lead` fachlich entscheiden und
  technisch begrenzen.
- [ ] Dashboard um Aufgaben ohne Verantwortliche und kritische Deadlines
  erweitern.

Definition of Done:

- Operativ benoetigte Stammdaten und Inhalte koennen in der App gepflegt werden.
- Rollen sehen und bearbeiten nur die vorgesehenen Daten.

## P3 - Tages-Runbooks

Ziel: Aufbau, Turniertage und Abbau koennen ueber Tagesansichten gesteuert
werden.

- [ ] Migration fuer `daily_runbooks` und `daily_checkpoints` anlegen.
- [ ] Demo-Runbooks fuer Dienstag bis Montag vorbereiten.
- [ ] Tagesliste und Tagesdetailroute erstellen.
- [ ] Tagesziel, Koordinator und Notizen pflegen.
- [ ] Checkpoints anlegen, sortieren und Status aktualisieren.
- [ ] Aufgaben und Stationen mit Checkpoints verknuepfen.
- [ ] Offene Incidents und aktive Stationen in der Tagesansicht anzeigen.
- [ ] Tageslage und kritische Checkpoints im Dashboard anzeigen.

Definition of Done:

- Die Turnierleitung kann einen Turniertag aus einer einzigen Ansicht steuern.

## P4 - Incident Board abrunden

Ziel: Meldungen koennen verantwortlich und nachvollziehbar bearbeitet werden.

- [ ] Incident-Verantwortliche in Liste und Detail zuweisen.
- [ ] Incident-Prioritaet in der Orga-Ansicht bearbeiten.
- [ ] Migration und UI fuer `incident_comments` erstellen.
- [ ] Statuswechsel mit `resolved_at` konsistent halten.
- [ ] Filter nach Station und Verantwortlichem ergaenzen.
- [ ] Sichtbare Fehler- und Erfolgszustaende fuer Schreibaktionen ergaenzen.
- [ ] Schutz gegen Missbrauch des oeffentlichen Incident-Formulars umsetzen.

Definition of Done:

- Jede Meldung kann einer Person zugewiesen, kommentiert und abgeschlossen
  werden.

## P5 - Helferportal vervollstaendigen

Ziel: Helfende finden alle freigegebenen operativen Informationen mobil.

- [ ] Ansprechpartner-Datenmodell und Pflege festlegen.
- [ ] Oeffentliche Ansprechpartnerseite implementieren.
- [ ] Lageplanformat entscheiden und Lageplanseite implementieren.
- [ ] Wissens- und Stationsinhalte redaktionell vervollstaendigen.
- [ ] Oeffentliche Bereichsnamen fuer Stationslisten datenschutzkonform
  bereitstellen, ohne interne Bereichsfelder freizugeben.
- [ ] Stationsdetail aus der Helferstartseite in hoechstens drei Interaktionen
  erreichbar machen.
- [ ] Schutz gegen Missbrauch des oeffentlichen Feedback-Formulars umsetzen.
- [ ] Mobile Bedienbarkeit ab 360 Pixel Breite manuell pruefen.

Definition of Done:

- Wichtige Infos, Stationen, Kontakte, Lageplan, Meldung und Feedback sind
  mobil vollständig nutzbar.

## P6 - Importe, Helfer und Schichten

Ziel: Das externe Helferplansystem wird ueber einen kontrollierten Import
angebunden.

- [ ] Verbindliches CSV/XLSX-Format mit dem externen System festlegen.
- [ ] Gemeinsamen Importablauf mit Upload, Mapping, Vorschau und Validierung
  erstellen.
- [ ] Aufgabenimport implementieren.
- [ ] Migrationen fuer `helpers`, `shifts` und `shift_assignments` anlegen.
- [ ] Helfer- und Schichtimport implementieren.
- [ ] Sichere Tokens fuer persoenliche Helferansichten erzeugen.
- [ ] Route `/h/me/[token]` mit eigenen Schichten und Stationsinformationen
  erstellen.
- [ ] Check-in, Check-out, No-show und Ersatz abbilden.

Definition of Done:

- Aufgaben- und Helferplandaten koennen kontrolliert importiert werden.
- Helfende sehen ihre persoenlichen Schichten per Token-Link.

## P7 - Betriebssicherheit und Qualitaet

Ziel: Das System ist vor dem produktiven Turniereinsatz belastbar.

- [ ] Explizite aktive Event-Auswahl statt implizitem ersten Datensatz
  implementieren.
- [ ] Einheitliches Muster fuer sichtbare Fehler- und Erfolgszustaende in
  Server Actions einfuehren.
- [ ] Automatisierte Tests fuer Validierung, Statuswechsel und
  Umwandlungsaktionen einfuehren.
- [ ] RLS-Policies aller Tabellen gegen Rollen und anonyme Zugriffe pruefen.
- [ ] Rollen-Hilfsfunktionen aus dem exponierten `public`-Schema in ein
  privates Schema verschieben.
- [ ] Supabase Auth Leaked Password Protection aktivieren.
- [ ] Fehlende Fremdschluessel-Indizes aus den Supabase Performance Advisors
  priorisieren und ergaenzen.
- [ ] Rate Limit, Turnstile oder Event-Code fuer oeffentliche Formulare
  entscheiden und umsetzen.
- [ ] Production Monitoring und Fehlerprotokollierung festlegen.
- [ ] Backup- und Wiederherstellungsweg fuer Supabase dokumentieren.
- [ ] Testlauf mit realistischen Mobilgeraeten und Turnierdaten durchfuehren.

Definition of Done:

- Kritische Abläufe sind automatisiert oder manuell reproduzierbar geprueft.
- Sicherheits-, Betriebs- und Wiederherstellungsrisiken sind dokumentiert.

## P8 - Nach dem MVP

- [ ] Einkaufsplanung und Lieferanten integrieren.
- [ ] Feedback mit Einkaufsartikeln verknuepfen.
- [ ] Push-Benachrichtigungen evaluieren.
- [ ] Offline-Unterstuetzung evaluieren.
- [ ] Teilnehmerportal, Spielplan und Ergebnisse planen.
- [ ] Kassensystemintegration planen.

## Offene Produktentscheidungen

- [ ] Aktive Event-Auswahl: genau ein Event oder auswaehlbar?
- [ ] Rechteumfang fuer `area_lead` und `station_lead`
- [ ] Schutzverfahren fuer oeffentliche Formulare
- [ ] Verantwortlichkeit und Freigabe fuer oeffentliche Kontaktdaten
- [ ] Lageplanformat
- [ ] CSV/XLSX-Format des externen Helferplansystems
