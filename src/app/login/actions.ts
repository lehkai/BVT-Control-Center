"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type LoginState = {
  message?: string;
};

export async function login(
  _previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { message: "Bitte E-Mail und Passwort eingeben." };
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return { message: "Login fehlgeschlagen. Bitte pruefe deine Zugangsdaten." };
    }
  } catch {
    return {
      message:
        "Supabase ist noch nicht konfiguriert. Bitte .env.local mit URL und Anon Key anlegen.",
    };
  }

  redirect("/orga/dashboard");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
