# BVT Control Center - Agent Handoff

Stand: 2026-06-11

## Dokumente

Lies vor jeder Arbeit:

1. `docs/PROJECT_SPECIFICATION.md` fuer das stabile fachliche Soll
2. `PROJECT_STATUS.md` fuer den verifizierten lokalen Ist-Stand
3. `PROJECT_PLAN.md` fuer Reihenfolge und offene Arbeit

Die Spezifikation wird nur geaendert, wenn sich das fachliche Ziel aendert.
Nach einer Umsetzung werden Status und Project Plan aktualisiert.

## Vor dem ersten Edit

1. Pruefe `git status --short`; der Workspace enthaelt gewollte uncommittete
   Aenderungen.
2. Lies die Dateien des betroffenen Features einschliesslich Migrationen,
   Datenzugriff und Server Actions.
3. Verifiziere Annahmen gegen den aktuellen Code.
4. Verwirf keine bestehenden Aenderungen.

## Aktueller Einstieg

Der lokale Workspace ist weiter als der letzte Commit und das bekannte
Production Deployment. Deshalb ist P0 aus `PROJECT_PLAN.md` der naechste
betriebliche Schritt.

Der naechste offene Produktblock ist P1: der Improvement Loop von Feedback ueber
Improvement bis zur erzeugten Aufgabe.

Relevante Einstiegspunkte fuer P1:

- `src/app/orga/feedback/page.tsx`
- `src/app/orga/feedback/actions.ts`
- `src/app/orga/improvements/page.tsx`
- `src/lib/data/feedback.ts`
- `src/lib/data/dashboard.ts`
- `src/db/migrations/0002_feedback_loop.sql`
- `src/types/database.ts`

## Arbeitsregeln

- Keine ausgefuehrte Migration nachtraeglich aendern; neue Migration anlegen.
- Vorhandene Muster in `src/lib/data` und lokalen `actions.ts` verwenden.
- Oeffentliche Formulare serverseitig validieren.
- Neue Tabellen mit RLS, expliziten Policies und Indizes versehen.
- Statuswerte zwischen SQL, TypeScript und UI identisch halten.
- Kleine, zusammenhaengende Aenderungen bevorzugen.

## Verifikation

Vor Abschluss ausfuehren:

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

Danach `PROJECT_STATUS.md` und `PROJECT_PLAN.md` aktualisieren.
