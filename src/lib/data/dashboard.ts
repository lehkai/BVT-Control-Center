import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export type DashboardMetrics = {
  openTasks: number;
  criticalTasks: number;
  openIncidents: number;
  redStations: number;
  source: "supabase" | "placeholder";
};

export async function getDashboardMetrics(): Promise<DashboardMetrics> {
  if (!hasSupabaseEnv()) {
    return {
      openTasks: 0,
      criticalTasks: 0,
      openIncidents: 0,
      redStations: 0,
      source: "placeholder",
    };
  }

  const supabase = await createClient();
  const [
    { count: openTasks },
    { count: criticalTasks },
    { count: openIncidents },
    { count: redStations },
  ] = await Promise.all([
    supabase
      .from("tasks")
      .select("id", { count: "exact", head: true })
      .not("status", "in", "(done,archived)"),
    supabase
      .from("tasks")
      .select("id", { count: "exact", head: true })
      .in("priority", ["urgent", "critical"])
      .not("status", "in", "(done,archived)"),
    supabase
      .from("incidents")
      .select("id", { count: "exact", head: true })
      .not("status", "in", "(resolved,closed)"),
    supabase
      .from("stations")
      .select("id", { count: "exact", head: true })
      .eq("status", "red"),
  ]);

  return {
    openTasks: openTasks ?? 0,
    criticalTasks: criticalTasks ?? 0,
    openIncidents: openIncidents ?? 0,
    redStations: redStations ?? 0,
    source: "supabase",
  };
}
