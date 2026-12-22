import { site } from "../config/site";

/** Geçerli e-posta girilmemişse (yer tutucu duruyorsa) null. */
export const email: string | null = /^[^\s@[\]]+@[^\s@[\]]+\.[^\s@[\]]+$/.test(site.email) ? site.email : null;

/** Geçerli numara girilmemişse null. */
export const whatsapp: string | null = /^[1-9]\d{9,14}$/.test(site.whatsappNumber) ? site.whatsappNumber : null;

/** 905321234567 -> +90 532 123 45 67 */
export const whatsappDisplay: string | null =
  whatsapp && whatsapp.replace(/^90(\d{3})(\d{3})(\d{2})(\d{2})$/, "+90 $1 $2 $3 $4").replace(/^(?=\d)/, "+");

export const whatsappUrl = (text?: string) =>
  whatsapp && `https://wa.me/${whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const mailUrl = (subject?: string, body?: string) => {
  if (!email) return null;
  const params = [
    subject && `subject=${encodeURIComponent(subject)}`,
    body && `body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`,
  ].filter(Boolean);
  return `mailto:${email}${params.length ? `?${params.join("&")}` : ""}`;
};
