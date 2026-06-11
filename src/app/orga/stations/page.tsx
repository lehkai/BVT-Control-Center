import { AlertCircle, MapPin, RadioTower, UserRound } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import {
  getStationsPageData,
  stationStatuses,
  type OrgaStation,
} from "@/lib/data/operations";
import type { StationStatus } from "@/types/database";
import { updateStationStatus } from "./actions";

const statusLabels: Record<StationStatus, string> = {
  not_started: "Nicht gestartet",
  green: "Gruen",
  yellow: "Gelb",
  red: "Rot",
  done: "Erledigt",
};

const statusStyles: Record<StationStatus, string> = {
  not_started: "border-stone-200 bg-stone-50 text-stone-700",
  green: "border-emerald-200 bg-emerald-50 text-emerald-700",
  yellow: "border-yellow-200 bg-yellow-50 text-yellow-800",
  red: "border-red-200 bg-red-50 text-red-700",
  done: "border-sky-200 bg-sky-50 text-sky-700",
};

export default async function StationsPage() {
  const data = await getStationsPageData();

  return (
    <>
      <SectionHeader
        eyebrow="Orga"
        title="Stationen"
        description="Live-Status, Sichtbarkeit und offene Meldungen je Station."
      />

      {data.source === "placeholder" ? (
        <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Supabase ist lokal noch nicht konfiguriert. Sobald die Environment
          Variables gesetzt sind, erscheinen hier die Stationen.
        </div>
      ) : null}

      {data.stations.length ? (
        <div className="grid gap-3 lg:grid-cols-2">
          {data.stations.map((station) => (
            <StationCard key={station.id} station={station} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-stone-300 bg-white p-6 text-sm leading-6 text-stone-600">
          Noch keine Stationen hinterlegt.
        </div>
      )}
    </>
  );
}

function StationCard({ station }: { station: OrgaStation }) {
  const updateStatusAction = updateStationStatus.bind(null, station.id);

  return (
    <article className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex min-h-7 items-center gap-1.5 rounded-full border px-2.5 text-xs font-semibold ${statusStyles[station.status]}`}
        >
          <RadioTower className="size-3.5" aria-hidden="true" />
          {statusLabels[station.status]}
        </span>
        {station.openIncidents ? (
          <span className="inline-flex min-h-7 items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-2.5 text-xs font-semibold text-red-700">
            <AlertCircle className="size-3.5" aria-hidden="true" />
            {station.openIncidents} offen
          </span>
        ) : null}
        <span className="inline-flex min-h-7 items-center rounded-full border border-stone-200 bg-stone-50 px-2.5 text-xs font-semibold text-stone-600">
          {station.visibleToHelpers ? "Helfer sichtbar" : "Intern"}
        </span>
      </div>

      <h3 className="mt-3 text-lg font-semibold leading-7 text-stone-950">
        {station.name}
      </h3>
      {station.description ? (
        <p className="mt-2 text-sm leading-6 text-stone-600">
          {station.description}
        </p>
      ) : null}

      <div className="mt-4 grid gap-2 text-sm text-stone-600">
        <p>{station.areaName ?? "Ohne Bereich"}</p>
        {station.location ? (
          <p className="inline-flex items-center gap-2">
            <MapPin className="size-4" aria-hidden="true" />
            {station.location}
          </p>
        ) : null}
        <p className="inline-flex items-center gap-2">
          <UserRound className="size-4" aria-hidden="true" />
          {station.responsibleName ?? "Noch nicht zugewiesen"}
        </p>
      </div>

      <form action={updateStatusAction} className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
            Live-Status
          </span>
          <select
            className="mt-2 h-11 w-full rounded-md border border-stone-300 bg-white px-3 text-sm outline-none ring-emerald-600 focus:ring-2"
            name="status"
            defaultValue={station.status}
          >
            {stationStatuses.map((status) => (
              <option key={status} value={status}>
                {statusLabels[status]}
              </option>
            ))}
          </select>
        </label>
        <button className="inline-flex h-11 items-center justify-center self-end rounded-md bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800">
          Speichern
        </button>
      </form>
    </article>
  );
}
