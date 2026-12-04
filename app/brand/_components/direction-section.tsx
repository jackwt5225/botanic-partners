import type { CSSProperties, ReactNode } from "react";

import { AA, contrastRatio, formatRatio } from "@/lib/color/contrast";
import { directionStyle, pairings, type Direction, type Palette } from "@/lib/brand/directions";
import { Wordmark, type WordmarkName } from "@/components/brand/wordmark";
import { ButtonStates, CardSamples, FormSample, HeroSample, TypeSpecimen } from "./samples";

const swatches: { key: keyof Palette; label: string }[] = [
  { key: "bg", label: "Page" },
  { key: "surface", label: "Surface" },
  { key: "surfaceAlt", label: "Alternate" },
  { key: "ink", label: "Ink" },
  { key: "muted", label: "Muted text" },
  { key: "primary", label: "Primary" },
  { key: "link", label: "Link" },
  { key: "accentText", label: "Accent text" },
  { key: "inputBorder", label: "Field edge" },
  { key: "danger", label: "Error" },
  { key: "inverseBg", label: "Dark section" },
  { key: "inverseAccent", label: "Dark-section action" },
];

const useLabel = { text: "Text", largeText: "Large text", nonText: "Edge or focus" } as const;

function Block({ id, title, intro, children }: { id?: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <div id={id} className="grid scroll-mt-6 gap-5">
      <div className="grid gap-1">
        <h3 className="text-2xl font-semibold">{title}</h3>
        {intro ? <p className="max-w-[70ch] text-muted">{intro}</p> : null}
      </div>
      {children}
    </div>
  );
}

function WordmarkPanel({ d }: { d: Direction }) {
  const mark = `${d.id}-mark` as WordmarkName;
  const sizes = d.id === "glasshouse" ? "h-16 sm:h-20" : d.id === "basalt" ? "h-8 sm:h-10" : "h-10 sm:h-12";
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {[false, true].map((inverse) => (
        <div
          key={String(inverse)}
          className={
            inverse
              ? "bp-inverse grid gap-6 rounded-bp p-6 sm:p-8"
              : "grid gap-6 rounded-bp border border-border bg-surface p-6 sm:p-8"
          }
        >
          <p className="text-sm text-muted">{inverse ? "Reversed, on dark" : "Full colour, on light"}</p>
          <Wordmark name={d.id} className={`${sizes} w-auto max-w-full`} />
          <div className="flex items-end gap-5">
            <Wordmark name={mark} className="size-16" label="Botanic Partners mark" />
            <Wordmark name={mark} className="size-8" label="Botanic Partners mark, small" />
            <Wordmark name={mark} className="size-4" label="Botanic Partners mark at favicon size" />
            <span className="text-sm text-muted">Mark at 64, 32 and 16px</span>
          </div>
          <p className="text-sm">
            <a href={`/brand/${d.id}-wordmark${inverse ? "-reversed" : ""}.svg`} download>
              Download wordmark SVG
            </a>
            {" · "}
            <a href={`/brand/${d.id}-mark${inverse ? "-reversed" : ""}.svg`} download>
              Download mark SVG
            </a>
          </p>
        </div>
      ))}
    </div>
  );
}

