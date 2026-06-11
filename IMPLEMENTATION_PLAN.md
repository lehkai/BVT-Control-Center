# Implementierungsplan

> Historischer Phasenplan der initialen Projektplanung. Der aktuelle,
> priorisierte Umsetzungsplan steht in `PROJECT_PLAN.md`.

## Phase 0 – Projektinitialisierung

Ziel:
Repository und technische Basis erstellen.

Tasks:
1. Next.js Projekt mit TypeScript erstellen.
2. Tailwind CSS einrichten.
3. shadcn/ui installieren.
4. Supabase Client einrichten.
5. Environment Variables definieren.
6. Basislayout erstellen.
7. Routingstruktur vorbereiten.
8. ESLint/Prettier einrichten.

Definition of Done:
- App läuft lokal.
- Deployment nach Vercel möglich.
- Supabase-Verbindung funktioniert.
- Layout für Orga und Helferportal existiert.

## Phase 1 – Datenmodell & Auth

Ziel:
Supabase-Schema und Login-Basis.

Tasks:
1. Supabase Tabellen anlegen.
2. Enums oder Check Constraints für Status/Prioritäten definieren.
3. RLS vorbereiten.
4. Profile-Tabelle mit Auth verbinden.
5. Login-Seite bauen.
6. Orga-Bereich schützen.
7. Demo-Daten seeden.

Definition of Done:
- Admin kann sich einloggen.
- Orga-Seiten sind geschützt.
- Demo-Event ist angelegt.
- Bereiche und Stationen sind vorhanden.

## Phase 2 – Orga Core

Ziel:
Aufgaben und Dashboard.

Tasks:
1. Aufgabenliste bauen.
2. Aufgaben-Detailseite bauen.
3. Statusänderung implementieren.
4. Checklistenpunkte implementieren.
5. Bereichsfilter implementieren.
6. Dashboard-Kacheln bauen.
7. Aufgabenimport vorbereiten.

Definition of Done:
- Aufgaben können angezeigt und gepflegt werden.
- Dashboard zeigt echte Kennzahlen.
- Aufgaben sind nach Bereich/Status/Priorität filterbar.

## Phase 3 – Helferportal Basis

Ziel:
Öffentliches mobiles Portal.

Tasks:
1. /h Startseite bauen.
2. Kachelstruktur implementieren.
3. Knowledge Articles anzeigen.
4. Stationsliste anzeigen.
5. Stationsdetailseite bauen.
6. Ansprechpartnerseite bauen.
7. Feedbackformular vorbereiten.

Definition of Done:
- Helfer können ohne Login Infos abrufen.
- Stationen sind mobil gut lesbar.
- wichtige Regeln sind zugänglich.

## Phase 4 – Live Operations

Ziel:
Incident Board und Tagesmodus.

Tasks:
1. Incident-Formular für Helfer bauen.
2. Incident Board für Orga bauen.
3. Statuswechsel implementieren.
4. Prioritätsfilter implementieren.
5. Bereichsstatus implementieren.
6. Live-Dashboard erweitern.
7. Tagesansichten bauen.
8. Daily Runbooks und Checkpoints anzeigen.

Definition of Done:
- Helfer können Probleme melden.
- Orga kann Meldungen bearbeiten.
- Dashboard zeigt offene kritische Meldungen.
- Tagesmodus ist nutzbar.

## Phase 5 – Feedback & Improvement Loop

Ziel:
Feedback wird planungswirksam.

Tasks:
1. Feedbackliste bauen.
2. Feedbackdetail bauen.
3. Improvement Items bauen.
4. Feedback in Improvement umwandeln.
5. Improvement in Task umwandeln.
6. Statuslogik implementieren.

Definition of Done:
- Feedback kann erfasst werden.
- Feedback kann bewertet werden.
- daraus können Aufgaben entstehen.

## Phase 6 – Helferplan-Import

Ziel:
Dominiks Helferplan integrieren.

Tasks:
1. CSV/XLSX Import für Schichten bauen.
2. Mapping für Stationen/Schichten/Helfer.
3. Import-Vorschau.
4. Schichten speichern.
5. Helfer speichern.
6. Token pro Helfer generieren.
7. persönliche Helferansicht bauen.

Definition of Done:
- Helferplan kann importiert werden.
- Helfer sehen persönliche Schichten per Token-Link.

## Phase 7 – Einkauf Basis

Ziel:
Einkaufsplanung anbinden.

Tasks:
1. Purchase Items Tabelle erstellen.
2. Lieferanten pflegen.
3. Einkauf importieren.
4. Status setzen.
5. kritische Fristen anzeigen.
6. Feedback mit Einkauf verknüpfen.

Definition of Done:
- Einkaufsliste ist sichtbar.
- kritische Bestellungen werden im Dashboard angezeigt.
