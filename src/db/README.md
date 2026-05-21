# Datenbank Setup

Phase 1 legt die Supabase/PostgreSQL-Basis fuer das BVT Control Center an.

## Reihenfolge

1. `migrations/0001_phase_1_core_schema.sql`
2. `seed/0001_bvt_2026_demo.sql`

## Admin freischalten

Neue Supabase-Auth-User bekommen automatisch ein Profil mit Rolle `viewer`.
Nach dem ersten Login kann ein Admin in Supabase SQL freigeschaltet werden:

```sql
update public.profiles
set role = 'admin'
where email = 'deine-mail@example.com';
```

Orga-Routen erlauben diese Rollen:

- `admin`
- `orga`
- `area_lead`
- `station_lead`
