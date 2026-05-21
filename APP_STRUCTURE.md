# App-Struktur

## 1. Orga-Bereich

Alle Orga-Seiten benötigen Login.

Routes:

/orga/dashboard
/orga/tasks
/orga/tasks/[id]
/orga/live
/orga/live/[day]
/orga/incidents
/orga/incidents/[id]
/orga/areas
/orga/stations
/orga/stations/[id]
/orga/helpers
/orga/shifts
/orga/knowledge
/orga/knowledge/[id]
/orga/feedback
/orga/feedback/[id]
/orga/improvements
/orga/improvements/[id]
/orga/imports
/orga/settings

## 2. Helferportal

Öffentlich oder per Token erreichbar.

Routes:

/h
/h/info
/h/stations
/h/stations/[slug]
/h/report
/h/contacts
/h/map
/h/feedback
/h/me/[token]

## 3. Späteres Teilnehmerportal

Routes:

/public
/public/info
/public/schedule
/public/results
/public/map
/public/rules
/public/news
/public/feedback