import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import type { StationStatus } from "@/types/database";

export type HelperKnowledgeArticle = {
  id: string;
  title: string;
  category: string;
  content: string;
  stationName: string | null;
};

export type HelperStation = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  location: string | null;
  status: StationStatus;
  areaName: string | null;
};

export type HelperInfoData = {
  source: "supabase" | "placeholder";
  articles: HelperKnowledgeArticle[];
};

export type HelperStationsData = {
  source: "supabase" | "placeholder";
  stations: HelperStation[];
};

export type HelperReportStation = {
  id: string;
  name: string;
  areaId: string | null;
  eventId: string;
};

export type HelperReportData = {
  source: "supabase" | "placeholder";
  stations: HelperReportStation[];
};

type ArticleRow = {
  id: string;
  title: string;
  category: string;
  content: string;
  station_id: string | null;
};

type StationRow = {
  id: string;
  event_id: string;
  name: string;
  slug: string;
  description: string | null;
  location: string | null;
  status: StationStatus;
  area_id: string | null;
};

type NamedRow = {
  id: string;
  name: string;
};

export async function getHelperInfoData(): Promise<HelperInfoData> {
  if (!hasSupabaseEnv()) {
    return {
      source: "placeholder",
      articles: [],
    };
  }

  const supabase = await createClient();
  const { data } = await supabase
    .from("knowledge_articles")
    .select("id,title,category,content,station_id")
    .eq("helper_visible", true)
    .order("category", { ascending: true })
    .order("title", { ascending: true });

  const articles = (data ?? []) as ArticleRow[];
  const stationIds = uniqueValues(articles.map((article) => article.station_id));

  const { data: stationRows } = stationIds.length
    ? await supabase.from("stations").select("id,name").in("id", stationIds)
    : { data: [] };

  const stationById = new Map(
    ((stationRows ?? []) as NamedRow[]).map((station) => [
      station.id,
      station.name,
    ]),
  );

  return {
    source: "supabase",
    articles: articles.map((article) => ({
      id: article.id,
      title: article.title,
      category: article.category,
      content: article.content,
      stationName: article.station_id
        ? stationById.get(article.station_id) ?? null
        : null,
    })),
  };
}

export async function getHelperStationsData(): Promise<HelperStationsData> {
  if (!hasSupabaseEnv()) {
    return {
      source: "placeholder",
      stations: [],
    };
  }

  const supabase = await createClient();
  const { data } = await supabase
    .from("stations")
    .select("id,name,slug,description,location,status,area_id")
    .eq("visible_to_helpers", true)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  const stations = (data ?? []) as StationRow[];
  const areaIds = uniqueValues(stations.map((station) => station.area_id));

  const { data: areaRows } = areaIds.length
    ? await supabase.from("areas").select("id,name").in("id", areaIds)
    : { data: [] };

  const areaById = new Map(
    ((areaRows ?? []) as NamedRow[]).map((area) => [area.id, area.name]),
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
      areaName: station.area_id ? areaById.get(station.area_id) ?? null : null,
    })),
  };
}

export async function getHelperReportData(): Promise<HelperReportData> {
  if (!hasSupabaseEnv()) {
    return {
      source: "placeholder",
      stations: [],
    };
  }

  const supabase = await createClient();
  const { data } = await supabase
    .from("stations")
    .select("id,event_id,name,area_id")
    .eq("visible_to_helpers", true)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  return {
    source: "supabase",
    stations: ((data ?? []) as Array<{
      id: string;
      event_id: string;
      name: string;
      area_id: string | null;
    }>).map((station) => ({
      id: station.id,
      name: station.name,
      areaId: station.area_id,
      eventId: station.event_id,
    })),
  };
}

function uniqueValues(values: Array<string | null>) {
  return Array.from(new Set(values.filter(Boolean) as string[]));
}
