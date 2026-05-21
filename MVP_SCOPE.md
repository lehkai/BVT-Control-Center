# MVP 1 – Orga, Helfer & Live-Betrieb

## 1. MVP-Ziel

Der MVP soll beim nächsten Turnier praktisch nutzbar sein und drei Kernprobleme lösen:

1. Orga-Team sieht Aufgaben, Status, Zuständigkeiten und kritische Punkte.
2. Helfer finden mobil ihre Informationen, Stationen, Regeln und später ihre Schichten.
3. Während Aufbau und Turnier können Probleme strukturiert gemeldet, verfolgt und gelöst werden.

## 2. MVP-Module

### P0 – Muss in Version 1 enthalten sein

#### 2.1 Orga-Dashboard

Das Dashboard ist die Startseite für das Orga-Team.

Inhalte:
- offene Aufgaben
- dringende Aufgaben
- Aufgaben ohne Verantwortliche
- kritische Deadlines
- offene Live-Meldungen
- Bereichsstatus
- offene Feedback-/Verbesserungspunkte
- Tagesmodus für Aufbau/Turnier

#### 2.2 Aufgaben & Checklisten

Funktionen:
- Aufgaben aus Excel/CSV importieren
- Aufgaben anzeigen
- nach Bereich, Status, Priorität, Verantwortlichem und Fälligkeit filtern
- Aufgabenstatus ändern
- Verantwortliche zuweisen
- Checklistenpunkte anzeigen und abhaken
- Aufgaben einem Turniertag zuordnen

Status:
- offen
- in Arbeit
- blockiert
- erledigt
- archiviert

Prioritäten:
- niedrig
- mittel
- wichtig
- dringend
- kritisch

#### 2.3 Bereiche und Stationen

Bereiche:
- Allgemeines
- Aufbau
- Gebäude/Infrastruktur
- Catering
- Bar
- Helfer
- Marketing/Kommunikation
- Turnierdurchführung
- Abbau
- Nachbearbeitung

Stationen:
- Turnierleitung
- Geschäftsstelle
- Kasse
- Bierzelt/Theke
- Bar/Schütthütt
- Essenszelt
- Grill
- Frühstück
- Spülmobil
- Parkplatz
- Nachtbeach
- Aufbau Zelt
- Aufbau Strom/Wasser
- Bühne/DJ
- Müll/Ordnung
- Sanitäts-/Sicherheitskontakt

#### 2.4 Helferportal Basis

Öffentliche mobile Helferseite mit Kachelstruktur.

Startseite:
- Meine Schicht, später per Token
- Wichtige Infos
- Stationen
- Problem melden
- Ansprechpartner
- Lageplan
- Feedback geben

Im ersten MVP darf „Meine Schicht“ noch leer oder vorbereitet sein, falls der Helferplanimport noch nicht fertig ist.

#### 2.5 Wissensbereich

Inhalte:
- Helferinfo
- allgemeine Regeln
- Verpflegung
- Kassenregeln
- Parken
- Feuerverbot
- Übernachtung
- Jugendschutz
- Stationsbeschreibungen
- Aufbau-/Abbauhinweise

