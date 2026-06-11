import { AlertCircle, CheckSquare, RadioTower, UserRound } from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/section-header";
import { getAreasPageData, type OrgaArea } from "@/lib/data/operations";

export default async function AreasPage() {
  const data = await getAreasPageData();

  return (
    <>
      <SectionHeader
        eyebrow="Orga"
        title="Bereiche"
        description="Bereichslage mit Stationen, offenen Aufgaben und Live-Meldungen."
      />

      {data.source === "placeholder" ? (
        <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Supabase ist lokal noch nicht konfiguriert. Sobald die Environment
          Variables gesetzt sind, erscheinen hier die Bereiche.
        </div>
      ) : null}

      {data.areas.length ? (
        <div className="grid gap-3 lg:grid-cols-2">
          {data.areas.map((area) => (
            <AreaCard key={area.id} area={area} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-stone-300 bg-white p-6 text-sm leading-6 text-stone-600">
          Noch keine Bereiche hinterlegt.
        </div>
      )}
    </>
  );
}

function AreaCard({ area }: { area: OrgaArea }) {
  return (
    <article className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold leading-7 text-stone-950">
            {area.name}
          </h3>
          {area.description ? (
            <p className="mt-2 text-sm leading-6 text-stone-600">
              {area.description}
            </p>
          ) : null}
        </div>
        <span className={areaBadgeClass(area)}>
          {area.redStations
            ? "Rot"
            : area.yellowStations
              ? "Gelb"
              : "Stabil"}
        </span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Metric
          href="/orga/stations"
          icon={<RadioTower className="size-4" aria-hidden="true" />}
          label="Stationen"
          value={`${area.stationCount}`}
        />
        <Metric
          href={`/orga/tasks?area=${area.id}`}
          icon={<CheckSquare className="size-4" aria-hidden="true" />}
          label="Offene Aufgaben"
          value={`${area.openTasks}`}
        />
        <Metric
          href={`/orga/incidents?area=${area.id}`}
          icon={<AlertCircle className="size-4" aria-hidden="true" />}
          label="Offene Meldungen"
          value={`${area.openIncidents}`}
        />
        <Metric
          icon={<UserRound className="size-4" aria-hidden="true" />}
          label="Verantwortlich"
          value={area.responsibleName ?? "Offen"}
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
        <span className="rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-red-700">
          {area.redStations} rot
        </span>
        <span className="rounded-full border border-yellow-200 bg-yellow-50 px-2.5 py-1 text-yellow-800">
          {area.yellowStations} gelb
        </span>
      </div>
    </article>
  );
}

function Metric({
  href,
  icon,
  label,
  value,
}: {
  href?: string;
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  const content = (
    <>
      <span className="text-stone-500">{icon}</span>
      <span className="min-w-0">
        <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
          {label}
        </span>
        <span className="mt-1 block truncate text-sm font-semibold text-stone-900">
          {value}
        </span>
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        className="flex min-h-16 items-center gap-3 rounded-md border border-stone-200 bg-stone-50 px-3 hover:border-emerald-200 hover:bg-emerald-50"
        href={href}
      >
        {content}
      </Link>
    );
  }

  return (
    <div className="flex min-h-16 items-center gap-3 rounded-md border border-stone-200 bg-stone-50 px-3">
      {content}
    </div>
  );
}

function areaBadgeClass(area: OrgaArea) {
  if (area.redStations) {
    return "shrink-0 rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700";
  }

  if (area.yellowStations) {
    return "shrink-0 rounded-full border border-yellow-200 bg-yellow-50 px-2.5 py-1 text-xs font-semibold text-yellow-800";
  }

  return "shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700";
}
