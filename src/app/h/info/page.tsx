import { BookOpen, MapPin } from "lucide-react";
import { getHelperInfoData } from "@/lib/data/helper";

const categoryLabels: Record<string, string> = {
  helferinfo: "Helferinfo",
  station: "Station",
  aufbau: "Aufbau",
  abbau: "Abbau",
  sicherheit: "Sicherheit",
  jugendschutz: "Jugendschutz",
  kasse: "Kasse",
  verpflegung: "Verpflegung",
  kommunikation: "Kommunikation",
};

export default async function HelperInfoPage() {
  const data = await getHelperInfoData();

  return (
    <div>
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
          Helferportal
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">
          Wichtige Infos
        </h2>
      </div>

      {data.source === "placeholder" ? (
        <div className="mb-4 rounded-lg border border-amber-300/30 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">
          Supabase ist lokal noch nicht konfiguriert. Sobald die Environment
          Variables gesetzt sind, erscheinen hier die Helferinfos.
        </div>
      ) : null}

      {data.articles.length ? (
        <div className="grid gap-3">
          {data.articles.map((article) => (
            <article
              key={article.id}
              className="rounded-lg border border-white/10 bg-white/[0.06] p-4"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex min-h-7 items-center gap-1.5 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-2.5 text-xs font-semibold text-emerald-100">
                  <BookOpen className="size-3.5" aria-hidden="true" />
                  {categoryLabels[article.category] ?? article.category}
                </span>
                {article.stationName ? (
                  <span className="inline-flex min-h-7 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-2.5 text-xs font-semibold text-zinc-200">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {article.stationName}
                  </span>
                ) : null}
              </div>
              <h3 className="mt-3 text-lg font-semibold leading-7">
                {article.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-zinc-300">
                {article.content}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-white/15 bg-white/[0.04] p-5 text-sm leading-6 text-zinc-300">
          Noch keine Helferinfos hinterlegt.
        </div>
      )}
    </div>
  );
}
