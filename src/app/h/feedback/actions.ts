"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { feedbackCategories, feedbackSeverities } from "@/lib/feedback-options";
import { createClient } from "@/lib/supabase/server";
import type { FeedbackSeverity } from "@/types/database";

export type SubmitFeedbackState = {
  message?: string;
};

export async function submitFeedback(
  _previousState: SubmitFeedbackState,
  formData: FormData,
): Promise<SubmitFeedbackState> {
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const category = String(formData.get("category") ?? "sonstiges");
  const severity = String(formData.get("severity") ?? "medium");
  const sourceName = String(formData.get("source_name") ?? "").trim();
  const stationId = String(formData.get("station_id") ?? "").trim();

  if (!title || !content) {
    return { message: "Bitte Titel und Feedback ausfuellen." };
  }

  if (!feedbackCategories.includes(category as never)) {
    return { message: "Bitte eine gueltige Kategorie waehlen." };
  }

  if (!feedbackSeverities.includes(severity as FeedbackSeverity)) {
    return { message: "Bitte eine gueltige Dringlichkeit waehlen." };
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
        "Es ist noch kein Event fuer Feedback konfiguriert. Bitte Orga informieren.",
    };
  }

  const selectedStation = stationId
    ? stations.find((station) => station.id === stationId)
    : null;

  if (stationId && !selectedStation) {
    return { message: "Die gewaehlte Station ist nicht gueltig." };
  }

  const { error } = await supabase.from("feedback_items").insert({
    event_id: selectedStation?.event_id ?? stations[0].event_id,
    source_event_year: 2026,
    source_type: "helper",
    source_name: sourceName || null,
    category,
    title,
    content,
    severity: severity as FeedbackSeverity,
    linked_area_id: selectedStation?.area_id ?? null,
    linked_station_id: selectedStation?.id ?? null,
  });

  if (error) {
    return {
      message:
        "Das Feedback konnte nicht gespeichert werden. Ist die Feedback-Migration bereits in Supabase ausgefuehrt?",
    };
  }

  revalidatePath("/orga/feedback");
  redirect("/h/feedback?sent=1");
}
