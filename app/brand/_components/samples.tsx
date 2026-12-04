import type { Direction } from "@/lib/brand/directions";
import { Wordmark } from "@/components/brand/wordmark";
import { PhotoPlaceholder } from "@/components/photo-placeholder";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import {
  Checkbox,
  Field,
  FieldError,
  FieldHint,
  Input,
  InputWithPrefix,
  Label,
  NativeSelect,
  Radio,
} from "@/components/ui/form-controls";
import { cn } from "@/lib/utils";

/* Copy shared by all three directions so they can be compared like for like. */
const hero = {
  eyebrow: "Succession for Northern Ireland businesses",
  headline: "Know what your business is worth. Plan who carries it on.",
  lead: "Botanic Partners helps owners of established Northern Ireland businesses plan succession, value their business and find the right buyer, so businesses and jobs stay local. Start with a free, confidential valuation and readiness score. It takes about three minutes. Nothing is shared without your permission.",
  primary: "Get a free valuation",
  secondary: "How it works",
};

const navItems = ["Selling", "How it works", "Buyers", "Insights", "About"];

function SampleHeader({ d, inverse = false }: { d: Direction; inverse?: boolean }) {
  const wordmarkClass = d.id === "glasshouse" ? "h-11" : d.id === "basalt" ? "h-6 sm:h-7" : "h-7 sm:h-8";
  return (
    // Decorative mock of the site header: hidden from assistive technology, nothing focusable.
    <div
      aria-hidden="true"
      className={cn(
        "flex items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-8",
        inverse && "border-transparent",
      )}
    >
      <Wordmark name={d.id} className={wordmarkClass} decorative />
      <div className="hidden items-center gap-6 text-[0.9375rem] font-medium lg:flex">
        {navItems.map((item) => (
          <span key={item}>{item}</span>
        ))}
        <span className="inline-flex min-h-10 items-center rounded-bp bg-primary px-4 font-semibold text-on-primary">
          Free valuation
        </span>
      </div>
      <span className="inline-flex min-h-10 items-center rounded-bp border-2 border-current px-3 text-sm font-semibold lg:hidden">
        Menu
      </span>
    </div>
  );
}

function HeroActions({ d }: { d: Direction }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button asChild size="lg">
        <a href={`#${d.id}-form`}>{hero.primary}</a>
      </Button>
      <Button asChild size="lg" variant="secondary">
        <a href={`#${d.id}-components`}>{hero.secondary}</a>
      </Button>
    </div>
  );
}

function ExampleResult() {
  return (
    <Card className="shadow-sm">
      <CardContent className="grid gap-5">
        <p className="text-sm font-semibold tracking-wide text-accent-text uppercase">
          Example result (illustration only)
        </p>
        <div>
          <p className="text-muted">Indicative value range</p>
          <p className="font-heading text-3xl font-semibold tabular-nums sm:text-4xl">£1.2m to £1.6m</p>
        </div>
        <div>
          <div className="flex items-baseline justify-between">
            <p className="text-muted">Readiness score</p>
            <p className="font-heading text-2xl font-semibold tabular-nums">
              64<span className="text-base font-normal text-muted"> / 100</span>
            </p>
          </div>
          <div aria-hidden="true" className="mt-2 h-2.5 overflow-hidden rounded-full bg-surface-alt">
            <div className="h-full w-[64%] rounded-full bg-primary" />
          </div>
        </div>
        <p className="text-[0.9375rem] text-muted">An estimate, not a formal valuation or financial advice.</p>
      </CardContent>
    </Card>
  );
}

