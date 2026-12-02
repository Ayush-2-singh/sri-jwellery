import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { site } from "@/lib/site";
import { logout } from "../actions";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

// Admin reads a session cookie on every request; there is nothing to prerender.
export const instant = false;

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <div className="min-h-dvh bg-[#f7f2e8]">
      <header className="sticky top-0 z-10 border-b border-line bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5">
          <Link href="/admin" className="flex items-baseline gap-2">
            <span className="font-display text-lg text-teal-900">{site.shortName}</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-muted">Admin</span>
          </Link>

          <nav className="flex items-center gap-4 text-[12px]">
            <Link href="/admin/products/new" className="text-teal-800 hover:text-teal-900">
              Add a piece
            </Link>
            <Link
              href="/"
              target="_blank"
              className="text-muted hover:text-teal-900"
            >
              View site ↗
            </Link>
            <form action={logout}>
              <button
                type="submit"
                className="text-muted underline decoration-line underline-offset-4 hover:text-sindoor"
              >
                Sign out
              </button>
            </form>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-8 md:py-10">{children}</main>
    </div>
  );
}
