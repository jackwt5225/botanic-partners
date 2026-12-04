import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Botanic Partners" },
  robots: { index: false, follow: false },
};

/** Holding page until Phase 2 builds the real home page. */
export default function Home() {
  return (
    <main className="mx-auto grid min-h-dvh max-w-2xl content-center gap-5 px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">Botanic Partners</h1>
      <p className="text-lg">
        Botanic Partners is a Northern Ireland firm that helps owners of established businesses plan succession, value
        their business and find the right buyer, so businesses and jobs stay local.
      </p>
      <p className="text-muted">This site is being built.</p>
      <p>
        <Link href="/brand">Review the brand directions</Link>
      </p>
    </main>
  );
}
