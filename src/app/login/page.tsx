import { SectionHeader } from "@/components/ui/section-header";
import { LoginForm } from "@/components/auth/login-form";

const reasonMessages: Record<string, string> = {
  "missing-supabase-env":
    "Supabase ist lokal noch nicht konfiguriert. Lege zuerst .env.local an.",
  "not-authorized":
    "Dein Konto ist angemeldet, hat aber keine Orga-Berechtigung.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string }>;
}) {
  const { reason } = await searchParams;
  const reasonMessage = reason ? reasonMessages[reason] : undefined;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-4">
      <SectionHeader
        eyebrow="Login"
        title="Orga-Zugang"
        description="Melde dich mit deinem Supabase Auth-Konto an."
      />
      <div className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
        {reasonMessage ? (
          <p className="mb-4 rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-800">
            {reasonMessage}
          </p>
        ) : null}
        <LoginForm />
      </div>
    </main>
  );
}
