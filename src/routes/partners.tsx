import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  FileText,
  HeartHandshake,
  Mail,
  Route as RouteIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { pageHead } from "@/lib/page-head";
import { useLang } from "@/lib/i18n";
import { PARTNER_EMAIL, IS_TEST_EMAIL, partnerEmailUrl } from "@/lib/site-config";

export const Route = createFileRoute("/partners")({
  head: () =>
    pageHead(
      "للعيادات والمدارس",
      "إحالات وتعاون منظّم مع ثلاثية النمو لدعم الطفل في المنزل وتبادل تقارير تقدّمه.",
    ),
  component: Partners,
});
function Partners() {
  const { c, lang } = useLang();
  const p = c.partners;
  const Back = lang === "ar" ? ArrowRight : ArrowLeft;
  return (
    <section className="bg-primary text-background" aria-labelledby="partner-title">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-6 py-14 md:py-24 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div className="min-w-0">
          <p className="text-sm font-medium text-brand-peach">{p.kicker}</p>
          <h1
            id="partner-title"
            className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl"
          >
            {p.title}
          </h1>
          <p className="mt-6 text-lg text-background/85">{p.body}</p>
          <Button
            asChild
            className="mt-9 h-auto whitespace-normal rounded-full bg-brand-peach px-6 py-3.5 text-base text-primary hover:bg-brand-peach/90"
          >
            <a href={partnerEmailUrl(p.subject)}>
              <Mail aria-hidden="true" />
              {p.cta}
            </a>
          </Button>
          <p className="mt-4 text-background">
            <bdi dir="ltr" className="select-all wrap-anywhere">
              {PARTNER_EMAIL}
            </bdi>
          </p>
          {IS_TEST_EMAIL && (
            <p className="mt-2 max-w-sm text-sm text-background/70">{p.testNotice}</p>
          )}
        </div>
        <div className="space-y-9 lg:pt-7">
          {p.points.map((point, i) => {
            const Icon = [RouteIcon, FileText, HeartHandshake][i] ?? RouteIcon;
            return (
              <Reveal
                key={point.t}
                delay={i * 0.1}
                className="flex gap-5 border-t border-background/20 pt-7"
              >
                <Icon
                  className="mt-1 size-5 shrink-0 text-brand-peach"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-display text-xl font-bold">{point.t}</h2>
                  <p className="mt-1 text-background/80">{point.d}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Link
          to="/"
          className="inline-flex w-fit items-center gap-2 text-brand-peach hover:underline"
        >
          <Back className="size-4" aria-hidden="true" />
          {c.nav.home}
        </Link>
      </div>
    </section>
  );
}
