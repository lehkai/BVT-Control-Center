# Datenbank Setup

Phase 1 legt die Supabase/PostgreSQL-Basis fuer das BVT Control Center an.

## Reihenfolge

1. `migrations/0001_phase_1_core_schema.sql`
2. `migrations/0002_feedback_loop.sql`
3. `migrations/0003_p0_security_hardening.sql`
4. `migrations/0004_p0_policy_roles.sql`
5. `seed/0001_bvt_2026_demo.sql`

Migration `0003` muss nach `0002` ausgefuehrt werden, da sie die RLS-Policy von
`feedback_items` haertet. Migration `0004` begrenzt alle Policies explizit auf
ihre vorgesehenen Datenbankrollen.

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
