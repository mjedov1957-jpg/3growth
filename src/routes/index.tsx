import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, FileText, Lock, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import {
  Specialties,
  Philosophy,
  UnifiedReport,
  FamilyJourney,
  Future,
} from "@/components/site/HomeSections";
import { ContactSection } from "@/components/site/ContactSection";
import { FloatingWhatsApp } from "@/components/site/WhatsApp";
import { useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/page-head";
import { whatsappUrl } from "@/lib/site-config";
import heroImg from "@/assets/hero-hands-blocks.jpg";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "تأهيل منزلي للأطفال والمراهقين",
      "تأهيل منزلي متخصص للأطفال والمراهقين، واستشارة مجانية عن بُعد لمدة 30 دقيقة. العلاج الوظيفي والطبيعي والنطق والسلوك والتدخل المبكر والقسم النفسي.",
    ),
  component: Index,
});
const wrap = "mx-auto max-w-[1240px] px-6";

function Index() {
  const { c, lang } = useLang();
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  return (
    <>
      {/* Hero */}
      <section
        className={`${wrap} grid items-center gap-10 py-10 md:py-12 lg:grid-cols-[1.05fr_1fr]`}
      >
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-secondary px-4 py-1.5 text-sm text-muted-foreground">
            <span className="size-1.5 rounded-full bg-brand-mint" />
            {c.hero.eyebrow}
          </span>
          <h1 className="mt-6 font-display text-[2rem] font-bold leading-[1.3] sm:text-4xl text-primary md:text-[2.8rem]">
            {c.hero.title}
          </h1>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground">{c.hero.sub}</p>
          <div className="wa-safe-inset mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button
              asChild
              className="h-auto max-w-full whitespace-normal text-center rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground shadow-soft transition-colors hover:bg-primary/90"
            >
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                {c.hero.primary}
              </a>
            </Button>
            <Link
              to="/"
              hash="services"
              activeOptions={{ includeHash: true, exact: true }}
              className="group inline-flex items-center gap-2 text-primary"
            >
              {c.hero.secondary}
              <Arrow className="size-4 transition-transform ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </Link>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
            {c.hero.trust.map((t, i) => {
              const I = [Lock, FileText, Sprout][i] ?? Lock;
              return (
                <li key={t} className="flex items-center gap-2">
                  <I className="size-4 text-brand-amber" strokeWidth={1.6} />
                  {t}
                </li>
              );
            })}
          </ul>
        </Reveal>
        <Reveal delay={0.15}>
          <img
            src={heroImg}
            alt={c.hero.imgAlt}
            width={1024}
            height={1280}
            fetchPriority="high"
            className="aspect-[5/4] max-h-[480px] w-full rounded-3xl object-cover object-bottom"
          />
        </Reveal>
      </section>
      <Specialties />
      <Philosophy />
      <FamilyJourney />
      <UnifiedReport />
      <Future />
      <ContactSection />
      <FloatingWhatsApp />
    </>
  );
}
