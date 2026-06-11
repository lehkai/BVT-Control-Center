import {
  AlertTriangle,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  MapPin,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionHeader } from "@/components/ui/section-header";
import { getIncidentDetail, incidentStatuses } from "@/lib/data/incidents";
import type { IncidentPriority, IncidentStatus } from "@/types/database";
import { updateIncidentStatus } from "../actions";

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

type IncidentDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function IncidentDetailPage({
  params,
}: IncidentDetailPageProps) {
  const { id } = await params;
  const incident = await getIncidentDetail(id);

  if (!incident) {
    notFound();
  }

  const updateStatusAction = updateIncidentStatus.bind(null, incident.id);

  return (
    <>
      <Link
        className="mb-5 inline-flex h-10 items-center gap-2 rounded-md border border-stone-300 bg-white px-3 text-sm font-semibold text-stone-700 hover:bg-stone-50"
        href="/orga/incidents"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Zur Meldungsliste
      </Link>

      <SectionHeader
        eyebrow="Meldung"
        title={incident.title}
        description={incident.description ?? "Keine Beschreibung hinterlegt."}
      />

      <div className="grid gap-4 xl:grid-cols-[1fr_20rem]">
        <section className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap gap-2">
            <Badge className={statusStyles[incident.status]} icon="status">
              {statusLabels[incident.status]}
            </Badge>
            <Badge className={priorityStyles[incident.priority]} icon="priority">
              {priorityLabels[incident.priority]}
            </Badge>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <InfoItem label="Bereich" value={incident.areaName ?? "Allgemein"} />
            <InfoItem label="Station" value={incident.stationName ?? "Keine"} />
            <InfoItem
              label="Gemeldet von"
              value={incident.reportedByName ?? "Nicht angegeben"}
            />
            <InfoItem
              label="Zugewiesen"
              value={incident.assignedToName ?? "Noch nicht zugewiesen"}
            />
            <InfoItem
              label="Erstellt"
              value={formatDateTime(incident.createdAt)}
            />
            <InfoItem
              label="Aktualisiert"
              value={formatDateTime(incident.updatedAt)}
            />
          </div>

          <form
            action={updateStatusAction}
            className="mt-6 border-t border-stone-200 pt-6"
          >
            <label className="block max-w-sm">
              <span className="text-sm font-semibold text-stone-800">
                Status aendern
              </span>
              <select
                className="mt-2 h-11 w-full rounded-md border border-stone-300 bg-white px-3 text-sm outline-none ring-emerald-600 focus:ring-2"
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
            <button className="mt-3 inline-flex h-10 items-center justify-center rounded-md bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800">
              Status speichern
            </button>
          </form>
        </section>

        <aside className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-stone-500">
            Live-Kontext
          </h3>
          <div className="mt-4 grid gap-3 text-sm text-stone-700">
            <p className="flex items-center gap-2">
              <UserRound className="size-4 text-stone-500" aria-hidden="true" />
              {incident.reportedByName ?? "Anonyme Meldung"}
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="size-4 text-stone-500" aria-hidden="true" />
              {incident.stationName ?? incident.areaName ?? "Kein Ort"}
            </p>
            <p className="flex items-center gap-2">
              <CalendarDays
                className="size-4 text-stone-500"
                aria-hidden="true"
              />
              {formatDateTime(incident.createdAt)}
            </p>
            {incident.resolvedAt ? (
              <p className="flex items-center gap-2">
                <CheckCircle2
                  className="size-4 text-emerald-600"
                  aria-hidden="true"
                />
                Geloest {formatDateTime(incident.resolvedAt)}
              </p>
            ) : null}
          </div>
        </aside>
      </div>
    </>
  );
}

function Badge({
  className,
  children,
  icon,
}: {
  className: string;
  children: React.ReactNode;
  icon: "priority" | "status";
}) {
  const Icon = icon === "status" ? CheckCircle2 : AlertTriangle;

  return (
    <span
      className={`inline-flex min-h-7 items-center gap-1 rounded-full border px-2.5 text-xs font-semibold ${className}`}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {children}
    </span>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-stone-200 bg-stone-50 p-3">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
        {label}
      </p>
      <p className="mt-2 text-sm font-medium text-stone-900">{value}</p>
    </div>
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
