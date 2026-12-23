// Built-in contact details. Admins can override them in Admin → Settings (CMS);
// components should read them via useContact() from "@/lib/cms/context".

export const CONTACT_EMAIL = "contact@nexnish.com";

/** WhatsApp / phone number in international format without "+" (used by wa.me). */
export const WHATSAPP_NUMBER = "8801818763824";
export const PHONE_DISPLAY = "+880 1818-763824";
export const PHONE_TEL = `+${WHATSAPP_NUMBER}`;

/**
 * Registered business name and address, exactly as on the trade licence
 * (Noapara Union Parishad, licence 0968). Meta, Google and D&B compare these with the
 * licence, so change them only when the licence changes.
 */
export const LEGAL_NAME = "NEXNISH";
export const BUSINESS_ADDRESS =
  "Shope No-05, Kismot Nowapara, Jashore, Sadar, Jashore 7401, Bangladesh";
