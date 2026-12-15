import { Link } from "@tanstack/react-router";
import { Mail, Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { partnerEmailUrl, whatsappUrl } from "@/lib/site-config";
import { Logo } from "./Logo";

export function Navbar({ isPartners }: { isPartners: boolean }) {
  const { c, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  const ar = lang === "ar";
  const sections = [
    ["services", c.nav.services],
    ["philosophy", c.nav.philosophy],
    ["journey", c.nav.journey],
  ] as const;
  const navigation = (
    <>
      {isPartners && (
        <Link to="/" onClick={close}>
          {c.nav.home}
        </Link>
      )}
      {sections.map(([hash, label]) => (
        <Link
          key={hash}
          to="/"
          hash={hash}
          activeOptions={{ includeHash: true, exact: true }}
          onClick={close}
        >
          {label}
        </Link>
      ))}
      {!isPartners && (
        <Link to="/partners" onClick={close}>
          {c.nav.partners}
        </Link>
      )}
    </>
  );
  const action = isPartners ? (
    <a href={partnerEmailUrl(c.partners.subject)} onClick={close}>
      <Mail aria-hidden="true" />
      {c.partners.cta}
    </a>
  ) : (
    <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" onClick={close}>
      {c.nav.cta}
    </a>
  );
  const label = ar ? "التنقل الرئيسي" : "Main navigation";
  return (
    <header
      className="sticky top-0 z-40 border-b border-hairline bg-background"
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          close();
          toggle.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex h-17 max-w-[1240px] items-center justify-between gap-2 px-4 sm:px-6 md:h-20">
        <Link to="/" aria-label={c.nav.brand} onClick={close} className="shrink-0">
          <Logo />
        </Link>
        <nav
          aria-label={label}
          className="hidden items-center gap-5 text-[15px] text-muted-foreground lg:flex xl:gap-8 [&_a:hover]:text-primary"
        >
          {navigation}
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <Button
            type="button"
            variant="ghost"
            className="min-h-11 px-3"
            onClick={() => setLang(ar ? "en" : "ar")}
            aria-label={ar ? "Switch to English" : "التبديل إلى العربية"}
          >
            {ar ? "EN" : "عربي"}
          </Button>
          <Button asChild className="hidden h-auto py-2.5 md:inline-flex">
            {action}
          </Button>
          <Button
            ref={toggle}
            type="button"
            variant="ghost"
            size="icon"
            className="size-11 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={ar ? "القائمة" : "Menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <>
          <div
            className="fixed inset-x-0 bottom-0 top-[69px] bg-primary/15 md:top-[81px] lg:hidden"
            aria-hidden="true"
            onClick={close}
          />
          <nav
            id="mobile-menu"
            aria-label={label}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-y border-hairline bg-background px-6 py-5 shadow-soft lg:hidden"
          >
            <div className="flex flex-col text-primary [&>a]:py-3">
              {navigation}
              {!isPartners && (
                <Link
                  to="/"
                  hash="report"
                  activeOptions={{ includeHash: true, exact: true }}
                  onClick={close}
                >
                  {c.report.kicker}
                </Link>
              )}
              <Button asChild className="mt-3 h-auto whitespace-normal py-3">
                {action}
              </Button>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
