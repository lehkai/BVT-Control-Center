import Link from "next/link";
import { helperNavigation } from "@/lib/navigation";

export default function HelperHomePage() {
  return (
    <div>
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
          Helferportal
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">
          Was brauchst du gerade?
        </h2>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {helperNavigation.slice(1).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex min-h-32 flex-col justify-between rounded-lg border border-white/10 bg-white/[0.06] p-4 text-white hover:bg-white/[0.1]"
          >
            <item.icon className="size-6 text-emerald-300" aria-hidden="true" />
            <span className="text-base font-semibold leading-tight">
              {item.label}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
