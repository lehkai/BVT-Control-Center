import { MapPin, SignalHigh } from "lucide-react";
import { getHelperStationsData } from "@/lib/data/helper";
import type { StationStatus } from "@/types/database";

const statusLabels: Record<StationStatus, string> = {
  not_started: "Nicht gestartet",
  green: "Gruen",
  yellow: "Gelb",
  red: "Rot",
  done: "Erledigt",
};

const statusStyles: Record<StationStatus, string> = {
  not_started: "border-zinc-500/40 bg-zinc-500/10 text-zinc-200",
  green: "border-emerald-300/30 bg-emerald-300/10 text-emerald-100",
  yellow: "border-yellow-300/30 bg-yellow-300/10 text-yellow-100",
  red: "border-red-300/30 bg-red-300/10 text-red-100",
  done: "border-sky-300/30 bg-sky-300/10 text-sky-100",
};

export default async function HelperStationsPage() {
  const data = await getHelperStationsData();

  return (
    <div>
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
          Helferportal
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">
          Stationen
        </h2>
      </div>

      {data.source === "placeholder" ? (
        <div className="mb-4 rounded-lg border border-amber-300/30 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">
          Supabase ist lokal noch nicht konfiguriert. Sobald die Environment
          Variables gesetzt sind, erscheinen hier die Stationen.
        </div>
      ) : null}

      {data.stations.length ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {data.stations.map((station) => (
            <article
              key={station.id}
              className="rounded-lg border border-white/10 bg-white/[0.06] p-4"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex min-h-7 items-center gap-1.5 rounded-full border px-2.5 text-xs font-semibold ${statusStyles[station.status]}`}
                >
                  <SignalHigh className="size-3.5" aria-hidden="true" />
                  {statusLabels[station.status]}
                </span>
                {station.areaName ? (
                  <span className="inline-flex min-h-7 items-center rounded-full border border-white/10 bg-white/[0.06] px-2.5 text-xs font-semibold text-zinc-200">
                    {station.areaName}
                  </span>
                ) : null}
              </div>
              <h3 className="mt-3 text-lg font-semibold leading-7">
                {station.name}
              </h3>
              {station.location ? (
                <p className="mt-2 inline-flex items-center gap-2 text-sm text-zinc-300">
                  <MapPin className="size-4" aria-hidden="true" />
                  {station.location}
                </p>
              ) : null}
              {station.description ? (
                <p className="mt-3 text-sm leading-6 text-zinc-300">
                  {station.description}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-white/15 bg-white/[0.04] p-5 text-sm leading-6 text-zinc-300">
          Noch keine Stationen hinterlegt.
        </div>
      )}
    </div>
  );
}
