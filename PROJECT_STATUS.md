# Projektstatus

Stand: 2026-05-22

## Aktueller Stand

Das BVT Control Center ist als Next.js App initialisiert, mit Supabase verbunden,
in GitHub versioniert und auf Vercel produktiv deployed.

## Repository

- GitHub: https://github.com/lehkai/BVT-Control-Center
- Branch: `main`
- Basis-Commit der initialen Projektanlage: `31ffe97 Initial BVT Control Center setup`
- Remote: `origin`
- Remote URL: `https://github.com/lehkai/BVT-Control-Center.git`

Neue Pushes auf `main` loesen Vercel-Deployments aus.

## Deployment

- Vercel Project: `lehkai-projects/bvt-control-center`
- Production URL: https://bvt-control-center.vercel.app
- Letzter Production Deploy: erfolgreich
- Deployment ID: `dpl_Fxbstj2uoFLm8SEp2PJKquwv8JAX`
- Deployment Status: `READY`

Gepruefte Routen:

- `/` leitet auf `/h`
- `/h` liefert `200 OK`

## Supabase

- Supabase Project URL: https://ukcjqfhtkcaqbooklmia.supabase.co
- Datenbankmigration ausgefuehrt:
  - `src/db/migrations/0001_phase_1_core_schema.sql`
- Demo-Seed ausgefuehrt:
  - `src/db/seed/0001_bvt_2026_demo.sql`

Die Datenbank enthaelt damit:

- Event `BVT 2026`
- Bereiche
- Stationen
- erste Knowledge Articles
- erste Demo-Aufgaben

Noch offen:

- ersten Auth-User anlegen
- ersten Admin freischalten

Admin-Freischaltung nach Login:

```sql
update public.profiles
set role = 'admin'
where email = 'deine-mail@example.com';
```

## Environment Variables

Lokal:

- `.env.local` ist vorhanden und wird nicht von Git getrackt.
- `.env.example` dokumentiert die benoetigten Variablen.

Vercel:

- `NEXT_PUBLIC_SUPABASE_URL` gesetzt fuer Production, Preview und Development
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` gesetzt fuer Production, Preview und Development

Der `SUPABASE_SERVICE_ROLE_KEY` ist aktuell nicht gesetzt und soll nur fuer
Admin-/Server-Skripte verwendet werden.

## Lokale Entwicklung

Empfohlen:

```bash
docker compose up web
```

Alternative:

```bash
pnpm install
pnpm dev
```

Lokale URL:

```text
http://localhost:3000
```

## Validierung

Zuletzt erfolgreich geprueft:

- `pnpm lint`
- `pnpm exec tsc --noEmit`
- `pnpm build`
- `docker compose config`
- `docker compose build web`
- `docker compose up web`
- Vercel Production Build

## Naechste Schritte

1. Auth-User in Supabase anlegen.
2. User per SQL auf `admin` setzen.
3. Login auf Vercel testen.
4. Phase 2 starten: Orga Core mit Aufgabenliste, Detailseite, Statuswechsel,
   Checklisten und Dashboard-Kennzahlen.