Die Helferinfo 2025 enthält bereits Regeln zu Pünktlichkeit, Sauberkeit, Pfand, Müll, Kasse, Verpflegung, Kommunikation, Parken, Feuerverbot und Jugendschutz. Diese Inhalte werden als strukturierte Knowledge Articles in das System überführt.  [oai_citation:5‡Helferinfo_2025.pdf](file-service://file-CFxyWFRn4aVLSugcyJP6ms)  [oai_citation:6‡Helferinfo_2025.pdf](file-service://file-CFxyWFRn4aVLSugcyJP6ms)

#### 2.6 Live-Meldungen / Incident Board

Funktionen:
- Problem melden
- Bereich/Station auswählen
- Priorität setzen
- Status verfolgen
- Verantwortlichen zuweisen
- Kommentare hinzufügen
- Meldung abschließen

Status:
- neu
- angenommen
- in Bearbeitung
- gelöst
- geschlossen

Prioritäten:
- niedrig
- mittel
- hoch
- kritisch

Beispiele:
- Kasse braucht Wechselgeld
- Mülltonnen voll
- Klopapier leer
- Wasserproblem am Spülmobil
- Stromausfall
- Helfer fehlt
- Sanitäter/Sicherheit benötigt
- Getränke fast leer
- Schild fehlt

#### 2.7 Live-Tagesmodus

Für jeden relevanten Turniertag gibt es eine eigene operative Ansicht.

Tage:
- Dienstag: Aufbau Zelt / Schütthütt
- Donnerstag: Infrastruktur, Kühlwagen, Strom, Wasser
- Freitag: finaler Aufbau, Anreise, erste Schichten
- Samstag: Hauptturniertag
- Sonntag: Turnier, Abbau
- Montag: Rückbau, Reinigung, Rückgabe

Je Tagesansicht:
- Tagesziel
- Koordinator
- kritische Aufgaben
- aktive Stationen
- offene Meldungen
- nächste Lieferungen
- Helferbedarf
- Checkpoints

Die Aufbaudokumentation beschreibt genau solche tagesbezogenen Abläufe, u. a. Dienstag für Zelt/Schütthütt sowie Donnerstag/Freitag für Kühlwagen, Lagerraum, Wasser, Strom, Bühne, Grillzelte, Turnierleitungszelt, Spülmobil und Felder.  [oai_citation:7‡Turnier_Auf_und_Abbau_2023.pdf](file-service://file-F1Kai799EvhNyq1xgKYKiu)  [oai_citation:8‡Turnier_Auf_und_Abbau_2023.pdf](file-service://file-F1Kai799EvhNyq1xgKYKiu)

#### 2.8 Feedback → Verbesserung

Funktionen:
- Feedbackpunkte erfassen
- Quelle markieren
- Kategorie setzen
- Status setzen
- Entscheidung treffen: übernehmen / ablehnen / später prüfen
- daraus Aufgabe, Wissensartikel oder Planungsnotiz erzeugen

Das Feedback 2025 enthält konkrete Anforderungen an Helferportal, interne Kommunikation, Einkauf, Frühstück, Spülmobil, Nachtbeach und Turnierleitung. Diese Punkte sollen nicht verloren gehen, sondern in planbare Verbesserungen überführt werden.  [oai_citation:9‡Feedback - BVT.pdf](sediment://file_00000000043471f4802571a1bebbe71a)  [oai_citation:10‡Feedback - BVT.pdf](sediment://file_00000000043471f4802571a1bebbe71a)

## 3. P1 – Direkt nach MVP 1

### 3.1 Helferplan-Import

Ziel:
- Export aus Dominiks Helferplansystem importieren.
- Schichten und Zuweisungen im BVT Control Center anzeigen.
- Live-Koordination übernehmen.

MVP-Import über CSV/XLSX.

Felder:
- Station
- Schichtname
- Startzeit
- Endzeit
- benötigte Helfer
- eingetragene Helfer
- Mannschaft
- Kontaktperson
- Bemerkung

### 3.2 Persönliche Helferansicht

Route:
- /h/me/[token]

Inhalte:
- Name
- nächste Schicht
- alle eigenen Schichten
- Station
- Stationsbeschreibung
- Ansprechpartner
- Check-in Button
- Problem melden

### 3.3 Check-in / Check-out

Funktionen:
- Helfer kommt an
- Helfer beginnt Schicht
- Helfer beendet Schicht
- fehlende Helfer werden sichtbar

### 3.4 Bereichsstatus

Jede Station und jeder Bereich bekommt einen Live-Status.

Status:
- grau = nicht gestartet
- grün = läuft
- gelb = Aufmerksamkeit nötig
- rot = Problem
- fertig = abgeschlossen

### 3.5 Einkauf Basis

Funktionen:
- Einkaufsartikel importieren
- Lieferanten pflegen
- Bestellstatus setzen
- kritische Fristen anzeigen
- Feedback mit Einkaufsartikeln verknüpfen

## 4. P2 – spätere Versionen

- Teilnehmerportal
- Spielplan und Ergebnisdienst
- Kassensystem-Reporting
- automatische Nachbestellhinweise
- Push-Benachrichtigungen
- KI-gestützte Feedbackanalyse
- automatische Helferbedarfserkennung
- PDF-/Excel-Exporte
- QR-Codes je Station
- Offline-Modus für kritische Helferinfos