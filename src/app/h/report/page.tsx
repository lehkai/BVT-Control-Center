import { CheckCircle2 } from "lucide-react";
import { getHelperReportData } from "@/lib/data/helper";
import { ReportForm } from "./report-form";

type HelperReportPageProps = {
  searchParams?: Promise<{ sent?: string }>;
};

export default async function HelperReportPage({
  searchParams,
}: HelperReportPageProps) {
  const params = (await searchParams) ?? {};
  const data = await getHelperReportData();
  const wasSent = params.sent === "1";

  return (
    <div>
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
          Helferportal
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">
          Problem melden
        </h2>
      </div>

      {wasSent ? (
        <div className="mb-4 flex items-start gap-3 rounded-lg border border-emerald-300/30 bg-emerald-300/10 px-4 py-3 text-sm leading-6 text-emerald-100">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          Deine Meldung wurde gespeichert und ist im Orga-Board sichtbar.
        </div>
      ) : null}

      {data.source === "placeholder" ? (
        <div className="mb-4 rounded-lg border border-amber-300/30 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">
          Supabase ist lokal noch nicht konfiguriert. Meldungen koennen erst mit
          gesetzten Environment Variables gespeichert werden.
        </div>
      ) : null}

      <div className="rounded-lg border border-white/10 bg-white/[0.06] p-4">
        {data.stations.length ? (
          <ReportForm stations={data.stations} />
        ) : (
          <p className="text-sm leading-6 text-zinc-300">
            Es sind noch keine Stationen fuer Meldungen hinterlegt.
          </p>
        )}
      </div>
    </div>
  );
}
