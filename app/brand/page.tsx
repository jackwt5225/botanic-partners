import type { Metadata } from "next";

import { directions } from "@/lib/brand/directions";
import { Wordmark } from "@/components/brand/wordmark";
import { brandFontVariables } from "./fonts";
import { DirectionSection } from "./_components/direction-section";

export const metadata: Metadata = {
  title: "Brand directions",
  description: "Three brand directions for Botanic Partners, for internal review.",
  robots: { index: false, follow: false },
};

export default function BrandPage() {
  return (
    <div className={brandFontVariables}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:rounded-bp focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <header className="mx-auto grid max-w-6xl gap-6 px-5 pt-12 pb-10 sm:px-8 lg:pt-16">
        <p className="text-sm font-semibold tracking-wide text-muted uppercase">For review · not public</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Botanic Partners: three brand directions</h1>
        <div className="grid max-w-[68ch] gap-4 text-lg">
          <p>
            Each direction has its own wordmark, colour palette and pair of typefaces, shown with the same hero,
            buttons, cards and form so you can compare like for like. Every text colour has been checked against WCAG
            2.2 AA.
          </p>
          <p>
            Pick one, or mix them, for example &ldquo;Glasshouse type with Ledger colours&rdquo;. The chosen direction
            then becomes the site&rsquo;s design tokens and a one-page BRAND.md. It is worth looking at this page on
            your phone as well as a laptop.
          </p>
        </div>
        <nav aria-label="Directions" className="pt-2">
          <ul className="grid gap-3 sm:grid-cols-3">
            {directions.map((d) => (
              <li key={d.id}>
                <a
                  href={`#${d.id}`}
                  className="grid gap-3 rounded-bp border border-border bg-surface p-5 text-ink no-underline hover:border-input-border"
                >
                  <span className="text-sm font-semibold text-muted">Direction {d.letter}</span>
                  <span
                    className="flex h-14 items-center"
                    style={
                      {
                        "--bp-wm-ink": d.palette.ink,
                        "--bp-wm-muted": d.palette.muted,
                        "--bp-wm-accent": d.palette.wordmarkAccent,
                      } as React.CSSProperties
                    }
                  >
                    <Wordmark
                      name={d.id}
                      decorative
                      className={
                        d.id === "glasshouse"
                          ? "h-12 w-auto"
                          : d.id === "basalt"
                            ? "h-5 w-auto max-w-full"
                            : "h-7 w-auto max-w-full"
                      }
                    />
                  </span>
                  <span className="font-semibold underline underline-offset-4">{d.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="main">
        {directions.map((d) => (
          <DirectionSection key={d.id} d={d} />
        ))}
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-3 px-5 py-12 text-muted sm:px-8">
          <p>
            All fonts are under the SIL Open Font License and are served from our own domain. All photographs are
            placeholders. Wordmarks are original, drawn from the fonts&rsquo; outlines.
          </p>
        </div>
      </footer>
    </div>
  );
}
