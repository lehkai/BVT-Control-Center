# BVT Control Center

Mobile-first Web-App/PWA fuer Organisation, Helferkoordination und Live-Betrieb des Bergstraesser Volleyballturniers.

Verbindliche Projektgrundlage fuer Menschen und AI Agents:

- [Projektspezifikation](docs/PROJECT_SPECIFICATION.md)
- [Aktueller Projektstatus](PROJECT_STATUS.md)
- [Project Plan](PROJECT_PLAN.md)
- [Agent Handoff](docs/AGENT_HANDOFF.md)

Die Projektspezifikation beschreibt das stabile Soll. Der Projektstatus ist das
laufende Ist-Dokument; der Project Plan enthaelt die priorisierte offene Arbeit.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase
- PostgreSQL
- Vercel

## Lokales Setup

Empfohlen fuer eine portable Umgebung mit OrbStack/Docker:

```bash
docker compose up web
```

Die App laeuft danach unter [http://localhost:3000](http://localhost:3000).

Alternativ direkt auf dem Host:

```bash
pnpm install
pnpm dev
```

Die App laeuft danach unter [http://localhost:3000](http://localhost:3000).

Falls `pnpm` in der Shell noch nicht gefunden wird:

```bash
source ~/.zshrc
```

In der Codex-App-Umgebung kann fuer lokale Builds die gebuendelte Node-Runtime noetig sein:

```bash
export PATH="/Users/kai/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:/Users/kai/Library/pnpm/bin:$PATH"
pnpm dev
```

## Environment Variables

Lege lokal eine `.env.local` an. Vorlage:

```bash
cp .env.example .env.local
```

Variablen:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

Fuer die App selbst reichen `NEXT_PUBLIC_SUPABASE_URL` und
`NEXT_PUBLIC_SUPABASE_ANON_KEY`. Den `SUPABASE_SERVICE_ROLE_KEY` nur fuer
Admin-/Server-Skripte verwenden und niemals ins Frontend geben.

## Docker / Proxmox

Die lokale Entwicklung laeuft ueber `compose.yaml` im Service `web`.

```bash
docker compose up web
```

Ein Production-Image kann ueber das `runner`-Target gebaut werden:

```bash
docker compose --profile prod build web-prod
docker compose --profile prod up web-prod
```

Die Supabase-Instanz bleibt extern. Dadurch kann derselbe Container spaeter auf
Proxmox laufen, solange die `.env.local` bzw. entsprechende Environment
Variables gesetzt sind.

## Phase 0 Status

- Next.js Projekt initialisiert
- Tailwind CSS eingerichtet
- shadcn/ui initialisiert
- Supabase Client-Helfer angelegt
- Orga- und Helferportal-Basislayouts erstellt
- Routenstruktur vorbereitet
- Environment Variables dokumentiert

## Phase 1 Datenbank

SQL-Dateien liegen unter [src/db](src/db):

1. `src/db/migrations/0001_phase_1_core_schema.sql`
2. `src/db/migrations/0002_feedback_loop.sql`
3. `src/db/migrations/0003_p0_security_hardening.sql`
4. `src/db/migrations/0004_p0_policy_roles.sql`
5. `src/db/seed/0001_bvt_2026_demo.sql`

Neue Auth-User werden automatisch als `viewer` in `profiles` angelegt. Fuer den ersten Admin nach dem Login:

```sql
update public.profiles
set role = 'admin'
where email = 'deine-mail@example.com';
```

## Deployment

- GitHub: https://github.com/lehkai/BVT-Control-Center
- Vercel Production: https://bvt-control-center.vercel.app
- Supabase: https://ukcjqfhtkcaqbooklmia.supabase.co

Details stehen in [PROJECT_STATUS.md](PROJECT_STATUS.md).
