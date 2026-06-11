import { getDashboardMetrics, type DashboardMetrics } from "@/lib/data/dashboard";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import type {
  IncidentPriority,
  IncidentStatus,
  StationStatus,
  TaskPriority,
  TaskStatus,
} from "@/types/database";

export type LiveTask = {
  id: string;
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  areaName: string | null;
};

export type LiveIncident = {
  id: string;
  title: string;
  status: IncidentStatus;
  priority: IncidentPriority;
  stationName: string | null;
  areaName: string | null;
  createdAt: string;
};

export type LiveStation = {
  id: string;
  name: string;
  status: StationStatus;
  areaName: string | null;
  location: string | null;
};

export type LivePageData = {
  source: "supabase" | "placeholder";
  metrics: DashboardMetrics;
  criticalTasks: LiveTask[];
  openIncidents: LiveIncident[];
  attentionStations: LiveStation[];
};

type TaskRow = {
  id: string;
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
  due_date: string | null;
  area_id: string | null;
};

type IncidentRow = {
  id: string;
  title: string;
  status: IncidentStatus;
  priority: IncidentPriority;
  station_id: string | null;
  area_id: string | null;
  created_at: string;
};

type StationRow = {
  id: string;
  name: string;
  status: StationStatus;
  area_id: string | null;
  location: string | null;
};

type NamedRow = {
  id: string;
  name: string;
};

export async function getLivePageData(): Promise<LivePageData> {
  const metrics = await getDashboardMetrics();

  if (!hasSupabaseEnv()) {
    return {
      source: "placeholder",
      metrics,
      criticalTasks: [],
      openIncidents: [],
      attentionStations: [],
    };
  }

  const supabase = await createClient();
  const [taskResult, incidentResult, stationResult] = await Promise.all([
    supabase
      .from("tasks")
      .select("id,title,status,priority,due_date,area_id")
      .in("priority", ["urgent", "critical"])
      .not("status", "in", "(done,archived)")
      .order("due_date", { ascending: true, nullsFirst: false })
      .limit(8),
    supabase
      .from("incidents")
      .select("id,title,status,priority,station_id,area_id,created_at")
      .not("status", "in", "(resolved,closed)")
      .order("created_at", { ascending: false })
      .limit(8),
    supabase
      .from("stations")
      .select("id,name,status,area_id,location")
      .in("status", ["red", "yellow"])
      .order("status", { ascending: false })
      .order("name", { ascending: true })
      .limit(12),
  ]);

  const tasks = (taskResult.data ?? []) as TaskRow[];
  const incidents = (incidentResult.data ?? []) as IncidentRow[];
  const stations = (stationResult.data ?? []) as StationRow[];
  const areaIds = uniqueValues([
    ...tasks.map((task) => task.area_id),
    ...incidents.map((incident) => incident.area_id),
    ...stations.map((station) => station.area_id),
  ]);
  const stationIds = uniqueValues(
    incidents.map((incident) => incident.station_id),
  );

  const [areaRows, incidentStationRows] = await Promise.all([
    areaIds.length
      ? supabase.from("areas").select("id,name").in("id", areaIds)
      : Promise.resolve({ data: [] }),
    stationIds.length
      ? supabase.from("stations").select("id,name").in("id", stationIds)
      : Promise.resolve({ data: [] }),
  ]);

  const areaById = new Map(
    ((areaRows.data ?? []) as NamedRow[]).map((area) => [area.id, area.name]),
  );
  const stationById = new Map(
    ((incidentStationRows.data ?? []) as NamedRow[]).map((station) => [
      station.id,
      station.name,
    ]),
  );

  return {
    source: "supabase",
    metrics,
    criticalTasks: tasks.map((task) => ({
      id: task.id,
      title: task.title,
      status: task.status,
      priority: task.priority,
      dueDate: task.due_date,
      areaName: task.area_id ? areaById.get(task.area_id) ?? null : null,
    })),
    openIncidents: incidents.map((incident) => ({
      id: incident.id,
      title: incident.title,
      status: incident.status,
      priority: incident.priority,
      stationName: incident.station_id
        ? stationById.get(incident.station_id) ?? null
        : null,
      areaName: incident.area_id
        ? areaById.get(incident.area_id) ?? null
        : null,
      createdAt: incident.created_at,
    })),
    attentionStations: stations.map((station) => ({
      id: station.id,
      name: station.name,
      status: station.status,
      areaName: station.area_id ? areaById.get(station.area_id) ?? null : null,
      location: station.location,
    })),
  };
}

function uniqueValues(values: Array<string | null>) {
  return Array.from(new Set(values.filter(Boolean) as string[]));
}
