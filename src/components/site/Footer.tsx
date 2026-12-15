import { Link } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { useLang } from "@/lib/i18n";
import {
  BRAND_NAME,
  PARTNER_EMAIL,
  REGISTRATION_NUMBER,
  partnerEmailUrl,
  whatsappUrl,
} from "@/lib/site-config";
import { Logo } from "./Logo";
import { WhatsAppMark } from "./WhatsApp";
import businessCenterLogo from "@/assets/saudi-business-center-logo.svg.asset.json";

export function Footer({ isPartners }: { isPartners: boolean }) {
  const { c, lang } = useLang();
  const ar = lang === "ar";
  return (
    <footer className="bg-primary text-background">
      <div
        className={`${isPartners ? "" : "wa-safe"} mx-auto grid max-w-[1240px] gap-9 px-6 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]`}
      >
        <div className="sm:col-span-2 lg:col-span-1">
          <Link to="/" className="inline-block">
            <Logo light />
          </Link>
          <p className="mt-5 max-w-sm text-background/80">{c.footer.tagline}</p>
          <p className="mt-3 text-sm text-background/70">
            {c.footer.license} <bdi>{REGISTRATION_NUMBER || c.footer.pending}</bdi>
          </p>
        </div>
        <div className="flex min-w-0 flex-col items-start gap-3 text-background/85">
          <p className="mb-1 text-sm text-brand-peach">{c.footer.contact}</p>
          {isPartners ? (
            <a
              href={partnerEmailUrl(c.partners.subject)}
              className="inline-flex max-w-full items-center gap-2 hover:underline"
            >
              <Mail className="size-4 shrink-0" aria-hidden="true" />
              <bdi dir="ltr" className="wrap-anywhere">
                {PARTNER_EMAIL}
              </bdi>
            </a>
          ) : (
            <>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:underline"
              >
                <WhatsAppMark className="size-4" />
                {ar ? "واتساب" : "WhatsApp"}
              </a>
            </>
          )}
        </div>
        <nav className="flex flex-col items-start gap-3 text-background/85 [&_a:hover]:underline">
          <p className="mb-1 text-sm text-brand-peach">{ar ? "روابط سريعة" : "Quick links"}</p>
          <Link to="/" hash="services" activeOptions={{ includeHash: true, exact: true }}>
            {c.nav.services}
          </Link>
          <Link to="/" hash="philosophy" activeOptions={{ includeHash: true, exact: true }}>
            {c.nav.philosophy}
          </Link>
          <Link to="/" hash="journey" activeOptions={{ includeHash: true, exact: true }}>
            {c.nav.journey}
          </Link>
          <Link to="/" hash="report" activeOptions={{ includeHash: true, exact: true }}>
            {c.report.kicker}
          </Link>
          {isPartners ? (
            <Link to="/">{c.nav.home}</Link>
          ) : (
            <>
              <Link to="/" hash="contact" activeOptions={{ includeHash: true, exact: true }}>
                {ar ? "الحجز والتواصل" : "Booking & contact"}
              </Link>
              <Link to="/partners">{c.nav.partners}</Link>
            </>
          )}
        </nav>
      </div>
      <div className="border-t border-background/15">
        <div className="mx-auto flex max-w-[1240px] flex-col items-start gap-5 px-6 py-7 pr-22 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-background/75">
          © {new Date().getFullYear()}{" "}
          <bdi dir="rtl" lang="ar">
            {BRAND_NAME}
          </bdi>{" "}
          · {c.footer.rights}
        </p>
        <div className="flex shrink-0 flex-col items-center gap-2 rounded-xl bg-background px-4 py-3 text-primary">
          <img
            src={businessCenterLogo.url}
            alt={ar ? "المركز السعودي للأعمال" : "Saudi Business Center"}
            width={201}
            height={50}
            loading="lazy"
            className="h-auto w-[161px]"
          />
          <span className="text-center text-xs font-medium">
            {ar ? "موثّق لدى المركز السعودي للأعمال" : "Verified by the Saudi Business Center"}
          </span>
        </div>
        </div>
      </div>
    </footer>
  );
}
