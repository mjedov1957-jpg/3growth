import { createFileRoute, Link } from "@tanstack/react-router";
import type { FormEvent } from "react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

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
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const field = (name: string) => String(formData.get(name) ?? "").trim();
    const body = [
      `${p.form.organization}: ${field("organization")}`,
      `${p.form.contactName}: ${field("contactName")}`,
      `${p.form.email}: ${field("email")}`,
      "",
      field("message"),
    ].join("\n");
    window.location.href = partnerEmailUrl(p.subject, body);
  };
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
          <form
            aria-label={p.form.title}
            action={`mailto:${PARTNER_EMAIL}`}
            method="post"
            encType="text/plain"
            onSubmit={handleSubmit}
            className="mt-9 space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="partner-organization">{p.form.organization}</Label>
              <Input id="partner-organization" name="organization" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="partner-contact-name">{p.form.contactName}</Label>
              <Input id="partner-contact-name" name="contactName" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="partner-email">{p.form.email}</Label>
              <Input id="partner-email" name="email" type="email" required dir="ltr" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="partner-message">{p.form.message}</Label>
              <Textarea id="partner-message" name="message" rows={4} required />
            </div>
            <p className="text-sm text-background/75">{p.form.privacyNote}</p>
            <Button
              type="submit"
              className="h-auto whitespace-normal rounded-full bg-brand-peach px-6 py-3.5 text-base text-primary hover:bg-brand-peach/90"
            >
              <Mail aria-hidden="true" />
              {p.form.submit}
            </Button>
          </form>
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
