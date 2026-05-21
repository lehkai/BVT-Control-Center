# User Stories

## 1. Orga / Turnierleitung

### US-ORG-001 Dashboard

Als Turnierleitung möchte ich ein Dashboard sehen, damit ich offene Aufgaben, kritische Bereiche und Live-Probleme sofort erkenne.

Akzeptanzkriterien:
- Dashboard zeigt offene Aufgaben.
- Dashboard zeigt dringende/kritische Aufgaben.
- Dashboard zeigt offene Incidents.
- Dashboard zeigt Bereichsstatus.
- Dashboard zeigt Aufgaben ohne Verantwortlichen.
- Dashboard ist mobil und am Desktop nutzbar.

### US-ORG-002 Aufgaben importieren

Als Admin möchte ich den Aufgabenplan aus Excel/CSV importieren, damit wir bestehende Planung nicht manuell übertragen müssen.

Akzeptanzkriterien:
- Datei kann hochgeladen werden.
- Spaltenmapping wird erkannt oder manuell gesetzt.
- Import-Vorschau wird angezeigt.
- Validierungsfehler werden angezeigt.
- Aufgaben werden nach Bestätigung gespeichert.

### US-ORG-003 Aufgaben steuern

Als Bereichsleitung möchte ich Aufgaben meines Bereichs filtern und bearbeiten, damit ich meinen Bereich zuverlässig steuern kann.

Akzeptanzkriterien:
- Filter nach Bereich.
- Filter nach Status.
- Filter nach Priorität.
- Status änderbar.
- Verantwortlicher änderbar.
- Checklistenpunkte abhakbar.

### US-ORG-004 Tagesmodus

Als Turnierleitung möchte ich je Turniertag eine Live-Ansicht sehen, damit ich den aktuellen Tagesbetrieb steuern kann.

Akzeptanzkriterien:
- Tagesansicht enthält Checkpoints.
- Tagesansicht enthält relevante Aufgaben.
- Tagesansicht enthält aktive Meldungen.
- Tagesansicht enthält Bereichsstatus.
- Tagesansicht enthält Koordinator.

## 2. Helfer

### US-HELP-001 Helferstartseite

Als Helfer möchte ich eine einfache mobile Startseite sehen, damit ich schnell finde, was ich brauche.

Akzeptanzkriterien:
- Seite ist ohne App-Installation erreichbar.
- Seite zeigt Kacheln.
- Kacheln: Wichtige Infos, Stationen, Problem melden, Ansprechpartner, Feedback.
- Seite ist mobil optimiert.

### US-HELP-002 Stationsbeschreibung

Als Helfer möchte ich die Beschreibung meiner Station sehen, damit ich weiß, was zu tun ist.

Akzeptanzkriterien:
- Stationen sind sichtbar.
- Jede Station hat eine Detailseite.
- Detailseite enthält Aufgaben, Regeln, Übergabehinweise und Ansprechpartner.
- Inhalte sind ohne Login lesbar, sofern freigegeben.

### US-HELP-003 Problem melden

Als Helfer möchte ich ein Problem schnell melden können, damit die Orga reagieren kann.

Akzeptanzkriterien:
- Formular ist mobil nutzbar.
- Station auswählbar.
- Priorität auswählbar.
- Beschreibung erfassbar.
- optional Name/Telefon.
- Meldung erscheint im Orga-Incident-Board.

### US-HELP-004 Eigene Schicht

Als Helfer möchte ich später über einen persönlichen Link meine Schichten sehen, damit ich weiß, wann und wo ich eingeteilt bin.

Akzeptanzkriterien:
- Zugriff per Token-Link.
- Anzeige eigener Schichten.
- Anzeige Station.
- Anzeige Ansprechpartner.
- Link zur Stationsbeschreibung.
- Check-in möglich.

## 3. Live-Betrieb

### US-LIVE-001 Incident Board

Als Orga-Mitglied möchte ich alle Live-Meldungen in einem Board sehen, damit keine Meldung verloren geht.

Akzeptanzkriterien:
- Meldungen nach Status gruppiert.
- Filter nach Priorität.
- Filter nach Station.
- Status änderbar.
- Verantwortlicher zuweisbar.
- Kommentare möglich.

### US-LIVE-002 Bereichsstatus

Als Turnierleitung möchte ich den Status aller Bereiche sehen, damit ich sofort erkenne, wo Unterstützung gebraucht wird.

Akzeptanzkriterien:
- Stationen/Bereiche haben Status.
- Status farblich unterscheidbar.
- Status kann von berechtigten Personen geändert werden.
- rote Bereiche erscheinen prominent im Dashboard.

## 4. Improvement Loop

### US-IMP-001 Feedback erfassen

Als Orga möchte ich Feedbackpunkte erfassen, damit Verbesserungen nicht verloren gehen.

Akzeptanzkriterien:
- Feedback kann manuell angelegt werden.
- Kategorie kann gesetzt werden.
- Quelle kann gesetzt werden.
- Status kann gesetzt werden.

### US-IMP-002 Verbesserung erzeugen

Als Orga möchte ich aus Feedback eine Verbesserung erzeugen, damit daraus eine konkrete Maßnahme wird.

Akzeptanzkriterien:
- Feedback kann in Improvement umgewandelt werden.
- Entscheidung: übernehmen, ablehnen, später.
- Improvement kann mit Aufgabe verknüpft werden.
- Improvement kann geschlossen werden.