import { Filter, MapPin, RotateCcw, UserRound } from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/section-header";
import {
  feedbackCategories,
  feedbackSeverities,
  feedbackStatuses,
  getFeedbackPageData,
  parseFeedbackFilters,
  type FeedbackItem,
} from "@/lib/data/feedback";
import type { FeedbackSeverity, FeedbackStatus } from "@/types/database";
import { updateFeedbackStatus } from "./actions";

const statusLabels: Record<FeedbackStatus, string> = {
  new: "Neu",
  reviewed: "Geprueft",
  converted: "Ueberfuehrt",
  rejected: "Abgelehnt",
  closed: "Geschlossen",
};

const severityLabels: Record<FeedbackSeverity, string> = {
  low: "Niedrig",
  medium: "Mittel",
  high: "Hoch",
  critical: "Kritisch",
};

const categoryLabels: Record<string, string> = {
  organisation: "Organisation",
  helfer: "Helfer",
  stationen: "Stationen",
  verpflegung: "Verpflegung",
  kommunikation: "Kommunikation",
  sicherheit: "Sicherheit",
  turnier: "Turnier",
  sonstiges: "Sonstiges",
};

const statusStyles: Record<FeedbackStatus, string> = {
  new: "border-red-200 bg-red-50 text-red-700",
  reviewed: "border-sky-200 bg-sky-50 text-sky-700",
  converted: "border-emerald-200 bg-emerald-50 text-emerald-700",
  rejected: "border-stone-200 bg-stone-100 text-stone-500",
  closed: "border-stone-200 bg-stone-100 text-stone-500",
};

const severityStyles: Record<FeedbackSeverity, string> = {
  low: "border-stone-200 bg-white text-stone-600",
  medium: "border-blue-200 bg-blue-50 text-blue-700",
  high: "border-orange-200 bg-orange-50 text-orange-800",
  critical: "border-red-200 bg-red-50 text-red-700",
};

type FeedbackPageProps = {
  searchParams?: Promise<{
    status?: string | string[];
    severity?: string | string[];
    category?: string | string[];
  }>;
};

export default async function FeedbackPage({ searchParams }: FeedbackPageProps) {
  const params = (await searchParams) ?? {};
  const filters = parseFeedbackFilters(params);
  const data = await getFeedbackPageData(filters);

  return (
    <>
      <SectionHeader
        eyebrow="Orga"
        title="Feedback"
        description="Feedbackpunkte sammeln, bewerten und fuer Verbesserungen vorbereiten."
      />

      {data.source === "placeholder" ? (
        <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Supabase ist lokal noch nicht konfiguriert. Sobald die Environment
          Variables gesetzt sind, erscheinen hier Feedbackpunkte.
        </div>
      ) : null}

      <form
        action="/orga/feedback"
        className="mb-5 grid gap-3 rounded-lg border border-stone-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_1fr_1fr_auto_auto]"
      >
        <FilterSelect
          label="Status"
          name="status"
          options={feedbackStatuses.map((status) => ({
            label: statusLabels[status],
            value: status,
          }))}
          value={filters.status ?? ""}
        />
        <FilterSelect
          label="Dringlichkeit"
          name="severity"
          options={feedbackSeverities.map((severity) => ({
            label: severityLabels[severity],
            value: severity,
          }))}
          value={filters.severity ?? ""}
        />
        <FilterSelect
          label="Kategorie"
          name="category"
          options={feedbackCategories.map((category) => ({
            label: categoryLabels[category],
            value: category,
          }))}
          value={filters.category ?? ""}
        />
        <button className="inline-flex h-11 items-center justify-center gap-2 self-end rounded-md bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800">
          <Filter className="size-4" aria-hidden="true" />
          Filtern
        </button>
        <Link
          className="inline-flex h-11 items-center justify-center gap-2 self-end rounded-md border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-700 hover:bg-stone-50"
          href="/orga/feedback"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Zuruecksetzen
        </Link>
      </form>

      <div className="mb-3 text-sm text-stone-600">
        {data.feedbackItems.length === 1
          ? "1 Feedbackpunkt"
          : `${data.feedbackItems.length} Feedbackpunkte`}
      </div>

      {data.feedbackItems.length ? (
        <div className="grid gap-3">
          {data.feedbackItems.map((item) => (
            <FeedbackCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-stone-300 bg-white p-6 text-sm leading-6 text-stone-600">
          Keine Feedbackpunkte fuer diese Filter gefunden.
        </div>
      )}
    </>
  );
}

function FilterSelect({
  label,
  name,
  options,
  value,
}: {
  label: string;
  name: string;
  options: Array<{ label: string; value: string }>;
  value: string;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
        {label}
      </span>
      <select
        className="mt-2 h-11 w-full rounded-md border border-stone-300 bg-white px-3 text-sm outline-none ring-emerald-600 focus:ring-2"
        name={name}
        defaultValue={value}
      >
        <option value="">Alle</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function FeedbackCard({ item }: { item: FeedbackItem }) {
  const updateStatusAction = updateFeedbackStatus.bind(null, item.id);

  return (
    <article className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap gap-2">
        <Badge className={statusStyles[item.status]}>
          {statusLabels[item.status]}
        </Badge>
        <Badge className={severityStyles[item.severity]}>
          {severityLabels[item.severity]}
        </Badge>
        <Badge className="border-stone-200 bg-stone-50 text-stone-600">
          {categoryLabels[item.category] ?? item.category}
        </Badge>
      </div>

      <div className="mt-3 grid gap-4 lg:grid-cols-[1fr_auto]">
        <div>
          <h3 className="text-lg font-semibold leading-7 text-stone-950">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            {item.content}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-stone-600">
            {item.sourceName ? (
              <span className="inline-flex items-center gap-1.5">
                <UserRound className="size-4" aria-hidden="true" />
                {item.sourceName}
              </span>
            ) : null}
            {item.stationName || item.areaName ? (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4" aria-hidden="true" />
                {item.stationName ?? item.areaName}
              </span>
            ) : null}
            <span>{formatDateTime(item.createdAt)}</span>
          </div>
        </div>

        <form action={updateStatusAction} className="min-w-52">
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
              Status
            </span>
            <select
              className="mt-2 h-10 w-full rounded-md border border-stone-300 bg-white px-3 text-sm outline-none ring-emerald-600 focus:ring-2"
              name="status"
              defaultValue={item.status}
            >
              {feedbackStatuses.map((status) => (
                <option key={status} value={status}>
                  {statusLabels[status]}
                </option>
              ))}
            </select>
          </label>
          <button className="mt-2 inline-flex h-10 w-full items-center justify-center rounded-md bg-emerald-700 px-3 text-sm font-semibold text-white hover:bg-emerald-800">
            Speichern
          </button>
        </form>
      </div>
    </article>
  );
}

function Badge({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`inline-flex min-h-7 items-center rounded-full border px-2.5 text-xs font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}
