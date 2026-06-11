import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import type { TaskPriority, TaskStatus } from "@/types/database";

export const taskStatuses = [
  "open",
  "in_progress",
  "blocked",
  "done",
  "archived",
] as const satisfies readonly TaskStatus[];

export const taskPriorities = [
  "low",
  "medium",
  "important",
  "urgent",
  "critical",
] as const satisfies readonly TaskPriority[];

export type TaskFilters = {
  status?: TaskStatus;
  priority?: TaskPriority;
  priorityGroup?: "urgent-critical";
  areaId?: string;
};

export type TaskListItem = {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  turnierDay: string | null;
  progress: number;
  areaName: string | null;
  stationName: string | null;
  ownerName: string | null;
};

export type TaskFilterOption = {
  id: string;
  name: string;
};

export type TaskChecklistItem = {
  id: string;
  title: string;
  isDone: boolean;
};

export type TaskDetail = TaskListItem & {
  source: string;
  startDate: string | null;
  createdAt: string;
  updatedAt: string;
  checklist: TaskChecklistItem[];
};

export type TasksPageData = {
  source: "supabase" | "placeholder";
  tasks: TaskListItem[];
  areas: TaskFilterOption[];
};

type TaskRow = {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  due_date: string | null;
  turnier_day: string | null;
  progress: number;
  area_id: string | null;
  station_id: string | null;
  owner_id: string | null;
  created_at: string;
};

type TaskDetailRow = TaskRow & {
  source: string;
  start_date: string | null;
  updated_at: string;
};

type ChecklistRow = {
  id: string;
  title: string;
  is_done: boolean;
  sort_order: number;
};

type NamedRow = {
  id: string;
  name: string;
};

type ProfileRow = {
  id: string;
  display_name: string | null;
  email: string | null;
};

export function parseTaskFilters(searchParams: {
  status?: string | string[];
  priority?: string | string[];
  area?: string | string[];
}): TaskFilters {
  const status = getSingleValue(searchParams.status);
  const priority = getSingleValue(searchParams.priority);
  const areaId = getSingleValue(searchParams.area);

  return {
    status: isTaskStatus(status) ? status : undefined,
    priority: isTaskPriority(priority) ? priority : undefined,
    priorityGroup: priority === "urgent-critical" ? "urgent-critical" : undefined,
    areaId: areaId || undefined,
  };
}

export async function getTasksPageData(
  filters: TaskFilters,
): Promise<TasksPageData> {
  if (!hasSupabaseEnv()) {
    return {
      source: "placeholder",
      tasks: [],
      areas: [],
    };
  }

  const supabase = await createClient();

  const areasPromise = supabase
    .from("areas")
    .select("id,name")
    .order("sort_order", { ascending: true });

  let tasksQuery = supabase
    .from("tasks")
    .select(
      "id,title,description,status,priority,due_date,turnier_day,progress,area_id,station_id,owner_id,created_at",
    )
    .order("due_date", { ascending: true, nullsFirst: false })
    .order("created_at", { ascending: false })
    .limit(200);

  if (filters.status) {
    tasksQuery = tasksQuery.eq("status", filters.status);
  }

  if (filters.priority) {
    tasksQuery = tasksQuery.eq("priority", filters.priority);
  }

  if (filters.priorityGroup === "urgent-critical") {
    tasksQuery = tasksQuery.in("priority", ["urgent", "critical"]);
  }

  if (filters.areaId) {
    tasksQuery = tasksQuery.eq("area_id", filters.areaId);
  }

  const [{ data: areaRows }, { data: taskRows }] = await Promise.all([
    areasPromise,
    tasksQuery,
  ]);

  const areas = ((areaRows ?? []) as NamedRow[]).map((area) => ({
    id: area.id,
    name: area.name,
  }));
  const tasks = (taskRows ?? []) as TaskRow[];

  const stationIds = uniqueValues(tasks.map((task) => task.station_id));
  const ownerIds = uniqueValues(tasks.map((task) => task.owner_id));

  const [stationRows, ownerRows] = await Promise.all([
    stationIds.length
      ? supabase.from("stations").select("id,name").in("id", stationIds)
      : Promise.resolve({ data: [] }),
    ownerIds.length
      ? supabase.from("profiles").select("id,display_name,email").in("id", ownerIds)
      : Promise.resolve({ data: [] }),
  ]);

  const areaById = new Map(areas.map((area) => [area.id, area.name]));
  const stationById = new Map(
    ((stationRows.data ?? []) as NamedRow[]).map((station) => [
      station.id,
      station.name,
    ]),
  );
  const ownerById = new Map(
    ((ownerRows.data ?? []) as ProfileRow[]).map((owner) => [
      owner.id,
      owner.display_name || owner.email || "Ohne Namen",
    ]),
  );

  return {
    source: "supabase",
    areas,
    tasks: tasks.map((task) => ({
      id: task.id,
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      dueDate: task.due_date,
      turnierDay: task.turnier_day,
      progress: task.progress,
      areaName: task.area_id ? areaById.get(task.area_id) ?? null : null,
      stationName: task.station_id
        ? stationById.get(task.station_id) ?? null
        : null,
      ownerName: task.owner_id ? ownerById.get(task.owner_id) ?? null : null,
    })),
  };
}

