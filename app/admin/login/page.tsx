import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { site } from "@/lib/site";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export const instant = false;

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <main className="flex min-h-dvh items-center justify-center px-5 py-16">
      <div className="w-full max-w-sm">
        <p className="eyebrow text-gold">Back office</p>
        <h1 className="mt-3 font-display text-3xl text-teal-900">{site.name}</h1>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">
          Sign in to add a piece to the shelf. Nothing here is public.
        </p>

        <LoginForm />

        <Link
          href="/"
          className="mt-6 inline-block text-[12px] text-muted underline decoration-line underline-offset-4 hover:text-teal-900"
        >
          Back to the website
        </Link>
      </div>
    </main>
  );
}
