import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import type { IncidentPriority, IncidentStatus } from "@/types/database";

export const incidentStatuses = [
  "new",
  "accepted",
  "in_progress",
  "resolved",
  "closed",
] as const satisfies readonly IncidentStatus[];

export const incidentPriorities = [
  "low",
  "medium",
  "high",
  "critical",
] as const satisfies readonly IncidentPriority[];

export type IncidentFilters = {
  status?: IncidentStatus;
  priority?: IncidentPriority;
  areaId?: string;
};

export type IncidentListItem = {
  id: string;
  title: string;
  description: string | null;
  status: IncidentStatus;
  priority: IncidentPriority;
  reportedByName: string | null;
  areaName: string | null;
  stationName: string | null;
  assignedToName: string | null;
  createdAt: string;
  updatedAt: string;
  resolvedAt: string | null;
};

export type IncidentFilterOption = {
  id: string;
  name: string;
};

export type IncidentsPageData = {
  source: "supabase" | "placeholder";
  incidents: IncidentListItem[];
  areas: IncidentFilterOption[];
};

export type IncidentDetail = IncidentListItem;

type IncidentRow = {
  id: string;
  title: string;
  description: string | null;
  status: IncidentStatus;
  priority: IncidentPriority;
  reported_by_name: string | null;
  area_id: string | null;
  station_id: string | null;
  assigned_to: string | null;
  created_at: string;
  updated_at: string;
  resolved_at: string | null;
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

export function parseIncidentFilters(searchParams: {
  status?: string | string[];
  priority?: string | string[];
  area?: string | string[];
}): IncidentFilters {
  const status = getSingleValue(searchParams.status);
  const priority = getSingleValue(searchParams.priority);
  const areaId = getSingleValue(searchParams.area);

  return {
    status: isIncidentStatus(status) ? status : undefined,
    priority: isIncidentPriority(priority) ? priority : undefined,
    areaId: areaId || undefined,
  };
}

export async function getIncidentsPageData(
  filters: IncidentFilters,
): Promise<IncidentsPageData> {
  if (!hasSupabaseEnv()) {
    return {
      source: "placeholder",
      incidents: [],
      areas: [],
    };
  }

  const supabase = await createClient();

  const areasPromise = supabase
    .from("areas")
    .select("id,name")
    .order("sort_order", { ascending: true });

  let incidentsQuery = supabase
    .from("incidents")
    .select(
      "id,title,description,status,priority,reported_by_name,area_id,station_id,assigned_to,created_at,updated_at,resolved_at",
    )
    .order("created_at", { ascending: false })
    .limit(200);

  if (filters.status) {
    incidentsQuery = incidentsQuery.eq("status", filters.status);
  }

  if (filters.priority) {
    incidentsQuery = incidentsQuery.eq("priority", filters.priority);
  }

  if (filters.areaId) {
    incidentsQuery = incidentsQuery.eq("area_id", filters.areaId);
  }

  const [{ data: areaRows }, { data: incidentRows }] = await Promise.all([
    areasPromise,
    incidentsQuery,
  ]);

  const areas = ((areaRows ?? []) as NamedRow[]).map((area) => ({
    id: area.id,
    name: area.name,
  }));
  const incidents = (incidentRows ?? []) as IncidentRow[];

  return {
    source: "supabase",
    areas,
    incidents: await hydrateIncidents(incidents, areas),
  };
}

export async function getIncidentDetail(
  id: string,
): Promise<IncidentDetail | null> {
  if (!hasSupabaseEnv()) {
    return null;
  }

  const supabase = await createClient();
  const { data } = await supabase
    .from("incidents")
    .select(
      "id,title,description,status,priority,reported_by_name,area_id,station_id,assigned_to,created_at,updated_at,resolved_at",
    )
    .eq("id", id)
    .maybeSingle();

  if (!data) {
    return null;
  }

  const [incident] = await hydrateIncidents([data as IncidentRow], []);
  return incident ?? null;
}

async function hydrateIncidents(
  incidents: IncidentRow[],
  knownAreas: IncidentFilterOption[],
): Promise<IncidentListItem[]> {
  const supabase = await createClient();
  const areaIds = uniqueValues(incidents.map((incident) => incident.area_id));
  const stationIds = uniqueValues(
    incidents.map((incident) => incident.station_id),
  );
  const assignedIds = uniqueValues(
    incidents.map((incident) => incident.assigned_to),
  );

  const [areaRows, stationRows, assignedRows] = await Promise.all([
    areaIds.length
      ? supabase.from("areas").select("id,name").in("id", areaIds)
      : Promise.resolve({ data: [] }),
    stationIds.length
      ? supabase.from("stations").select("id,name").in("id", stationIds)
      : Promise.resolve({ data: [] }),
    assignedIds.length
      ? supabase
          .from("profiles")
          .select("id,display_name,email")
          .in("id", assignedIds)
      : Promise.resolve({ data: [] }),
  ]);

  const areaById = new Map([
    ...knownAreas.map((area) => [area.id, area.name] as const),
    ...((areaRows.data ?? []) as NamedRow[]).map(
      (area) => [area.id, area.name] as const,
    ),
  ]);
  const stationById = new Map(
    ((stationRows.data ?? []) as NamedRow[]).map((station) => [
      station.id,
      station.name,
    ]),
  );
  const assignedById = new Map(
    ((assignedRows.data ?? []) as ProfileRow[]).map((profile) => [
      profile.id,
      profile.display_name || profile.email || "Ohne Namen",
    ]),
  );

  return incidents.map((incident) => ({
    id: incident.id,
    title: incident.title,
    description: incident.description,
    status: incident.status,
    priority: incident.priority,
    reportedByName: incident.reported_by_name,
    areaName: incident.area_id ? areaById.get(incident.area_id) ?? null : null,
    stationName: incident.station_id
      ? stationById.get(incident.station_id) ?? null
      : null,
    assignedToName: incident.assigned_to
      ? assignedById.get(incident.assigned_to) ?? null
      : null,
    createdAt: incident.created_at,
    updatedAt: incident.updated_at,
    resolvedAt: incident.resolved_at,
  }));
}

function getSingleValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function isIncidentStatus(value: string | undefined): value is IncidentStatus {
  return incidentStatuses.includes(value as IncidentStatus);
}

function isIncidentPriority(
  value: string | undefined,
): value is IncidentPriority {
  return incidentPriorities.includes(value as IncidentPriority);
}

function uniqueValues(values: Array<string | null>) {
  return Array.from(new Set(values.filter(Boolean) as string[]));
}
