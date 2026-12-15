## Site architecture

- Keep the six specialty cards, philosophy, family journey, unified report section and contact section on the home page. Use section anchors for navigation.
- Point report navigation and the legacy /report-sample redirect to #report; the unified report has no sample disclosure.
- Keep /partners as the sole secondary page. Clinics and schools use the email configured in src/lib/site-config.ts.
- Consultation calls to action use plain anchors to whatsappUrl() without a prefilled message or intermediary form; keep contact methods in a single column.
- Keep the floating WhatsApp link on the physical right of the home page, independent of language. Use normal document scrolling.
- The Arabic brand name is always ثلاثية النمو in both languages. Maintain the bilingual content dictionary and shared page metadata.
- Keep the owner-approved business verification badge in the shared footer; use the original third-party logo asset without replacing the site's favicon or inventing a verification URL.

## Source preservation

- Preserve the approved Saudi Business Center verification mark and its original artwork.
- Keep Cloudflare deployment settings and generated files consistent with the production build.
