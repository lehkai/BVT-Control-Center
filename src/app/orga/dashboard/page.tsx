import Link from "next/link";
import { SectionHeader } from "@/components/ui/section-header";
import { getDashboardMetrics } from "@/lib/data/dashboard";

export default async function DashboardPage() {
  const metrics = await getDashboardMetrics();
  const dashboardCards = [
    {
      label: "Offene Aufgaben",
      value: String(metrics.openTasks),
      hint: "Nicht erledigte Aufgaben",
      href: "/orga/tasks",
    },
    {
      label: "Kritische Punkte",
      value: String(metrics.criticalTasks),
      hint: "Prioritaet urgent/critical",
      href: "/orga/tasks?priority=urgent-critical",
    },
    {
      label: "Live-Meldungen",
      value: String(metrics.openIncidents),
      hint: "Nicht geloeste Incidents",
      href: "/orga/incidents",
    },
    {
      label: "Stationen rot",
      value: String(metrics.redStations),
      hint: "Live-Status red",
      href: "/orga/stations",
    },
  ];

  return (
    <>
      <SectionHeader
        eyebrow="Orga"
        title="Dashboard"
        description="Startpunkt fuer Aufgaben, Live-Lage und kritische Turnierpunkte."
      />
      {metrics.source === "placeholder" ? (
        <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Supabase ist lokal noch nicht konfiguriert. Die Karten zeigen
          Platzhalterwerte.
        </div>
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardCards.map((card) => (
          <Link
            key={card.label}
            className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm hover:border-emerald-200 hover:shadow-md"
            href={card.href}
          >
            <p className="text-sm font-medium text-stone-600">{card.label}</p>
            <p className="mt-3 text-3xl font-semibold">{card.value}</p>
            <p className="mt-2 text-xs leading-5 text-stone-500">{card.hint}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
