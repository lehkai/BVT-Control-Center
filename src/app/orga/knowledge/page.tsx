import { BookOpen, Eye, EyeOff, Filter, MapPin, RotateCcw } from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/section-header";
import {
  getKnowledgePageData,
  knowledgeCategories,
  parseKnowledgeFilters,
  type KnowledgeArticle,
} from "@/lib/data/knowledge";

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

type KnowledgePageProps = {
  searchParams?: Promise<{
    category?: string | string[];
    visibility?: string | string[];
  }>;
};

export default async function KnowledgePage({
  searchParams,
}: KnowledgePageProps) {
  const params = (await searchParams) ?? {};
  const filters = parseKnowledgeFilters(params);
  const data = await getKnowledgePageData(filters);

  return (
    <>
      <SectionHeader
        eyebrow="Orga"
        title="Wissen"
        description="Helferinfos, Regeln und Stationswissen intern pruefen."
      />

      {data.source === "placeholder" ? (
        <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Supabase ist lokal noch nicht konfiguriert. Sobald die Environment
          Variables gesetzt sind, erscheinen hier die Wissensartikel.
        </div>
      ) : null}

      <form
        action="/orga/knowledge"
        className="mb-5 grid gap-3 rounded-lg border border-stone-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_1fr_auto_auto]"
      >
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
            Kategorie
          </span>
          <select
            className="mt-2 h-11 w-full rounded-md border border-stone-300 bg-white px-3 text-sm outline-none ring-emerald-600 focus:ring-2"
            name="category"
            defaultValue={filters.category ?? ""}
          >
            <option value="">Alle</option>
            {knowledgeCategories.map((category) => (
              <option key={category} value={category}>
                {categoryLabels[category]}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
            Sichtbarkeit
          </span>
          <select
            className="mt-2 h-11 w-full rounded-md border border-stone-300 bg-white px-3 text-sm outline-none ring-emerald-600 focus:ring-2"
            name="visibility"
            defaultValue={filters.visibility ?? ""}
          >
            <option value="">Alle</option>
            <option value="helper-visible">Helfer sichtbar</option>
            <option value="internal">Intern</option>
          </select>
        </label>

        <button className="inline-flex h-11 items-center justify-center gap-2 self-end rounded-md bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800">
          <Filter className="size-4" aria-hidden="true" />
          Filtern
        </button>
        <Link
          className="inline-flex h-11 items-center justify-center gap-2 self-end rounded-md border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-700 hover:bg-stone-50"
          href="/orga/knowledge"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Zuruecksetzen
        </Link>
      </form>

      <div className="mb-3 text-sm text-stone-600">
        {data.articles.length === 1
          ? "1 Artikel"
          : `${data.articles.length} Artikel`}
      </div>

      {data.articles.length ? (
        <div className="grid gap-3 lg:grid-cols-2">
          {data.articles.map((article) => (
            <KnowledgeCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-stone-300 bg-white p-6 text-sm leading-6 text-stone-600">
          Keine Wissensartikel fuer diese Filter gefunden.
        </div>
      )}
    </>
  );
}

function KnowledgeCard({ article }: { article: KnowledgeArticle }) {
  return (
    <article className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap gap-2">
        <span className="inline-flex min-h-7 items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 text-xs font-semibold text-emerald-700">
          <BookOpen className="size-3.5" aria-hidden="true" />
          {categoryLabels[article.category] ?? article.category}
        </span>
        <span
          className={
            article.helperVisible
              ? "inline-flex min-h-7 items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-2.5 text-xs font-semibold text-sky-700"
              : "inline-flex min-h-7 items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-2.5 text-xs font-semibold text-stone-600"
          }
        >
          {article.helperVisible ? (
            <Eye className="size-3.5" aria-hidden="true" />
          ) : (
            <EyeOff className="size-3.5" aria-hidden="true" />
          )}
          {article.helperVisible ? "Helfer sichtbar" : "Intern"}
        </span>
        {article.stationName ? (
          <span className="inline-flex min-h-7 items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-2.5 text-xs font-semibold text-stone-600">
            <MapPin className="size-3.5" aria-hidden="true" />
            {article.stationName}
          </span>
        ) : null}
      </div>

      <h3 className="mt-3 text-lg font-semibold leading-7 text-stone-950">
        {article.title}
      </h3>
      <p className="mt-2 line-clamp-4 text-sm leading-6 text-stone-600">
        {article.content}
      </p>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-stone-500">
        <span>Slug: {article.slug}</span>
        {article.source ? <span>Quelle: {article.source}</span> : null}
        <span>Aktualisiert: {formatDateTime(article.updatedAt)}</span>
        {article.lastReviewedAt ? (
          <span>Geprueft: {formatDate(article.lastReviewedAt)}</span>
        ) : null}
      </div>
    </article>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(value));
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
