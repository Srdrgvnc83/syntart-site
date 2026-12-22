import { site } from "../config/site";

export const telUrl = `tel:+${site.whatsappNumber}`;

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const mailUrl = (subject?: string, body?: string) => {
  const params = [
    subject && `subject=${encodeURIComponent(subject)}`,
    // E-posta uygulamaları satır sonu olarak CRLF bekler.
    body && `body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`,
  ].filter(Boolean);
  return `mailto:${site.email}${params.length ? `?${params.join("&")}` : ""}`;
};
