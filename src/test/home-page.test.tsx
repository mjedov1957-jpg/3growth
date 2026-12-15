import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Specialties } from "@/components/site/HomeSections";
import { Navbar } from "@/components/site/Navbar";
import { ContactSection } from "@/components/site/ContactSection";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/WhatsApp";
import { Logo } from "@/components/site/Logo";
import { content } from "@/lib/content";
import { LangProvider } from "@/lib/i18n";
import { legacyDestination } from "@/lib/legacy-links";
import { pageHead } from "@/lib/page-head";
import { BRAND_NAME, PARTNER_EMAIL, partnerEmailUrl, whatsappUrl } from "@/lib/site-config";
import { routeTree } from "@/routeTree.gen";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Home sections and referrals", () => {
  it("keeps one secondary destination for clinics and schools", () => {
    const router = createRouter({ routeTree });
    expect(Object.keys(router.routesByPath).sort()).toEqual(["/", "/partners"]);
  });
  it("redirects former page links to the same section and leaves partner and POST requests alone", () => {
    for (const section of ["contact", "philosophy", "services", "journey"]) {
      const req = new Request(`https://example.test/${section}/?from=test`);
      expect(legacyDestination(req)).toBe(`/?from=test#${section}`);
    }
    expect(legacyDestination(new Request("https://example.test/partners"))).toBeUndefined();
    expect(
      legacyDestination(new Request("https://example.test/contact", { method: "POST" })),
    ).toBeUndefined();
  });
  it("redirects the former sample report to the unified report", () => {
    expect(legacyDestination(new Request("https://example.test/report-sample"))).toBe("/#report");
    expect(legacyDestination(new Request("https://example.test/report-sample/?from=test"))).toBe(
      "/?from=test#report",
    );
  });
  it("redirects legacy ICO favicon requests to the project favicon", () => {
    expect(legacyDestination(new Request("https://example.test/favicon.ico"))).toBe("/favicon.svg");
  });
  it("includes all six full cards with each icon and list of subspecialties", () => {
    const html = renderToStaticMarkup(
      <LangProvider>
        <Specialties />
      </LangProvider>,
    );
    const doc = new DOMParser().parseFromString(html, "text/html");
    const cards = Array.from(doc.querySelectorAll("#services article"));
    expect(cards).toHaveLength(6);
    content.ar.specs.items.forEach((item, i) => {
      const card = cards[i]!;
      expect(card.querySelector("h3")?.textContent).toBe(item.t);
      expect(card.querySelector("p")?.textContent).toBe(item.d);
      expect(card.querySelector("svg")).not.toBeNull();
      expect(Array.from(card.querySelectorAll("li"), (li) => li.textContent)).toEqual(item.subs);
    });
  });
  it("uses the same Arabic brand and a mail link for organizations in both languages", () => {
    expect(BRAND_NAME).toBe("ثلاثية النمو");
    const logo = renderToStaticMarkup(<Logo />);
    expect(new DOMParser().parseFromString(logo, "text/html").body.textContent).toBe(BRAND_NAME);
    for (const c of Object.values(content)) {
      expect(c.nav.brand).toBe(BRAND_NAME);
      const mail = new URL(partnerEmailUrl(c.partners.subject));
      expect(mail.protocol).toBe("mailto:");
      expect(mail.pathname).toBe(PARTNER_EMAIL);
      expect(mail.searchParams.get("subject")).toBe(c.partners.subject);
      expect(mail.searchParams.has("body")).toBe(false);
      const bodyMail = new URL(partnerEmailUrl(c.partners.subject, "Clinic: Example"));
      expect(bodyMail.searchParams.get("body")).toBe("Clinic: Example");
      const meta = pageHead(c.nav.services, c.specs.lead).meta;
      expect(meta[0]?.title).toBe(`${c.nav.services} | ${BRAND_NAME}`);
    }
  });
  it("links the floating brand icon directly to the family number", () => {
    const { container } = render(
      <LangProvider>
        <FloatingWhatsApp />
      </LangProvider>,
    );
    const link = container.querySelector("a.whatsapp-float");
    expect(link).toHaveAttribute("href", whatsappUrl());
    expect(link?.querySelector("svg path")).toBeTruthy();
  });
  it("loads the business verification mark from the local public assets path", async () => {
    const root = createRootRoute({
      component: () => (
        <LangProvider>
          <Footer isPartners={false} />
        </LangProvider>
      ),
    });
    const router = createRouter({
      routeTree: root,
      history: createMemoryHistory({ initialEntries: ["/"] }),
    });
    await router.load();
    const { container } = render(<RouterProvider router={router} />);

    expect(container.querySelector("img")).toHaveAttribute(
      "src",
      "/assets/saudi-business-center-logo.svg",
    );
  });
  it.each(["ar", "en"] as const)(
    "opens consultation actions directly without a message in %s",
    async (lang) => {
      const root = createRootRoute({
        component: () => (
          <LangProvider>
            <Navbar isPartners={false} />
            <ContactSection />
          </LangProvider>
        ),
      });
      const router = createRouter({
        routeTree: root,
        history: createMemoryHistory({ initialEntries: ["/"] }),
      });
      await router.load();
      const { container } = render(<RouterProvider router={router} />);
      if (lang === "en") {
        fireEvent.click(screen.getByRole("button", { name: "Switch to English" }));
      }
      const c = content[lang];
      const action = await screen.findByRole("link", { name: c.nav.cta });
      expect(action).toHaveAttribute("href", "https://wa.me/966548312204");
      expect(container.querySelector('a[href^="mailto:"]')).toBeNull();
      fireEvent.click(screen.getByRole("button", { name: lang === "ar" ? "القائمة" : "Menu" }));
      const actions = screen.getAllByRole("link", { name: c.nav.cta });
      expect(actions).toHaveLength(2);
      for (const link of actions) {
        expect(link).toHaveAttribute("href", whatsappUrl());
        expect(new URL(link.getAttribute("href")!).search).toBe("");
      }
      expect(container.querySelector("form")).toBeNull();
      expect(container.querySelector("input, select, textarea")).toBeNull();
    },
  );
});
