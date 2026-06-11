import {
  feedbackCategories,
  feedbackSeverities,
  feedbackStatuses,
  type FeedbackCategory,
} from "@/lib/feedback-options";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import type { FeedbackSeverity, FeedbackStatus } from "@/types/database";
export { feedbackCategories, feedbackSeverities, feedbackStatuses };
export type { FeedbackCategory };

export type FeedbackFilters = {
  status?: FeedbackStatus;
  severity?: FeedbackSeverity;
  category?: FeedbackCategory;
};

export type FeedbackItem = {
  id: string;
  title: string;
  content: string;
  category: string;
  severity: FeedbackSeverity;
  status: FeedbackStatus;
  sourceName: string | null;
  stationName: string | null;
  areaName: string | null;
  createdAt: string;
  updatedAt: string;
};

export type FeedbackPageData = {
  source: "supabase" | "placeholder";
  feedbackItems: FeedbackItem[];
};

type FeedbackRow = {
  id: string;
  title: string;
  content: string;
  category: string;
  severity: FeedbackSeverity;
  status: FeedbackStatus;
  source_name: string | null;
  linked_area_id: string | null;
  linked_station_id: string | null;
  created_at: string;
  updated_at: string;
};

type NamedRow = {
  id: string;
  name: string;
};

export function parseFeedbackFilters(searchParams: {
  status?: string | string[];
  severity?: string | string[];
  category?: string | string[];
}): FeedbackFilters {
  const status = getSingleValue(searchParams.status);
  const severity = getSingleValue(searchParams.severity);
  const category = getSingleValue(searchParams.category);

  return {
    status: isFeedbackStatus(status) ? status : undefined,
    severity: isFeedbackSeverity(severity) ? severity : undefined,
    category: isFeedbackCategory(category) ? category : undefined,
  };
}

export async function getFeedbackPageData(
  filters: FeedbackFilters,
): Promise<FeedbackPageData> {
  if (!hasSupabaseEnv()) {
    return {
      source: "placeholder",
      feedbackItems: [],
    };
  }

  const supabase = await createClient();
  let query = supabase
    .from("feedback_items")
    .select(
      "id,title,content,category,severity,status,source_name,linked_area_id,linked_station_id,created_at,updated_at",
    )
    .order("created_at", { ascending: false })
    .limit(200);

  if (filters.status) {
    query = query.eq("status", filters.status);
  }

  if (filters.severity) {
    query = query.eq("severity", filters.severity);
  }

  if (filters.category) {
    query = query.eq("category", filters.category);
  }

  const { data } = await query;
  const feedbackItems = (data ?? []) as FeedbackRow[];
  const areaIds = uniqueValues(
    feedbackItems.map((item) => item.linked_area_id),
  );
  const stationIds = uniqueValues(
    feedbackItems.map((item) => item.linked_station_id),
  );

  const [areaRows, stationRows] = await Promise.all([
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
    ((stationRows.data ?? []) as NamedRow[]).map((station) => [
      station.id,
      station.name,
    ]),
  );

  return {
    source: "supabase",
    feedbackItems: feedbackItems.map((item) => ({
      id: item.id,
      title: item.title,
      content: item.content,
      category: item.category,
      severity: item.severity,
      status: item.status,
      sourceName: item.source_name,
      areaName: item.linked_area_id
        ? areaById.get(item.linked_area_id) ?? null
        : null,
      stationName: item.linked_station_id
        ? stationById.get(item.linked_station_id) ?? null
        : null,
      createdAt: item.created_at,
      updatedAt: item.updated_at,
    })),
  };
}

function getSingleValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function isFeedbackStatus(value: string | undefined): value is FeedbackStatus {
  return feedbackStatuses.includes(value as FeedbackStatus);
}

function isFeedbackSeverity(
  value: string | undefined,
): value is FeedbackSeverity {
  return feedbackSeverities.includes(value as FeedbackSeverity);
}

function isFeedbackCategory(
  value: string | undefined,
): value is FeedbackCategory {
  return feedbackCategories.includes(value as FeedbackCategory);
}

function uniqueValues(values: Array<string | null>) {
  return Array.from(new Set(values.filter(Boolean) as string[]));
}
