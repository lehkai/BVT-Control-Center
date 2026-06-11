"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { IncidentPriority } from "@/types/database";

const incidentPriorities = ["low", "medium", "high", "critical"] as const;

export type ReportIncidentState = {
  message?: string;
};

export async function reportIncident(
  _previousState: ReportIncidentState,
  formData: FormData,
): Promise<ReportIncidentState> {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const priority = String(formData.get("priority") ?? "medium");
  const stationId = String(formData.get("station_id") ?? "").trim();
  const reportedByName = String(formData.get("reported_by_name") ?? "").trim();

  if (!title || !description) {
    return { message: "Bitte Titel und Beschreibung ausfuellen." };
  }

  if (!isIncidentPriority(priority)) {
    return { message: "Bitte eine gueltige Prioritaet waehlen." };
  }

  const supabase = await createClient();
  const { data: stationRows } = await supabase
    .from("stations")
    .select("id,event_id,area_id")
    .eq("visible_to_helpers", true)
    .order("sort_order", { ascending: true });

  const stations = (stationRows ?? []) as Array<{
    id: string;
    event_id: string;
    area_id: string | null;
  }>;

  if (!stations.length) {
    return {
      message:
        "Es ist noch kein Event fuer Meldungen konfiguriert. Bitte Orga informieren.",
    };
  }

  const selectedStation = stationId
    ? stations.find((station) => station.id === stationId)
    : null;

  if (stationId && !selectedStation) {
    return { message: "Die gewaehlte Station ist nicht gueltig." };
  }

  const eventId = selectedStation?.event_id ?? stations[0].event_id;
  const { error } = await supabase.from("incidents").insert({
    event_id: eventId,
    station_id: selectedStation?.id ?? null,
    area_id: selectedStation?.area_id ?? null,
    title,
    description,
    priority,
    reported_by_name: reportedByName || null,
  });

  if (error) {
    return {
      message:
        "Die Meldung konnte nicht gespeichert werden. Bitte versuche es erneut.",
    };
  }

  revalidatePath("/orga/dashboard");
  revalidatePath("/orga/incidents");
  redirect("/h/report?sent=1");
}

function isIncidentPriority(value: string): value is IncidentPriority {
  return incidentPriorities.includes(value as IncidentPriority);
}