export async function getTaskDetail(id: string): Promise<TaskDetail | null> {
  if (!hasSupabaseEnv()) {
    return null;
  }

  const supabase = await createClient();

  const { data: taskData } = await supabase
    .from("tasks")
    .select(
      "id,title,description,status,priority,due_date,turnier_day,progress,area_id,station_id,owner_id,source,start_date,created_at,updated_at",
    )
    .eq("id", id)
    .maybeSingle();

  if (!taskData) {
    return null;
  }

  const task = taskData as TaskDetailRow;

  const [areaResult, stationResult, ownerResult, checklistResult] =
    await Promise.all([
      task.area_id
        ? supabase.from("areas").select("id,name").eq("id", task.area_id).maybeSingle()
        : Promise.resolve({ data: null }),
      task.station_id
        ? supabase
            .from("stations")
            .select("id,name")
            .eq("id", task.station_id)
            .maybeSingle()
        : Promise.resolve({ data: null }),
      task.owner_id
        ? supabase
            .from("profiles")
            .select("id,display_name,email")
            .eq("id", task.owner_id)
            .maybeSingle()
        : Promise.resolve({ data: null }),
      supabase
        .from("task_checklist_items")
        .select("id,title,is_done,sort_order")
        .eq("task_id", id)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true }),
    ]);

  const area = areaResult.data as NamedRow | null;
  const station = stationResult.data as NamedRow | null;
  const owner = ownerResult.data as ProfileRow | null;
  const checklist = (checklistResult.data ?? []) as ChecklistRow[];

  return {
    id: task.id,
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
    dueDate: task.due_date,
    turnierDay: task.turnier_day,
    progress: task.progress,
    areaName: area?.name ?? null,
    stationName: station?.name ?? null,
    ownerName: owner ? owner.display_name || owner.email || "Ohne Namen" : null,
    source: task.source,
    startDate: task.start_date,
    createdAt: task.created_at,
    updatedAt: task.updated_at,
    checklist: checklist.map((item) => ({
      id: item.id,
      title: item.title,
      isDone: item.is_done,
    })),
  };
}

function getSingleValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function isTaskStatus(value: string | undefined): value is TaskStatus {
  return taskStatuses.includes(value as TaskStatus);
}

function isTaskPriority(value: string | undefined): value is TaskPriority {
  return taskPriorities.includes(value as TaskPriority);
}

function uniqueValues(values: Array<string | null>) {
  return Array.from(new Set(values.filter(Boolean) as string[]));
}
