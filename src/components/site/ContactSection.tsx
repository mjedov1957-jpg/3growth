import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppMark } from "./WhatsApp";
import { useLang } from "@/lib/i18n";
import { CONTACT_EMAIL, whatsappUrl } from "@/lib/site-config";

export function ContactSection() {
  const { lang } = useLang();
  const ar = lang === "ar";
  const Arrow = ar ? ArrowLeft : ArrowRight;
  return (
    <section id="contact" className="border-t border-hairline" aria-labelledby="contact-title">
      <div className="wa-safe mx-auto max-w-[1240px] px-6 py-14 md:py-20">
        <div>
          <h2
            id="contact-title"
            className="font-display text-3xl font-bold text-primary md:text-4xl"
          >
            {ar ? "الحجز والتواصل" : "Booking & contact"}
          </h2>
          <div className="mt-8 flex flex-wrap gap-3 max-[420px]:flex-col max-[420px]:items-stretch">
            <Button asChild className="h-auto whitespace-normal py-3">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                <WhatsAppMark />
                {ar ? "تواصل عبر واتساب" : "WhatsApp"}
              </a>
            </Button>
            <Button asChild variant="outline" className="h-auto whitespace-normal py-3">
              <a href={`mailto:${CONTACT_EMAIL}`}>
                <Mail aria-hidden="true" />
                <span dir="ltr" className="wrap-anywhere">{CONTACT_EMAIL}</span>
              </a>
            </Button>
          </div>
          <Link
            to="/partners"
            className="mt-8 inline-flex items-center gap-2 text-primary hover:underline"
          >
            <Mail className="size-4 shrink-0" aria-hidden="true" />
            {ar ? "التواصل للعيادات والمدارس" : "Contact for clinics & schools"}
            <Arrow className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
