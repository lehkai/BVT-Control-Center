import Link from "next/link";
import { helperNavigation } from "@/lib/navigation";

export function HelperShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-white/10 px-4 py-5">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4">
          <Link href="/h" className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
              BVT 2026
            </p>
            <h1 className="truncate text-lg font-semibold">Helferportal</h1>
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-4xl px-4 py-6">{children}</main>
      <nav className="sticky bottom-0 border-t border-white/10 bg-zinc-950/95 px-2 py-2 backdrop-blur">
        <div className="mx-auto grid max-w-4xl grid-cols-4 gap-1 sm:grid-cols-7">
          {helperNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-md text-[0.68rem] font-medium text-zinc-300 hover:bg-white/10 hover:text-white"
            >
              <item.icon className="size-4" aria-hidden="true" />
              <span className="max-w-full truncate">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
