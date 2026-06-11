"use server";

import { revalidatePath } from "next/cache";
import { stationStatuses } from "@/lib/data/operations";
import { createClient } from "@/lib/supabase/server";
import type { StationStatus } from "@/types/database";

export async function updateStationStatus(
  stationId: string,
  formData: FormData,
) {
  const status = String(formData.get("status") ?? "");

  if (!stationStatuses.includes(status as StationStatus)) {
    return;
  }

  const supabase = await createClient();
  await supabase
    .from("stations")
    .update({ status: status as StationStatus })
    .eq("id", stationId);

  revalidatePath("/orga/dashboard");
  revalidatePath("/orga/stations");
  revalidatePath("/orga/areas");
  revalidatePath("/h/stations");
}
