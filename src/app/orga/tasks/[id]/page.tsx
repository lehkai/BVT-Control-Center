import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Circle,
  MapPin,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionHeader } from "@/components/ui/section-header";
import { getTaskDetail, taskStatuses } from "@/lib/data/tasks";
import type { TaskPriority, TaskStatus } from "@/types/database";
import {
  toggleChecklistItem,
  updateTaskProgress,
  updateTaskStatus,
} from "./actions";

const statusLabels: Record<TaskStatus, string> = {
  open: "Offen",
  in_progress: "In Arbeit",
  blocked: "Blockiert",
  done: "Erledigt",
  archived: "Archiviert",
};

const priorityLabels: Record<TaskPriority, string> = {
  low: "Niedrig",
  medium: "Mittel",
  important: "Wichtig",
  urgent: "Dringend",
  critical: "Kritisch",
};

const statusStyles: Record<TaskStatus, string> = {
  open: "border-stone-200 bg-stone-50 text-stone-700",
  in_progress: "border-sky-200 bg-sky-50 text-sky-700",
  blocked: "border-red-200 bg-red-50 text-red-700",
  done: "border-emerald-200 bg-emerald-50 text-emerald-700",
  archived: "border-stone-200 bg-stone-100 text-stone-500",
};

const priorityStyles: Record<TaskPriority, string> = {
  low: "border-stone-200 bg-white text-stone-600",
  medium: "border-blue-200 bg-blue-50 text-blue-700",
  important: "border-amber-200 bg-amber-50 text-amber-800",
  urgent: "border-orange-200 bg-orange-50 text-orange-800",
  critical: "border-red-200 bg-red-50 text-red-700",
};

type TaskDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function TaskDetailPage({ params }: TaskDetailPageProps) {
  const { id } = await params;
  const task = await getTaskDetail(id);

  if (!task) {
    notFound();
  }

  const updateStatusAction = updateTaskStatus.bind(null, task.id);
  const updateProgressAction = updateTaskProgress.bind(null, task.id);

  return (
    <>
      <Link
        className="mb-5 inline-flex h-10 items-center gap-2 rounded-md border border-stone-300 bg-white px-3 text-sm font-semibold text-stone-700 hover:bg-stone-50"
        href="/orga/tasks"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Zur Aufgabenliste
      </Link>

      <SectionHeader
        eyebrow="Aufgabe"
        title={task.title}
        description={task.description ?? "Keine Beschreibung hinterlegt."}
      />

      <div className="grid gap-4 xl:grid-cols-[1fr_20rem]">
        <section className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap gap-2">
            <Badge className={statusStyles[task.status]}>
              {statusLabels[task.status]}
            </Badge>
            <Badge className={priorityStyles[task.priority]}>
              {priorityLabels[task.priority]}
            </Badge>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <InfoItem label="Bereich" value={task.areaName ?? "Ohne Bereich"} />
            <InfoItem label="Station" value={task.stationName ?? "Keine"} />
            <InfoItem label="Quelle" value={formatSource(task.source)} />
            <InfoItem
              label="Turniertag"
              value={formatTurnierDay(task.turnierDay)}
            />
            <InfoItem label="Start" value={formatDate(task.startDate)} />
            <InfoItem label="Faellig" value={formatDate(task.dueDate)} />
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold text-stone-800">Fortschritt</p>
            <div className="mt-3 flex items-center gap-3">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-stone-100">
                <div
                  className="h-full rounded-full bg-emerald-600"
                  style={{ width: `${normalizeProgress(task.progress)}%` }}
                />
              </div>
              <span className="w-12 text-right text-sm font-medium text-stone-700">
                {normalizeProgress(task.progress)}%
              </span>
            </div>
          </div>

          <div className="mt-6 grid gap-4 border-t border-stone-200 pt-6 md:grid-cols-2">
            <form action={updateStatusAction}>
              <label className="block">
                <span className="text-sm font-semibold text-stone-800">
                  Status aendern
                </span>
                <select
                  className="mt-2 h-11 w-full rounded-md border border-stone-300 bg-white px-3 text-sm outline-none ring-emerald-600 focus:ring-2"
                  name="status"
                  defaultValue={task.status}
                >
                  {taskStatuses.map((status) => (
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

            <form action={updateProgressAction}>
              <label className="block">
                <span className="text-sm font-semibold text-stone-800">
                  Fortschritt aendern
                </span>
                <input
                  className="mt-2 h-11 w-full rounded-md border border-stone-300 bg-white px-3 text-sm outline-none ring-emerald-600 focus:ring-2"
                  defaultValue={normalizeProgress(task.progress)}
                  max={100}
                  min={0}
                  name="progress"
                  step={5}
                  type="number"
                />
              </label>
              <button className="mt-3 inline-flex h-10 items-center justify-center rounded-md bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800">
                Fortschritt speichern
              </button>
            </form>
          </div>
        </section>

        <aside className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-stone-500">
            Zustandsdaten
          </h3>
          <div className="mt-4 grid gap-3 text-sm text-stone-700">
            <p className="flex items-center gap-2">
              <UserRound className="size-4 text-stone-500" aria-hidden="true" />
              {task.ownerName ?? "Noch nicht zugewiesen"}
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="size-4 text-stone-500" aria-hidden="true" />
              {task.stationName ?? task.areaName ?? "Kein Ort hinterlegt"}
            </p>
            <p className="flex items-center gap-2">
              <CalendarDays
                className="size-4 text-stone-500"
                aria-hidden="true"
              />
              Aktualisiert {formatDateTime(task.updatedAt)}
            </p>
          </div>
        </aside>
      </div>

      <section className="mt-4 rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-stone-950">Checkliste</h3>
          <span className="text-sm text-stone-500">
            {task.checklist.length} Punkte
          </span>
        </div>

        {task.checklist.length ? (
          <ul className="divide-y divide-stone-200">
            {task.checklist.map((item) => (
              <li key={item.id} className="flex items-start gap-3 py-3">
                <form
                  action={toggleChecklistItem.bind(null, task.id, item.id)}
                  className="flex flex-1 items-start gap-3"
                >
                  <button
                    className="mt-0.5 rounded-full outline-none ring-emerald-600 focus:ring-2"
                    name="is_done"
                    type="submit"
                    value={item.isDone ? "off" : "on"}
                  >
                    {item.isDone ? (
                      <CheckCircle2
                        className="size-5 text-emerald-600"
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle
                        className="size-5 text-stone-400"
                        aria-hidden="true"
                      />
                    )}
                    <span className="sr-only">
                      {item.isDone ? "Als offen markieren" : "Abhaken"}
                    </span>
                  </button>
                  <span
                    className={
                      item.isDone
                        ? "text-sm leading-6 text-stone-500 line-through"
                        : "text-sm leading-6 text-stone-800"
                    }
                  >
                    {item.title}
                  </span>
                </form>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-lg border border-dashed border-stone-300 bg-stone-50 p-4 text-sm leading-6 text-stone-600">
            Fuer diese Aufgabe sind noch keine Checklistenpunkte hinterlegt.
          </p>
        )}
      </section>
    </>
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
      className={`inline-flex min-h-7 items-center rounded-full border px-2.5 text-xs font-semibold ${className}`}
    >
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

function normalizeProgress(value: number) {
  return Math.max(0, Math.min(100, value));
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
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function formatSource(value: string) {
  const labels: Record<string, string> = {
    manual: "Manuell",
    import_project_plan: "Projektplan-Import",
    feedback: "Feedback",
    improvement: "Verbesserung",
    procurement: "Einkauf",
    knowledge: "Wissen",
  };

  return labels[value] ?? value;
}

function formatTurnierDay(value: string | null) {
  if (!value) {
    return "Nicht zugeordnet";
  }

  const labels: Record<string, string> = {
    tuesday_setup: "Dienstag Aufbau",
    thursday_setup: "Donnerstag Aufbau",
    friday_setup: "Freitag Aufbau",
    saturday_tournament: "Samstag Turnier",
    sunday_tournament_teardown: "Sonntag Turnier/Abbau",
    monday_teardown: "Montag Rueckbau",
  };

  return labels[value] ?? value;
}
