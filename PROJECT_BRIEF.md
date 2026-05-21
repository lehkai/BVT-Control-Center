# BVT Control Center – Systemkonzept & technische Projektplanung

## 1. Projektname

BVT Control Center

## 2. Projektziel

Das BVT Control Center ist eine mobile-first Web-App/PWA für die Organisation, Helferkoordination und den Live-Betrieb des Bergsträßer Volleyballturniers.

Die Plattform soll die bisher verteilten Informationen aus Aufgabenplanung, Helferplanung, Aufbau-/Abbaudokumentation, Helferinformationen, Feedback, Einkaufsplanung und später Teilnehmerkommunikation in einem zentralen System zusammenführen.

Der Fokus der ersten Version liegt auf:

1. Organisationssteuerung
2. Helferportal
3. Live-Betrieb während Aufbau und Turnier
4. strukturiertem Verbesserungsloop aus Feedback
5. späterer Erweiterbarkeit für Einkauf, Teilnehmerportal, Ergebnisdienst und Kassensystemintegration

## 3. Ausgangslage

Aktuell existieren mehrere getrennte Informationsquellen:

- Projekt- und Aufgabenplan für das Turnier
- Aufbau- und Abbaudokumentation
- Helferinformationen
- Feedbacklisten aus dem Vorjahr
- Einkauf-/Bedarfslisten
- externes Helferplansystem von Dominik
- externes Kassensystem von Dominik
- Kommunikation über WhatsApp, E-Mail und persönliche Abstimmung

Die Aufbaudokumentation zeigt, dass beim Auf- und Abbau Koordination, klare Zuständigkeiten, Schlüsselmanagement, vorbereitete Aufgaben und selbstständige Helfersteuerung zentrale Erfolgsfaktoren sind.  [oai_citation:0‡Turnier_Auf_und_Abbau_2023.pdf](file-service://file-F1Kai799EvhNyq1xgKYKiu)

Die Helferinformationen enthalten viele operative Regeln zu Verhalten, Verpflegung, Kasse, Gelände, Kommunikation, Übernachtung und Jugendschutz. Diese Informationen sollen mobil und einfach zugänglich gemacht werden.  [oai_citation:1‡Helferinfo_2025.pdf](file-service://file-CFxyWFRn4aVLSugcyJP6ms)

Das Feedback 2025 enthält konkrete Verbesserungsmaßnahmen wie frühere Bestellungen, ein Helferportal, elektronische Kasse, bessere Stationsinformationen, Frühstücksanpassungen, längere Spülmobil-Schichten und bessere Nachtbeach-Infrastruktur.  [oai_citation:2‡Feedback - BVT.pdf](sediment://file_00000000043471f4802571a1bebbe71a)  [oai_citation:3‡Feedback - BVT.pdf](sediment://file_00000000043471f4802571a1bebbe71a)

Der bestehende Projektplan enthält bereits Aufgaben, Kategorien, Prioritäten, Status, Verantwortliche, Fälligkeiten und operative Bereiche wie Aufbau, Catering, Gebäude/Infrastruktur, Helfer, Marketing, Turnierdurchführung und Nachbearbeitung.  [oai_citation:4‡Projektplan Turnier 2026 - Gesamtplan.pdf](file-service://file-HJeX9ZkigzoKafxXAvYJo1)

## 4. Produktvision

Das BVT Control Center ist das digitale Turnier-Cockpit für Planung, Helferkoordination und Live-Steuerung.

Es beantwortet jederzeit:

- Was ist offen?
- Was ist kritisch?
- Wer ist verantwortlich?
- Welche Helfer sind wann und wo eingeteilt?
- Wo gibt es gerade ein Problem?
- Welche Informationen brauchen Helfer jetzt?
- Welche Verbesserung aus dem Vorjahr wurde bereits in die Planung überführt?

## 5. Leitprinzipien

1. Mobile-first
   - Die App muss auf Smartphones sehr gut nutzbar sein.
   - Helfer sollen per QR-Code oder Link schnell zugreifen können.

2. Einfachheit vor Vollständigkeit
   - Der MVP soll klare operative Probleme lösen.
   - Keine Überfrachtung durch zu viele Funktionen.

3. PWA statt native App
   - Kein App-Store.
   - Zugriff per Browser.
   - Später optional installierbar als PWA.

4. Integration statt sofortiger Ersatz
   - Dominiks Helferplansystem bleibt zunächst bestehen.
   - Dominiks Kassensystem bleibt zunächst eigenständig.
   - Das BVT Control Center übernimmt zunächst Import, Anzeige, Live-Koordination und spätere Integration.

5. Feedback wird planungswirksam
   - Feedback darf nicht nur gesammelt werden.
   - Jeder relevante Feedbackpunkt muss bewertet, entschieden und ggf. in Aufgabe, Einkaufsregel, Helferplanung oder Dokumentation überführt werden.

6. Live-Betrieb ist zentral
   - Während Aufbau und Turnier muss das System schnell, robust und übersichtlich sein.
   - Ein Incident Board und Bereichsstatus sind zentrale MVP-Funktionen.

## 6. Zielgruppen

### 6.1 Admin

Technische und organisatorische Systemverantwortliche.

Aufgaben:
- Benutzer verwalten
- Rollen vergeben
- Events anlegen
- Stammdaten pflegen
- Importe durchführen
- Systemeinstellungen verwalten

### 6.2 Turnierleitung / Orga-Team

Gesamtverantwortliche für Planung und Durchführung.

Aufgaben:
- Dashboard überwachen
- Aufgaben und Verantwortliche steuern
- Live-Meldungen priorisieren
- kritische Bereiche erkennen
- Entscheidungen treffen
- Feedback bewerten

### 6.3 Bereichsleitung / Stationsleitung

Verantwortliche für konkrete Bereiche wie Catering, Bar, Aufbau, Spülmobil, Turnierleitung, Kasse, Infrastruktur.

Aufgaben:
- eigene Aufgaben sehen und pflegen
- Status des Bereichs setzen
- Meldungen aus dem Bereich bearbeiten
- Helferinformationen prüfen
- Übergaben sicherstellen

### 6.4 Helfer

Personen, die beim Aufbau, Betrieb oder Abbau unterstützen.

Aufgaben:
- eigene Schichten sehen
- Stationsinfos lesen
- wichtige Regeln abrufen
- Ansprechpartner finden
- Probleme melden
- Feedback geben

### 6.5 Teilnehmer / Öffentlichkeit, spätere Version

Mannschaften, Spieler, Gäste.

Aufgaben:
- Turnierinfos abrufen
- Spielplan sehen
- Ergebnisse sehen
- Lageplan nutzen
- Feedback geben