import Link from "next/link";
import { LogOut } from "lucide-react";
import { logout } from "@/app/login/actions";
import { orgaNavigation } from "@/lib/navigation";

export function OrgaShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-950">
      <aside className="hidden border-r border-stone-200 bg-white lg:fixed lg:inset-y-0 lg:flex lg:w-72 lg:flex-col">
        <div className="border-b border-stone-200 px-6 py-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            BVT 2026
          </p>
          <h1 className="mt-2 text-xl font-semibold">Control Center</h1>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {orgaNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium text-stone-700 hover:bg-stone-100 hover:text-stone-950"
            >
              <item.icon className="size-4" aria-hidden="true" />
              {item.label}
            </Link>
          ))}
        </nav>
        <form action={logout} className="border-t border-stone-200 p-4">
          <button className="flex min-h-11 w-full items-center gap-3 rounded-md px-3 text-sm font-medium text-stone-700 hover:bg-stone-100 hover:text-stone-950">
            <LogOut className="size-4" aria-hidden="true" />
            Abmelden
          </button>
        </form>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-stone-200 bg-white/95 px-4 py-4 backdrop-blur lg:hidden">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            BVT 2026
          </p>
          <h1 className="text-lg font-semibold">Control Center</h1>
        </header>
        <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
