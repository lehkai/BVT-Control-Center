"use server";

import { revalidatePath } from "next/cache";
import { incidentStatuses } from "@/lib/data/incidents";
import { createClient } from "@/lib/supabase/server";
import type { IncidentStatus } from "@/types/database";

export async function updateIncidentStatus(
  incidentId: string,
  formData: FormData,
) {
  const status = String(formData.get("status") ?? "");

  if (!incidentStatuses.includes(status as IncidentStatus)) {
    return;
  }

  const resolvedAt =
    status === "resolved" || status === "closed" ? new Date().toISOString() : null;

  const supabase = await createClient();
  await supabase
    .from("incidents")
    .update({
      status: status as IncidentStatus,
      resolved_at: resolvedAt,
    })
    .eq("id", incidentId);

  revalidatePath("/orga/dashboard");
  revalidatePath("/orga/incidents");
  revalidatePath(`/orga/incidents/${incidentId}`);
}
