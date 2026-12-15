export const BRAND_NAME = "ثلاثية النمو";

// Public contact details for families.
export const WHATSAPP_NUMBER = "966548312204";
export const CONTACT_NUMBER = "+966548312204";
export const REGISTRATION_NUMBER = "7043232970";
// Test inbox for organizations only. Replace this address before launch.
export const PARTNER_EMAIL: string = "partners@example.com";
export const partnerEmailUrl = (subject: string, body?: string) =>
  `mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
export const IS_TEST_EMAIL = PARTNER_EMAIL.endsWith("@example.com");
export const WEBSITE = "www.trigrowth.sa";
export const CONSULTATION_MINUTES = 30;
export const CONSULTATION_REMOTE = true;
export const SHOW_SERVICE_PRICES = false;
export const whatsappUrl = (message = "") =>
  `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
