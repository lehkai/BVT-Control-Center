import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import type { StationStatus } from "@/types/database";

export const stationStatuses = [
  "not_started",
  "green",
  "yellow",
  "red",
  "done",
] as const satisfies readonly StationStatus[];

export type OrgaStation = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  location: string | null;
  status: StationStatus;
  visibleToHelpers: boolean;
  areaName: string | null;
  responsibleName: string | null;
  openIncidents: number;
};

export type OrgaArea = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  responsibleName: string | null;
  stationCount: number;
  redStations: number;
  yellowStations: number;
  openTasks: number;
  openIncidents: number;
};

export type StationsPageData = {
  source: "supabase" | "placeholder";
  stations: OrgaStation[];
};

export type AreasPageData = {
  source: "supabase" | "placeholder";
  areas: OrgaArea[];
};

type StationRow = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  location: string | null;
  status: StationStatus;
  visible_to_helpers: boolean;
  area_id: string | null;
  responsible_user_id: string | null;
};

type AreaRow = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  responsible_user_id: string | null;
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

type CountById = Record<string, number>;

export async function getStationsPageData(): Promise<StationsPageData> {
  if (!hasSupabaseEnv()) {
    return {
      source: "placeholder",
      stations: [],
    };
  }

  const supabase = await createClient();
  const { data } = await supabase
    .from("stations")
    .select(
      "id,name,slug,description,location,status,visible_to_helpers,area_id,responsible_user_id",
    )
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  const stations = (data ?? []) as StationRow[];
  const areaIds = uniqueValues(stations.map((station) => station.area_id));
  const responsibleIds = uniqueValues(
    stations.map((station) => station.responsible_user_id),
  );
  const stationIds = stations.map((station) => station.id);

  const [areaRows, responsibleRows, incidentRows] = await Promise.all([
    areaIds.length
      ? supabase.from("areas").select("id,name").in("id", areaIds)
      : Promise.resolve({ data: [] }),
    responsibleIds.length
      ? supabase
          .from("profiles")
          .select("id,display_name,email")
          .in("id", responsibleIds)
      : Promise.resolve({ data: [] }),
    stationIds.length
      ? supabase
          .from("incidents")
          .select("station_id")
          .in("station_id", stationIds)
          .not("status", "in", "(resolved,closed)")
      : Promise.resolve({ data: [] }),
  ]);

  const areaById = new Map(
    ((areaRows.data ?? []) as NamedRow[]).map((area) => [area.id, area.name]),
  );
  const responsibleById = new Map(
    ((responsibleRows.data ?? []) as ProfileRow[]).map((profile) => [
      profile.id,
      profile.display_name || profile.email || "Ohne Namen",
    ]),
  );
  const openIncidentsByStation = countById(
    ((incidentRows.data ?? []) as Array<{ station_id: string | null }>).map(
      (incident) => incident.station_id,
    ),
  );

  return {
    source: "supabase",
    stations: stations.map((station) => ({
      id: station.id,
      name: station.name,
      slug: station.slug,
      description: station.description,
      location: station.location,
      status: station.status,
      visibleToHelpers: station.visible_to_helpers,
      areaName: station.area_id ? areaById.get(station.area_id) ?? null : null,
      responsibleName: station.responsible_user_id
        ? responsibleById.get(station.responsible_user_id) ?? null
        : null,
      openIncidents: openIncidentsByStation[station.id] ?? 0,
    })),
  };
}

export async function getAreasPageData(): Promise<AreasPageData> {
  if (!hasSupabaseEnv()) {
    return {
      source: "placeholder",
      areas: [],
    };
  }

  const supabase = await createClient();
  const { data } = await supabase
    .from("areas")
    .select("id,name,slug,description,responsible_user_id")
    .order("sort_order", { ascending: true });

  const areas = (data ?? []) as AreaRow[];
  const areaIds = areas.map((area) => area.id);
  const responsibleIds = uniqueValues(
    areas.map((area) => area.responsible_user_id),
  );

  const [responsibleRows, stationRows, taskRows, incidentRows] =
    await Promise.all([
      responsibleIds.length
        ? supabase
            .from("profiles")
            .select("id,display_name,email")
            .in("id", responsibleIds)
        : Promise.resolve({ data: [] }),
      areaIds.length
        ? supabase.from("stations").select("area_id,status").in("area_id", areaIds)
        : Promise.resolve({ data: [] }),
      areaIds.length
        ? supabase
            .from("tasks")
            .select("area_id")
            .in("area_id", areaIds)
            .not("status", "in", "(done,archived)")
        : Promise.resolve({ data: [] }),
      areaIds.length
        ? supabase
            .from("incidents")
            .select("area_id")
            .in("area_id", areaIds)
            .not("status", "in", "(resolved,closed)")
        : Promise.resolve({ data: [] }),
    ]);

  const responsibleById = new Map(
    ((responsibleRows.data ?? []) as ProfileRow[]).map((profile) => [
      profile.id,
      profile.display_name || profile.email || "Ohne Namen",
    ]),
  );
  const stations = (stationRows.data ?? []) as Array<{
    area_id: string | null;
    status: StationStatus;
  }>;
  const stationCountByArea = countById(
    stations.map((station) => station.area_id),
  );
  const redStationsByArea = countById(
    stations
      .filter((station) => station.status === "red")
      .map((station) => station.area_id),
  );
  const yellowStationsByArea = countById(
    stations
      .filter((station) => station.status === "yellow")
      .map((station) => station.area_id),
  );
  const openTasksByArea = countById(
    ((taskRows.data ?? []) as Array<{ area_id: string | null }>).map(
      (task) => task.area_id,
    ),
  );
  const openIncidentsByArea = countById(
    ((incidentRows.data ?? []) as Array<{ area_id: string | null }>).map(
      (incident) => incident.area_id,
    ),
  );

  return {
    source: "supabase",
    areas: areas.map((area) => ({
      id: area.id,
      name: area.name,
      slug: area.slug,
      description: area.description,
      responsibleName: area.responsible_user_id
        ? responsibleById.get(area.responsible_user_id) ?? null
        : null,
      stationCount: stationCountByArea[area.id] ?? 0,
      redStations: redStationsByArea[area.id] ?? 0,
      yellowStations: yellowStationsByArea[area.id] ?? 0,
      openTasks: openTasksByArea[area.id] ?? 0,
      openIncidents: openIncidentsByArea[area.id] ?? 0,
    })),
  };
}

function uniqueValues(values: Array<string | null>) {
  return Array.from(new Set(values.filter(Boolean) as string[]));
}

function countById(values: Array<string | null>): CountById {
  return values.reduce<CountById>((counts, value) => {
    if (value) {
      counts[value] = (counts[value] ?? 0) + 1;
    }

    return counts;
  }, {});
}
