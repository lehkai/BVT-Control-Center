import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export const knowledgeCategories = [
  "helferinfo",
  "station",
  "aufbau",
  "abbau",
  "sicherheit",
  "jugendschutz",
  "kasse",
  "verpflegung",
  "kommunikation",
] as const;

export type KnowledgeCategory = (typeof knowledgeCategories)[number];

export type KnowledgeFilters = {
  category?: KnowledgeCategory;
  visibility?: "helper-visible" | "internal";
};

export type KnowledgeArticle = {
  id: string;
  title: string;
  slug: string;
  category: string;
  content: string;
  helperVisible: boolean;
  stationName: string | null;
  source: string | null;
  lastReviewedAt: string | null;
  updatedAt: string;
};

export type KnowledgePageData = {
  source: "supabase" | "placeholder";
  articles: KnowledgeArticle[];
};

type ArticleRow = {
  id: string;
  title: string;
  slug: string;
  category: string;
  content: string;
  helper_visible: boolean;
  station_id: string | null;
  source: string | null;
  last_reviewed_at: string | null;
  updated_at: string;
};

type NamedRow = {
  id: string;
  name: string;
};

export function parseKnowledgeFilters(searchParams: {
  category?: string | string[];
  visibility?: string | string[];
}): KnowledgeFilters {
  const category = getSingleValue(searchParams.category);
  const visibility = getSingleValue(searchParams.visibility);

  return {
    category: isKnowledgeCategory(category) ? category : undefined,
    visibility:
      visibility === "helper-visible" || visibility === "internal"
        ? visibility
        : undefined,
  };
}

export async function getKnowledgePageData(
  filters: KnowledgeFilters,
): Promise<KnowledgePageData> {
  if (!hasSupabaseEnv()) {
    return {
      source: "placeholder",
      articles: [],
    };
  }

  const supabase = await createClient();
  let query = supabase
    .from("knowledge_articles")
    .select(
      "id,title,slug,category,content,helper_visible,station_id,source,last_reviewed_at,updated_at",
    )
    .order("category", { ascending: true })
    .order("title", { ascending: true });

  if (filters.category) {
    query = query.eq("category", filters.category);
  }

  if (filters.visibility === "helper-visible") {
    query = query.eq("helper_visible", true);
  }

  if (filters.visibility === "internal") {
    query = query.eq("helper_visible", false);
  }

  const { data } = await query;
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
      slug: article.slug,
      category: article.category,
      content: article.content,
      helperVisible: article.helper_visible,
      stationName: article.station_id
        ? stationById.get(article.station_id) ?? null
        : null,
      source: article.source,
      lastReviewedAt: article.last_reviewed_at,
      updatedAt: article.updated_at,
    })),
  };
}

function getSingleValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function isKnowledgeCategory(
  value: string | undefined,
): value is KnowledgeCategory {
  return knowledgeCategories.includes(value as KnowledgeCategory);
}

function uniqueValues(values: Array<string | null>) {
  return Array.from(new Set(values.filter(Boolean) as string[]));
}