export function HeroSample({ d }: { d: Direction }) {
  if (d.id === "ledger") {
    return (
      <div className="overflow-hidden rounded-bp border border-border bg-bg">
        <SampleHeader d={d} />
        <div className="grid items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:py-16">
          <div className="grid gap-6">
            <p className="text-sm font-semibold tracking-wide text-accent-text uppercase">{hero.eyebrow}</p>
            <h4 className="text-[2.25rem] leading-[1.08] font-semibold tracking-tight sm:text-[3.25rem]">
              {hero.headline}
            </h4>
            <p className="max-w-[60ch] text-lg text-muted">{hero.lead}</p>
            <HeroActions d={d} />
          </div>
          <ExampleResult />
        </div>
      </div>
    );
  }

  if (d.id === "glasshouse") {
    return (
      <div className="overflow-hidden rounded-bp border border-border bg-bg">
        <SampleHeader d={d} />
        <div className="grid gap-10 px-5 pt-12 pb-8 text-center sm:px-8 lg:pt-16">
          <div className="mx-auto grid max-w-3xl justify-items-center gap-6">
            <p className="text-sm font-semibold tracking-[0.14em] text-accent-text uppercase">{hero.eyebrow}</p>
            <h4 className="text-[2.5rem] leading-[1.05] font-medium tracking-tight [font-variation-settings:'opsz'_72] sm:text-[3.75rem]">
              {hero.headline}
            </h4>
            <p className="max-w-[58ch] text-lg text-muted">{hero.lead}</p>
            <HeroActions d={d} />
          </div>
          <PhotoPlaceholder
            description="A working NI business on an ordinary morning, for example a family engineering firm in Mid Ulster."
            className="aspect-[4/3] sm:aspect-[21/9]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="bp-inverse overflow-hidden rounded-bp">
      <SampleHeader d={d} inverse />
      <div className="grid items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:py-16">
        <div className="grid gap-6">
          <p className="text-sm font-semibold tracking-wide text-accent-text uppercase">{hero.eyebrow}</p>
          <h4 className="text-[2.25rem] leading-[1.02] font-bold tracking-tight [font-stretch:85%] sm:text-[3.5rem]">
            {hero.headline}
          </h4>
          <p className="max-w-[60ch] text-lg text-muted">{hero.lead}</p>
          <HeroActions d={d} />
        </div>
        <PhotoPlaceholder
          description="Owner and long-serving staff member on site, for example a building services firm in Newry."
          className="aspect-[4/3]"
        />
      </div>
    </div>
  );
}

export function TypeSpecimen({ d }: { d: Direction }) {
  const display =
    d.id === "glasshouse"
      ? "font-medium [font-variation-settings:'opsz'_72]"
      : d.id === "basalt"
        ? "font-bold [font-stretch:85%]"
        : "font-semibold tracking-tight";
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="grid content-start gap-5">
        <p className="text-sm text-muted">
          Headings: <strong className="text-ink">{d.heading.family}</strong>. {d.heading.why}
        </p>
        <p className={cn("font-heading text-5xl leading-none", display)}>Succession, done well.</p>
        <p className={cn("font-heading text-3xl leading-tight", display)}>What is my business worth?</p>
        <p className={cn("font-heading text-2xl leading-snug", display)}>
          How long does a sale take in Northern Ireland?
        </p>
      </div>
      <div className="grid content-start gap-5">
        <p className="text-sm text-muted">
          Body: <strong className="text-ink">{d.body.family}</strong>. {d.body.why}
        </p>
        <p className="text-lg">
          Most owners we meet have spent 20 or 30 years building something that works. The team knows the customers, the
          customers trust the team, and the books are sound. What is missing is a plan for the next owner.
        </p>
        <p>
          Selling well usually takes two to three years of preparation, not two to three months. The earlier you start,
          the more choice you have about who takes over and on what terms.
        </p>
        <p className="text-sm text-muted">Small print and captions look like this. Last updated 4 December 2026.</p>
        <dl className="grid grid-cols-3 gap-3 rounded-bp border border-border bg-surface p-4 tabular-nums">
          <div>
            <dt className="text-sm text-muted">Example range</dt>
            <dd className="font-heading text-xl font-semibold">£1,240,000</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Example multiple</dt>
            <dd className="font-heading text-xl font-semibold">4.5×</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Example score</dt>
            <dd className="font-heading text-xl font-semibold">64/100</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

const forcedHover = "!bg-primary-hover";
const forcedHoverSecondary = "!bg-ink/[0.06]";
const forcedFocus = "[outline:3px_solid_var(--bp-focus)] [outline-offset:3px]";

export function ButtonStates() {
  const states = [
    { label: "Default", primary: "", secondary: "", disabled: false },
    { label: "Hover", primary: forcedHover, secondary: forcedHoverSecondary, disabled: false },
    { label: "Keyboard focus", primary: forcedFocus, secondary: forcedFocus, disabled: false },
    { label: "Disabled", primary: "", secondary: "", disabled: true },
  ];
  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
        {states.map((s) => (
          <div key={s.label} className="grid content-start justify-items-start gap-3">
            <p className="text-sm text-muted">{s.label}</p>
            <Button type="button" className={s.primary} disabled={s.disabled} tabIndex={-1}>
              Get a valuation
            </Button>
            <Button type="button" variant="secondary" className={s.secondary} disabled={s.disabled} tabIndex={-1}>
              Read more
            </Button>
          </div>
        ))}
      </div>
      <div className="bp-inverse grid gap-3 rounded-bp p-5">
        <p className="text-sm text-muted">On a dark section</p>
        <div className="flex flex-wrap gap-3">
          <Button type="button" tabIndex={-1}>
            Get a free valuation
          </Button>
          <Button type="button" variant="secondary" tabIndex={-1}>
            How it works
          </Button>
        </div>
      </div>
      <p className="text-sm text-muted">
        These are static previews of each state, so they are skipped when tabbing. Tab to the hero buttons above to see
        the real focus ring.
      </p>
    </div>
  );
}

export function CardSamples() {
  const scores = [
    { name: "Owner dependence", value: 45 },
    { name: "Records", value: 80 },
    { name: "Customer concentration", value: 60 },
    { name: "Management depth", value: 55 },
    { name: "Growth trend", value: 75 },
  ];
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card className="flex flex-col">
        <CardHeader>
          <p className="text-sm font-semibold text-accent-text">Pillar guide · 12 minute read</p>
          <h4 className="text-2xl leading-snug font-semibold">How to value a business in Northern Ireland</h4>
        </CardHeader>
        <CardContent className="grid gap-3">
          <p className="text-muted">
            What buyers pay for, how earnings multiples work for NI firms of your size, and the five things that move
            the number most.
          </p>
        </CardContent>
        <CardFooter className="mt-auto justify-between">
          <span className="text-sm text-muted">Updated 4 December 2026</span>
          {/* Sample only: on the site this is a link to the article. */}
          <span className="font-semibold text-link underline underline-offset-4">Read the guide</span>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <p className="text-sm font-semibold text-accent-text">Readiness score (illustration only)</p>
          <p className="font-heading text-4xl font-semibold tabular-nums">
            64 <span className="text-lg font-normal text-muted">out of 100</span>
          </p>
        </CardHeader>
        <CardContent>
          <ul className="grid gap-3">
            {scores.map((s) => (
              <li key={s.name} className="grid gap-1">
                <div className="flex justify-between text-[0.9375rem]">
                  <span>{s.name}</span>
                  <span className="font-semibold tabular-nums">{s.value}</span>
                </div>
                <div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-surface-alt">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${s.value}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter>
          <p className="text-[0.9375rem]">
            <strong>First fix:</strong> write down the ten things only you know how to do, and start handing two of them
            over.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

const sectors = [
  "Building services",
  "Testing and inspection",
  "Specialist distribution",
  "Professional practice",
  "Trades",
  "Hospitality",
  "Light manufacturing",
  "Other",
];

/** The 11 local government districts of Northern Ireland. */
const councils = [
  "Antrim and Newtownabbey",
  "Ards and North Down",
  "Armagh City, Banbridge and Craigavon",
  "Belfast",
  "Causeway Coast and Glens",
  "Derry City and Strabane",
  "Fermanagh and Omagh",
  "Lisburn and Castlereagh",
  "Mid and East Antrim",
  "Mid Ulster",
  "Newry, Mourne and Down",
];

export function FormSample({ d }: { d: Direction }) {
  const id = (name: string) => `${d.id}-${name}`;
  return (
    <Card className="max-w-2xl">
      <CardContent className="grid gap-7">
        <div className="grid gap-2">
          <p className="text-sm font-semibold text-muted">Step 2 of 6</p>
          <div aria-hidden="true" className="h-1.5 overflow-hidden rounded-full bg-surface-alt">
            <div className="h-full w-1/3 rounded-full bg-primary" />
          </div>
          <h4 id={id("form-title")} className="mt-2 text-2xl font-semibold">
            About your business
          </h4>
          <p className="text-muted">Rough figures are fine. Everything you enter stays confidential.</p>
        </div>

        <div role="group" aria-labelledby={id("form-title")} className="grid gap-6">
          <Field>
            <Label htmlFor={id("sector")}>Sector</Label>
            <NativeSelect id={id("sector")} defaultValue="Building services">
              {sectors.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </NativeSelect>
          </Field>

          <Field>
            <Label htmlFor={id("council")}>Where is the business based?</Label>
            <FieldHint id={id("council-hint")}>Choose the council area of your main site.</FieldHint>
            <NativeSelect id={id("council")} aria-describedby={id("council-hint")} defaultValue="">
              <option value="" disabled>
                Choose a council area
              </option>
              {councils.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </NativeSelect>
          </Field>

          <Field>
            <Label htmlFor={id("years")}>How many years has the business been trading?</Label>
            <FieldError id={id("years-error")}>Enter a number of years, for example 12.</FieldError>
            <Input
              id={id("years")}
              inputMode="numeric"
              className="max-w-40"
              defaultValue="twelve"
              aria-invalid="true"
              aria-describedby={id("years-error")}
            />
          </Field>

          <Field>
            <Label htmlFor={id("turnover")}>Turnover last year</Label>
            <FieldHint id={id("turnover-hint")}>Your last full financial year, before tax.</FieldHint>
            <InputWithPrefix
              prefix="£"
              id={id("turnover")}
              inputMode="numeric"
              className="max-w-60"
              placeholder="1,500,000"
              aria-describedby={id("turnover-hint")}
            />
          </Field>

          <fieldset className="grid gap-3">
            <legend className="mb-1 font-semibold">Could a manager run the business for a month without you?</legend>
            {["Yes", "Partly", "Not yet"].map((option, i) => (
              <label key={option} className="flex items-start gap-3">
                <Radio name={id("manager")} value={option} defaultChecked={i === 1} />
                <span>{option}</span>
              </label>
            ))}
          </fieldset>

          <label className="flex items-start gap-3 rounded-bp border border-border bg-bg p-4">
            <Checkbox name={id("consent")} />
            <span>
              Contact me about my results and my options. <span className="text-muted">(Optional)</span>
            </span>
          </label>
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <Button type="button" variant="secondary">
            Back
          </Button>
          <Button type="button">Continue</Button>
        </div>
      </CardContent>
    </Card>
  );
}
