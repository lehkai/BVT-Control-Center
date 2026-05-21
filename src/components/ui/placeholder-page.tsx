import { SectionHeader } from "@/components/ui/section-header";

export function PlaceholderPage({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <div className="rounded-lg border border-dashed border-stone-300 bg-white p-6 text-sm leading-6 text-stone-600">
        Diese Ansicht ist fuer die naechste Umsetzungsphase vorbereitet.
      </div>
    </>
  );
}
