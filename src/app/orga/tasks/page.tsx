import { CalendarDays, Filter, RotateCcw, UserRound } from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/section-header";
import {
  getTasksPageData,
  parseTaskFilters,
  taskPriorities,
  taskStatuses,
  type TaskListItem,
} from "@/lib/data/tasks";
import type { TaskPriority, TaskStatus } from "@/types/database";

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

type TasksPageProps = {
  searchParams?: Promise<{
    status?: string | string[];
    priority?: string | string[];
    area?: string | string[];
  }>;
};

export default async function TasksPage({ searchParams }: TasksPageProps) {
  const params = (await searchParams) ?? {};
  const filters = parseTaskFilters(params);
  const data = await getTasksPageData(filters);

  return (
    <>
      <SectionHeader
        eyebrow="Orga"
        title="Aufgaben"
        description="Operative Aufgaben mit Status, Prioritaet, Bereich und Faelligkeit."
      />

      {data.source === "placeholder" ? (
        <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Supabase ist lokal noch nicht konfiguriert. Sobald die Environment
          Variables gesetzt sind, erscheinen hier die Aufgaben.
        </div>
      ) : null}

      <form
        className="mb-5 grid gap-3 rounded-lg border border-stone-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_1fr_1fr_auto_auto]"
        action="/orga/tasks"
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
            {taskStatuses.map((status) => (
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
            defaultValue={filters.priorityGroup ?? filters.priority ?? ""}
          >
            <option value="">Alle</option>
            <option value="urgent-critical">Dringend/Kritisch</option>
            {taskPriorities.map((priority) => (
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
          href="/orga/tasks"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Zuruecksetzen
        </Link>
      </form>

      <div className="mb-3 flex items-center justify-between gap-3 text-sm text-stone-600">
        <p>
          {data.tasks.length === 1
            ? "1 Aufgabe"
            : `${data.tasks.length} Aufgaben`}
        </p>
      </div>

      {data.tasks.length ? (
        <>
          <div className="grid gap-3 lg:hidden">
            {data.tasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>

          <div className="hidden overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm lg:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-stone-50 text-xs uppercase tracking-[0.12em] text-stone-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Aufgabe</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Prioritaet</th>
                  <th className="px-4 py-3 font-semibold">Bereich</th>
                  <th className="px-4 py-3 font-semibold">Faellig</th>
                  <th className="px-4 py-3 font-semibold">Fortschritt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {data.tasks.map((task) => (
                  <tr key={task.id} className="align-top">
                    <td className="max-w-md px-4 py-4">
                      <Link
                        className="font-semibold text-stone-950 hover:text-emerald-700"
                        href={`/orga/tasks/${task.id}`}
                      >
                        {task.title}
                      </Link>
                      {task.description ? (
                        <p className="mt-1 line-clamp-2 text-sm leading-6 text-stone-600">
                          {task.description}
                        </p>
                      ) : null}
                      {task.ownerName ? (
                        <p className="mt-2 inline-flex items-center gap-1 text-xs text-stone-500">
                          <UserRound className="size-3.5" aria-hidden="true" />
                          {task.ownerName}
                        </p>
                      ) : null}
                    </td>
                    <td className="px-4 py-4">
                      <Badge className={statusStyles[task.status]}>
                        {statusLabels[task.status]}
                      </Badge>
                    </td>
                    <td className="px-4 py-4">
                      <Badge className={priorityStyles[task.priority]}>
                        {priorityLabels[task.priority]}
                      </Badge>
                    </td>
                    <td className="px-4 py-4 text-stone-700">
                      {task.areaName ?? "Ohne Bereich"}
                      {task.stationName ? (
                        <span className="block text-xs text-stone-500">
                          {task.stationName}
                        </span>
                      ) : null}
                    </td>
                    <td className="px-4 py-4 text-stone-700">
                      {formatDate(task.dueDate)}
                    </td>
                    <td className="px-4 py-4">
                      <Progress value={task.progress} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="rounded-lg border border-dashed border-stone-300 bg-white p-6 text-sm leading-6 text-stone-600">
          Keine Aufgaben fuer diese Filter gefunden.
        </div>
      )}
    </>
  );
}

function TaskCard({ task }: { task: TaskListItem }) {
  return (
    <article className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap gap-2">
        <Badge className={statusStyles[task.status]}>
          {statusLabels[task.status]}
        </Badge>
        <Badge className={priorityStyles[task.priority]}>
          {priorityLabels[task.priority]}
        </Badge>
      </div>
      <Link
        className="mt-3 block text-base font-semibold leading-6 text-stone-950 hover:text-emerald-700"
        href={`/orga/tasks/${task.id}`}
      >
        {task.title}
      </Link>
      {task.description ? (
        <p className="mt-2 text-sm leading-6 text-stone-600">
          {task.description}
        </p>
      ) : null}
      <div className="mt-4 grid gap-2 text-sm text-stone-600">
        <p>
          <span className="font-medium text-stone-800">Bereich:</span>{" "}
          {task.areaName ?? "Ohne Bereich"}
        </p>
        {task.stationName ? (
          <p>
            <span className="font-medium text-stone-800">Station:</span>{" "}
            {task.stationName}
          </p>
        ) : null}
        {task.ownerName ? (
          <p className="inline-flex items-center gap-2">
            <UserRound className="size-4" aria-hidden="true" />
            {task.ownerName}
          </p>
        ) : null}
        <p className="inline-flex items-center gap-2">
          <CalendarDays className="size-4" aria-hidden="true" />
          {formatDate(task.dueDate)}
        </p>
      </div>
      <div className="mt-4">
        <Progress value={task.progress} />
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
      className={`inline-flex min-h-7 items-center rounded-full border px-2.5 text-xs font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

function Progress({ value }: { value: number }) {
  const normalizedValue = Math.max(0, Math.min(100, value));

  return (
    <div className="min-w-28">
      <div className="flex items-center justify-between gap-3 text-xs text-stone-500">
        <span>{normalizedValue}%</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-stone-100">
        <div
          className="h-full rounded-full bg-emerald-600"
          style={{ width: `${normalizedValue}%` }}
        />
      </div>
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
