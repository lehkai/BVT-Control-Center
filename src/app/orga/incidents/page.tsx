import { AlertTriangle, Filter, RotateCcw, UserRound } from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/section-header";
import {
  getIncidentsPageData,
  incidentPriorities,
  incidentStatuses,
  parseIncidentFilters,
  type IncidentListItem,
} from "@/lib/data/incidents";
import type { IncidentPriority, IncidentStatus } from "@/types/database";
import { updateIncidentStatus } from "./actions";

const statusLabels: Record<IncidentStatus, string> = {
  new: "Neu",
  accepted: "Angenommen",
  in_progress: "In Bearbeitung",
  resolved: "Geloest",
  closed: "Geschlossen",
};

const priorityLabels: Record<IncidentPriority, string> = {
  low: "Niedrig",
  medium: "Mittel",
  high: "Hoch",
  critical: "Kritisch",
};

const statusStyles: Record<IncidentStatus, string> = {
  new: "border-red-200 bg-red-50 text-red-700",
  accepted: "border-amber-200 bg-amber-50 text-amber-800",
  in_progress: "border-sky-200 bg-sky-50 text-sky-700",
  resolved: "border-emerald-200 bg-emerald-50 text-emerald-700",
  closed: "border-stone-200 bg-stone-100 text-stone-500",
};

const priorityStyles: Record<IncidentPriority, string> = {
  low: "border-stone-200 bg-white text-stone-600",
  medium: "border-blue-200 bg-blue-50 text-blue-700",
  high: "border-orange-200 bg-orange-50 text-orange-800",
  critical: "border-red-200 bg-red-50 text-red-700",
};

type IncidentsPageProps = {
  searchParams?: Promise<{
    status?: string | string[];
    priority?: string | string[];
    area?: string | string[];
  }>;
};

export default async function IncidentsPage({
  searchParams,
}: IncidentsPageProps) {
  const params = (await searchParams) ?? {};
  const filters = parseIncidentFilters(params);
  const data = await getIncidentsPageData(filters);

  return (
    <>
      <SectionHeader
        eyebrow="Orga"
        title="Meldungen"
        description="Live-Meldungen aus dem Helferportal priorisieren und bearbeiten."
      />

      {data.source === "placeholder" ? (
        <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Supabase ist lokal noch nicht konfiguriert. Sobald die Environment
          Variables gesetzt sind, erscheinen hier die Meldungen.
        </div>
      ) : null}

      <form
        action="/orga/incidents"
        className="mb-5 grid gap-3 rounded-lg border border-stone-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_1fr_1fr_auto_auto]"
      >
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
            Status
          </span>
          <select
            className="mt-2 h-11 w-full rounded-md border border-stone-300 bg-white px-3 text-sm outline-none ring-emerald-600 focus:ring-2"
            name="status"
            defaultValue={filters.status ?? ""}
          >
            <option value="">Alle</option>
            {incidentStatuses.map((status) => (
              <option key={status} value={status}>
                {statusLabels[status]}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
            Prioritaet
          </span>
          <select
            className="mt-2 h-11 w-full rounded-md border border-stone-300 bg-white px-3 text-sm outline-none ring-emerald-600 focus:ring-2"
            name="priority"
            defaultValue={filters.priority ?? ""}
          >
            <option value="">Alle</option>
            {incidentPriorities.map((priority) => (
              <option key={priority} value={priority}>
                {priorityLabels[priority]}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
            Bereich
          </span>
          <select
            className="mt-2 h-11 w-full rounded-md border border-stone-300 bg-white px-3 text-sm outline-none ring-emerald-600 focus:ring-2"
            name="area"
            defaultValue={filters.areaId ?? ""}
          >
            <option value="">Alle</option>
            {data.areas.map((area) => (
              <option key={area.id} value={area.id}>
                {area.name}
              </option>
            ))}
          </select>
        </label>

        <button className="inline-flex h-11 items-center justify-center gap-2 self-end rounded-md bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800">
          <Filter className="size-4" aria-hidden="true" />
          Filtern
        </button>
        <Link
          className="inline-flex h-11 items-center justify-center gap-2 self-end rounded-md border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-700 hover:bg-stone-50"
          href="/orga/incidents"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Zuruecksetzen
        </Link>
      </form>

      <div className="mb-3 text-sm text-stone-600">
        {data.incidents.length === 1
          ? "1 Meldung"
          : `${data.incidents.length} Meldungen`}
      </div>

      {data.incidents.length ? (
        <div className="grid gap-3">
          {data.incidents.map((incident) => (
            <IncidentCard key={incident.id} incident={incident} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-stone-300 bg-white p-6 text-sm leading-6 text-stone-600">
          Keine Meldungen fuer diese Filter gefunden.
        </div>
      )}
    </>
  );
}

function IncidentCard({ incident }: { incident: IncidentListItem }) {
  const updateStatusAction = updateIncidentStatus.bind(null, incident.id);

  return (
    <article className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap gap-2">
        <Badge className={statusStyles[incident.status]}>
          {statusLabels[incident.status]}
        </Badge>
        <Badge className={priorityStyles[incident.priority]}>
          {priorityLabels[incident.priority]}
        </Badge>
      </div>

      <div className="mt-3 grid gap-4 lg:grid-cols-[1fr_auto]">
        <div>
          <Link
            className="text-lg font-semibold leading-7 text-stone-950 hover:text-emerald-700"
            href={`/orga/incidents/${incident.id}`}
          >
            {incident.title}
          </Link>
          {incident.description ? (
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-600">
              {incident.description}
            </p>
          ) : null}
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-stone-600">
            <span>{incident.areaName ?? "Allgemein"}</span>
            {incident.stationName ? <span>{incident.stationName}</span> : null}
            {incident.reportedByName ? (
              <span className="inline-flex items-center gap-1.5">
                <UserRound className="size-4" aria-hidden="true" />
                {incident.reportedByName}
              </span>
            ) : null}
            <span>{formatDateTime(incident.createdAt)}</span>
          </div>
        </div>

        <form action={updateStatusAction} className="min-w-52">
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
              Status
            </span>
            <select
              className="mt-2 h-10 w-full rounded-md border border-stone-300 bg-white px-3 text-sm outline-none ring-emerald-600 focus:ring-2"
              name="status"
              defaultValue={incident.status}
            >
              {incidentStatuses.map((status) => (
                <option key={status} value={status}>
                  {statusLabels[status]}
                </option>
              ))}
            </select>
          </label>
          <button className="mt-2 inline-flex h-10 w-full items-center justify-center rounded-md bg-emerald-700 px-3 text-sm font-semibold text-white hover:bg-emerald-800">
            Speichern
          </button>
        </form>
      </div>
    </article>
  );
}

function Badge({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`inline-flex min-h-7 items-center gap-1 rounded-full border px-2.5 text-xs font-semibold ${className}`}
    >
      <AlertTriangle className="size-3.5" aria-hidden="true" />
      {children}
    </span>
  );
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}
