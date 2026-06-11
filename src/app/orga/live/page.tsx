import {
  AlertTriangle,
  BellDot,
  CheckSquare,
  RadioTower,
} from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/section-header";
import {
  getLivePageData,
  type LiveIncident,
  type LiveStation,
  type LiveTask,
} from "@/lib/data/live";
import type {
  IncidentPriority,
  IncidentStatus,
  StationStatus,
  TaskPriority,
  TaskStatus,
} from "@/types/database";

const taskStatusLabels: Record<TaskStatus, string> = {
  open: "Offen",
  in_progress: "In Arbeit",
  blocked: "Blockiert",
  done: "Erledigt",
  archived: "Archiviert",
};

const taskPriorityLabels: Record<TaskPriority, string> = {
  low: "Niedrig",
  medium: "Mittel",
  important: "Wichtig",
  urgent: "Dringend",
  critical: "Kritisch",
};

const incidentStatusLabels: Record<IncidentStatus, string> = {
  new: "Neu",
  accepted: "Angenommen",
  in_progress: "In Bearbeitung",
  resolved: "Geloest",
  closed: "Geschlossen",
};

const incidentPriorityLabels: Record<IncidentPriority, string> = {
  low: "Niedrig",
  medium: "Mittel",
  high: "Hoch",
  critical: "Kritisch",
};

const stationStatusLabels: Record<StationStatus, string> = {
  not_started: "Nicht gestartet",
  green: "Gruen",
  yellow: "Gelb",
  red: "Rot",
  done: "Erledigt",
};

const stationStatusStyles: Record<StationStatus, string> = {
  not_started: "border-stone-200 bg-stone-50 text-stone-700",
  green: "border-emerald-200 bg-emerald-50 text-emerald-700",
  yellow: "border-yellow-200 bg-yellow-50 text-yellow-800",
  red: "border-red-200 bg-red-50 text-red-700",
  done: "border-sky-200 bg-sky-50 text-sky-700",
};

