"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { taskStatuses } from "@/lib/data/tasks";
import type { TaskStatus } from "@/types/database";

export async function updateTaskStatus(taskId: string, formData: FormData) {
  const status = String(formData.get("status") ?? "");

  if (!taskStatuses.includes(status as TaskStatus)) {
    return;
  }

  const supabase = await createClient();
  const progress = status === "done" ? 100 : undefined;

  await supabase
    .from("tasks")
    .update({
      status: status as TaskStatus,
      ...(progress === undefined ? {} : { progress }),
    })
    .eq("id", taskId);

  revalidateTaskViews(taskId);
}

export async function updateTaskProgress(taskId: string, formData: FormData) {
  const progress = Number(formData.get("progress"));

  if (!Number.isFinite(progress)) {
    return;
  }

  const normalizedProgress = Math.max(0, Math.min(100, Math.round(progress)));
  const supabase = await createClient();

  await supabase
    .from("tasks")
    .update({ progress: normalizedProgress })
    .eq("id", taskId);

  revalidateTaskViews(taskId);
}

export async function toggleChecklistItem(
  taskId: string,
  itemId: string,
  formData: FormData,
) {
  const isDone = formData.get("is_done") === "on";
  const supabase = await createClient();

  await supabase
    .from("task_checklist_items")
    .update({ is_done: isDone })
    .eq("id", itemId)
    .eq("task_id", taskId);

  revalidateTaskViews(taskId);
}

export async function returnToTaskList() {
  redirect("/orga/tasks");
}

function revalidateTaskViews(taskId: string) {
  revalidatePath("/orga/dashboard");
  revalidatePath("/orga/tasks");
  revalidatePath(`/orga/tasks/${taskId}`);
}
