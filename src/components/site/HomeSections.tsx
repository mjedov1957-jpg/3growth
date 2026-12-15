import {
  Activity,
  Baby,
  Brain,
  Check,
  ClipboardList,
  Hand,
  Home,
  MessageCircle,
  Puzzle,
  ShieldCheck,
  X,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Reveal, SectionHead } from "./Reveal";
import { useLang } from "@/lib/i18n";
import familyImg from "@/assets/family-home-visit.jpg";

const wrap = "mx-auto max-w-[1240px] px-6";
// Prevent bidirectional reordering of Arabic week and month ranges.
function timeframe(value: string) {
  return value.replace(/\d+–\d+/g, "\u2066$&\u2069");
}

const specIcons = [Hand, Activity, MessageCircle, Puzzle, Baby, Brain];

export function Specialties() {
  const { c } = useLang();
  return (
    <>
      {/* Specialties */}
      <section
        id="services"
        aria-label={c.nav.services}
        className="border-t border-hairline py-14 md:py-20"
      >
        <div className={wrap}>
          <SectionHead kicker={c.specs.kicker} title={c.specs.title} lead={c.specs.lead} />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {c.specs.items.map((s, i) => {
              const I = specIcons[i] ?? Hand;
              return (
                <Reveal key={s.t} delay={(i % 3) * 0.08} className="h-full">
                  <article className="h-full rounded-3xl border border-hairline bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-soft">
                    <I aria-hidden="true" className="size-7 text-primary" strokeWidth={1.4} />
                    <h3 className="mt-8 font-display text-xl font-bold text-primary">{s.t}</h3>
                    <p className="mt-3 text-muted-foreground">{s.d}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {s.subs.map((x) => (
                        <li
                          key={x}
                          className="rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground"
                        >
                          {x}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export function Philosophy() {
  const { c } = useLang();
  return (
    <>
      {/* Why home visits */}
      <section id="why-home" className="bg-secondary py-14 md:py-20">
        <div className={wrap}>
          <SectionHead kicker={c.paths.kicker} title={c.paths.title} />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {c.paths.why.map((w, i) => (
              <Reveal
                key={w.t}
                delay={i * 0.08}
                className="rounded-3xl border border-hairline bg-card p-7 md:p-10"
              >
                <Home className="size-5 text-brand-amber" strokeWidth={1.6} />
                <h3 className="mt-6 font-display text-xl font-bold text-primary">{w.t}</h3>
                <p className="mt-3 text-muted-foreground">{w.d}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 font-display text-lg text-primary">{c.paths.closing}</p>
        </div>
      </section>

      {/* Three dimensions */}
      <section id="philosophy" aria-label={c.nav.philosophy} className="py-14 md:py-20">
        <div className={wrap}>
          <SectionHead kicker={c.dims.kicker} title={c.dims.title} lead={c.dims.lead} />
          <div className="mt-10 grid gap-12 md:grid-cols-3">
            {c.dims.items.map((d, i) => (
              <Reveal key={d.n} delay={i * 0.1} className="border-t border-hairline pt-8">
                <span
                  className={`font-display text-sm ${["text-brand-blue", "text-brand-mint", "text-brand-amber"][i]}`}
                >
                  {d.n}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-primary">{d.t}</h3>
                <p className="mt-3 text-muted-foreground">{d.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Harmony */}
      <section className="bg-secondary py-14 md:py-20">
        <div className={wrap}>
          <SectionHead kicker={c.harmony.kicker} title={c.harmony.title} />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal className="rounded-3xl border border-hairline p-7 md:p-10">
              <h3 className="font-display text-xl font-bold text-muted-foreground">
                {c.harmony.leftTitle}
              </h3>
              <ul className="mt-8 space-y-5">
                {c.harmony.left.map((x) => (
                  <li key={x} className="flex gap-3 text-muted-foreground">
                    <X className="mt-1.5 size-4 shrink-0 opacity-50" />
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal
              delay={0.1}
              className="rounded-3xl border border-hairline bg-background p-7 shadow-soft md:p-10"
            >
              <h3 className="flex items-center gap-3 font-display text-xl font-bold text-primary">
                <span className="size-2 rounded-full bg-brand-mint" />
                {c.harmony.rightTitle}
              </h3>
              <ul className="mt-8 space-y-5">
                {c.harmony.right.map((x) => (
                  <li key={x} className="flex gap-3 text-primary">
                    <Check className="mt-1.5 size-4 shrink-0 text-brand-mint" />
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

export function FamilyJourney() {
  const { c } = useLang();
  const [step, setStep] = useState(0);
  return (
    <>
      {/* Journey */}
      <section id="journey" aria-label={c.nav.journey} className="py-14 md:py-20">
        <div className={wrap}>
          <SectionHead
            kicker={c.journey.kicker}
            title={c.journey.title}
            lead={c.journey.estimate}
          />
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
            <ol className="relative wa-safe-inset">
              {c.journey.steps.map((s, i) => (
                <li key={s.t}>
                  <Button
                    variant="ghost"
                    type="button"
                    aria-pressed={step === i}
                    onClick={() => setStep(i)}
                    className={`flex h-auto w-full items-center gap-3 whitespace-normal border-b border-hairline px-2 py-4 md:px-4 text-start transition-colors ${step === i ? "text-primary" : "text-muted-foreground hover:text-primary"}`}
                  >
                    <span
                      className={`grid size-9 shrink-0 place-items-center rounded-full font-display text-sm transition-colors ${step === i ? "bg-primary text-primary-foreground" : "bg-secondary"}`}
                    >
                      {i + 1}
                    </span>
                    <span className="min-w-0 flex-1 font-display text-base font-semibold">
                      {s.t}
                    </span>
                    <span className="ms-auto max-w-[31%] text-end text-xs leading-relaxed opacity-80">
                      {timeframe(s.w)}
                    </span>
                  </Button>
                  {step === i && (
                    <p className="rounded-b-2xl bg-secondary px-5 py-4 text-muted-foreground lg:hidden">
                      {s.d}
                    </p>
                  )}
                </li>
              ))}
            </ol>
            <Reveal key={step} className="hidden rounded-3xl bg-secondary p-10 lg:block lg:p-14">
              <p className="text-sm text-brand-amber">
                {timeframe(c.journey.steps[step]?.w ?? "")}
              </p>
              <p className="mt-4 font-display text-6xl font-bold text-primary/10">0{step + 1}</p>
              <h3 aria-live="polite" className="mt-2 font-display text-3xl font-bold text-primary">
                {c.journey.steps[step]?.t}
              </h3>
              <p className="mt-5 text-lg text-muted-foreground">{c.journey.steps[step]?.d}</p>
              <div className="mt-10 h-1 overflow-hidden rounded-full bg-background">
                <div
                  className="h-full rounded-full bg-brand-mint transition-all duration-700"
                  style={{ width: `${((step + 1) / c.journey.steps.length) * 100}%` }}
                />
              </div>
            </Reveal>
          </div>
          <p className="mt-12 flex items-start gap-3 text-muted-foreground">
            <ShieldCheck className="mt-1 size-5 shrink-0 text-brand-mint" strokeWidth={1.6} />
            {c.journey.privacy}
          </p>
        </div>
      </section>
    </>
  );
}

export function UnifiedReport() {
  const { c } = useLang();
  return (
    <>
      {/* Unified report */}
      <section id="report" aria-label={c.report.kicker} className="bg-secondary py-14 md:py-20">
        <div className={`${wrap} grid items-center gap-9 lg:grid-cols-2 lg:gap-16`}>
          <Reveal>
            <img
              src={familyImg}
              alt={c.report.imgAlt}
              width={1536}
              height={960}
              loading="lazy"
              className="aspect-[16/11] w-full rounded-3xl object-cover"
            />
          </Reveal>
          <div>
            <SectionHead kicker={c.report.kicker} title={c.report.title} lead={c.report.lead} />
            <ul className="mt-8 space-y-3">
              {c.report.points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-primary">
                  <ClipboardList className="size-4 text-brand-blue" strokeWidth={1.6} />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export function Future() {
  const { c } = useLang();
  return (
    <>
      {/* Future */}
      <section className="py-14 md:py-20">
        <div className={wrap}>
          <Reveal className="mx-auto max-w-3xl rounded-3xl border border-hairline bg-secondary px-6 py-10 md:px-10 md:py-14 text-center">
            <span className="rounded-full bg-brand-sun/40 px-3 py-1 text-xs font-medium text-primary">
              {c.future.soon}
            </span>
            <h2 className="mt-6 font-display text-2xl font-bold text-primary md:text-3xl">
              {c.future.title}
            </h2>
            <p className="mt-4 text-muted-foreground">{c.future.body}</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