export default async function LivePage() {
  const data = await getLivePageData();

  return (
    <>
      <SectionHeader
        eyebrow="Orga"
        title="Live"
        description="Aktuelle Lage aus Aufgaben, Meldungen und Stationsstatus."
      />

      {data.source === "placeholder" ? (
        <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Supabase ist lokal noch nicht konfiguriert. Sobald die Environment
          Variables gesetzt sind, erscheint hier die Live-Lage.
        </div>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          href="/orga/tasks"
          icon={<CheckSquare className="size-5" aria-hidden="true" />}
          label="Offene Aufgaben"
          value={data.metrics.openTasks}
        />
        <MetricCard
          href="/orga/tasks?priority=urgent-critical"
          icon={<AlertTriangle className="size-5" aria-hidden="true" />}
          label="Kritische Aufgaben"
          value={data.metrics.criticalTasks}
        />
        <MetricCard
          href="/orga/incidents"
          icon={<BellDot className="size-5" aria-hidden="true" />}
          label="Offene Meldungen"
          value={data.metrics.openIncidents}
        />
        <MetricCard
          href="/orga/stations"
          icon={<RadioTower className="size-5" aria-hidden="true" />}
          label="Stationen rot"
          value={data.metrics.redStations}
        />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1fr_1fr]">
        <LivePanel
          actionHref="/orga/tasks?priority=urgent-critical"
          actionLabel="Aufgaben öffnen"
          title="Kritische Aufgaben"
        >
          {data.criticalTasks.length ? (
            <div className="grid gap-3">
              {data.criticalTasks.map((task) => (
                <TaskItem key={task.id} task={task} />
              ))}
            </div>
          ) : (
            <EmptyState text="Keine dringenden oder kritischen Aufgaben offen." />
          )}
        </LivePanel>

        <LivePanel
          actionHref="/orga/incidents"
          actionLabel="Meldungen öffnen"
          title="Offene Meldungen"
        >
          {data.openIncidents.length ? (
            <div className="grid gap-3">
              {data.openIncidents.map((incident) => (
                <IncidentItem key={incident.id} incident={incident} />
              ))}
            </div>
          ) : (
            <EmptyState text="Keine offenen Live-Meldungen." />
          )}
        </LivePanel>
      </div>

      <LivePanel
        actionHref="/orga/stations"
        actionLabel="Stationen öffnen"
        className="mt-5"
        title="Stationen mit Aufmerksamkeit"
      >
        {data.attentionStations.length ? (
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {data.attentionStations.map((station) => (
              <StationItem key={station.id} station={station} />
            ))}
          </div>
        ) : (
          <EmptyState text="Keine roten oder gelben Stationen." />
        )}
      </LivePanel>
    </>
  );
}

function MetricCard({
  href,
  icon,
  label,
  value,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  value: number;
}) {
  return (
    <Link
      className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm hover:border-emerald-200 hover:shadow-md"
      href={href}
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-stone-600">{label}</p>
        <span className="text-emerald-700">{icon}</span>
      </div>
      <p className="mt-3 text-3xl font-semibold text-stone-950">{value}</p>
    </Link>
  );
}

function LivePanel({
  actionHref,
  actionLabel,
  children,
  className = "",
  title,
}: {
  actionHref: string;
  actionLabel: string;
  children: React.ReactNode;
  className?: string;
  title: string;
}) {
  return (
    <section
      className={`rounded-lg border border-stone-200 bg-white p-4 shadow-sm ${className}`}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-stone-950">{title}</h3>
        <Link
          className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          href={actionHref}
        >
          {actionLabel}
        </Link>
      </div>
      {children}
    </section>
  );
}

function TaskItem({ task }: { task: LiveTask }) {
  return (
    <Link
      className="block rounded-md border border-stone-200 bg-stone-50 p-3 hover:border-emerald-200 hover:bg-emerald-50"
      href={`/orga/tasks/${task.id}`}
    >
      <div className="flex flex-wrap gap-2">
        <Badge tone={task.priority === "critical" ? "red" : "orange"}>
          {taskPriorityLabels[task.priority]}
        </Badge>
        <Badge tone="neutral">{taskStatusLabels[task.status]}</Badge>
      </div>
      <p className="mt-2 font-semibold leading-6 text-stone-950">
        {task.title}
      </p>
      <p className="mt-1 text-sm text-stone-600">
        {task.areaName ?? "Ohne Bereich"} · {formatDate(task.dueDate)}
      </p>
    </Link>
  );
}

function IncidentItem({ incident }: { incident: LiveIncident }) {
  return (
    <Link
      className="block rounded-md border border-stone-200 bg-stone-50 p-3 hover:border-emerald-200 hover:bg-emerald-50"
      href={`/orga/incidents/${incident.id}`}
    >
      <div className="flex flex-wrap gap-2">
        <Badge tone={incident.priority === "critical" ? "red" : "orange"}>
          {incidentPriorityLabels[incident.priority]}
        </Badge>
        <Badge tone="neutral">{incidentStatusLabels[incident.status]}</Badge>
      </div>
      <p className="mt-2 font-semibold leading-6 text-stone-950">
        {incident.title}
      </p>
      <p className="mt-1 text-sm text-stone-600">
        {incident.stationName ?? incident.areaName ?? "Allgemein"} ·{" "}
        {formatDateTime(incident.createdAt)}
      </p>
    </Link>
  );
}

function StationItem({ station }: { station: LiveStation }) {
  return (
    <div className="rounded-md border border-stone-200 bg-stone-50 p-3">
      <Badge
        className={stationStatusStyles[station.status]}
        tone={station.status === "red" ? "red" : "yellow"}
      >
        {stationStatusLabels[station.status]}
      </Badge>
      <p className="mt-2 font-semibold leading-6 text-stone-950">
        {station.name}
      </p>
      <p className="mt-1 text-sm text-stone-600">
        {station.areaName ?? "Ohne Bereich"}
        {station.location ? ` · ${station.location}` : ""}
      </p>
    </div>
  );
}

function Badge({
  children,
  className,
  tone,
}: {
  children: React.ReactNode;
  className?: string;
  tone: "neutral" | "orange" | "red" | "yellow";
}) {
  const fallbackStyles = {
    neutral: "border-stone-200 bg-white text-stone-600",
    orange: "border-orange-200 bg-orange-50 text-orange-800",
    red: "border-red-200 bg-red-50 text-red-700",
    yellow: "border-yellow-200 bg-yellow-50 text-yellow-800",
  };

  return (
    <span
      className={`inline-flex min-h-7 items-center rounded-full border px-2.5 text-xs font-semibold ${
        className ?? fallbackStyles[tone]
      }`}
    >
      {children}
    </span>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-md border border-dashed border-stone-300 bg-stone-50 p-4 text-sm leading-6 text-stone-600">
      {text}
    </div>
  );
}

function formatDate(value: string | null) {
  if (!value) {
    return "Ohne Datum";
  }

  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(value));
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}
