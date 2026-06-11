"use server";

import { revalidatePath } from "next/cache";
import { feedbackStatuses } from "@/lib/data/feedback";
import { createClient } from "@/lib/supabase/server";
import type { FeedbackStatus } from "@/types/database";

export async function updateFeedbackStatus(
  feedbackId: string,
  formData: FormData,
) {
  const status = String(formData.get("status") ?? "");

  if (!feedbackStatuses.includes(status as FeedbackStatus)) {
    return;
  }

  const supabase = await createClient();
  await supabase
    .from("feedback_items")
    .update({ status: status as FeedbackStatus })
    .eq("id", feedbackId);

  revalidatePath("/orga/feedback");
}