function PalettePanel({ d }: { d: Direction }) {
  const passing = pairings.filter((p) => contrastRatio(d.palette[p.fg], d.palette[p.bg]) >= AA[p.use]).length;
  return (
    <div className="grid gap-8">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {swatches.map(({ key, label }) => (
          <li key={key} className="overflow-hidden rounded-bp border border-border bg-surface">
            <div className="h-16" style={{ backgroundColor: d.palette[key] }} />
            <div className="p-3">
              <p className="text-sm font-semibold">{label}</p>
              <p className="font-mono text-sm text-muted">{d.palette[key]}</p>
            </div>
          </li>
        ))}
      </ul>

      <details className="group rounded-bp border border-border bg-surface">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-semibold [&::-webkit-details-marker]:hidden">
          <span>
            {passing} of {pairings.length} colour pairings pass WCAG 2.2 AA
            <span className="block text-[0.9375rem] font-normal text-muted">
              Text needs 4.5:1, field edges and focus rings 3:1. A unit test fails the build if any pairing drops below.
            </span>
          </span>
          <span aria-hidden="true" className="text-2xl leading-none transition-transform group-open:rotate-45">
            +
          </span>
        </summary>
        <div className="overflow-x-auto border-t border-border">
          <table className="w-full min-w-[36rem] border-collapse text-left text-[0.9375rem]">
            <caption className="sr-only">Contrast of each colour pairing in the {d.name} palette</caption>
            <thead>
              <tr className="border-y border-border bg-surface-alt">
                <th scope="col" className="px-4 py-2 font-semibold">
                  Sample
                </th>
                <th scope="col" className="px-4 py-2 font-semibold">
                  Used for
                </th>
                <th scope="col" className="px-4 py-2 font-semibold">
                  Ratio
                </th>
                <th scope="col" className="px-4 py-2 font-semibold">
                  AA minimum
                </th>
                <th scope="col" className="px-4 py-2 font-semibold">
                  Result
                </th>
              </tr>
            </thead>
            <tbody>
              {pairings.map((p) => {
                const fg = d.palette[p.fg];
                const bg = d.palette[p.bg];
                const ratio = contrastRatio(fg, bg);
                const pass = ratio >= AA[p.use];
                return (
                  <tr key={`${p.fg}-${p.bg}`} className="border-b border-border last:border-0">
                    <td className="px-4 py-2">
                      {p.use === "nonText" ? (
                        // Edges and focus rings are shown as a ring, not as text: that is how they are used.
                        <span
                          className="inline-flex h-8 w-16 items-center justify-center rounded-bp"
                          style={{ backgroundColor: bg }}
                          aria-hidden="true"
                        >
                          <span className="block h-5 w-10 rounded-bp" style={{ boxShadow: `inset 0 0 0 3px ${fg}` }} />
                        </span>
                      ) : (
                        <span
                          className="inline-flex h-8 min-w-16 items-center justify-center rounded-bp px-2 font-semibold"
                          style={{ color: fg, backgroundColor: bg, boxShadow: `inset 0 0 0 1px ${fg}33` }}
                          aria-hidden="true"
                        >
                          Aa
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2">
                      {p.note}
                      <span className="block text-sm text-muted">{useLabel[p.use]}</span>
                    </td>
                    <td className="px-4 py-2 font-semibold tabular-nums">{formatRatio(ratio)}:1</td>
                    <td className="px-4 py-2 tabular-nums">{AA[p.use]}:1</td>
                    <td className="px-4 py-2 font-semibold">{pass ? "✓ Pass" : "✗ Fail"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}

export function DirectionSection({ d }: { d: Direction }) {
  return (
    <section
      id={d.id}
      aria-labelledby={`${d.id}-title`}
      style={directionStyle(d) as CSSProperties}
      className="scroll-mt-0 border-t border-border bg-bg font-body text-ink"
    >
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-14 sm:px-8 lg:py-20">
        <header className="grid gap-5 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
          <div className="grid content-start gap-4">
            <p className="text-sm font-semibold tracking-wide text-accent-text uppercase">Direction {d.letter}</p>
            <h2 id={`${d.id}-title`} className="text-4xl font-semibold sm:text-5xl">
              {d.name}
            </h2>
            <p className="max-w-[60ch] text-lg">{d.summary}</p>
          </div>
          <dl className="grid content-start gap-4 rounded-bp border border-border bg-surface p-5">
            <div>
              <dt className="text-sm font-semibold text-muted">Feels like</dt>
              <dd>{d.feelsLike.join(" · ")}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-muted">Type</dt>
              <dd>
                {d.heading.family} headings, {d.body.family} body
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-muted">Watch out for</dt>
              <dd>{d.watchOut}</dd>
            </div>
          </dl>
        </header>

        <Block
          title="Wordmark"
          intro="Drawn from the heading typeface's own letter outlines, then adjusted. Works in one colour too."
        >
          <WordmarkPanel d={d} />
        </Block>

        <Block
          title="Sample hero"
          intro="The same copy in all three directions. Photos stay as labelled placeholders until we have real ones."
        >
          <HeroSample d={d} />
        </Block>

        <Block title="Type">
          <TypeSpecimen d={d} />
        </Block>

        <Block title="Colour">
          <PalettePanel d={d} />
        </Block>

        <Block id={`${d.id}-components`} title="Buttons and cards">
          <ButtonStates />
          <CardSamples />
        </Block>

        <Block
          id={`${d.id}-form`}
          title="Form"
          intro="One step of the valuation tool, with a hint, an error and an optional consent box."
        >
          <FormSample d={d} />
        </Block>
      </div>
    </section>
  );
}
