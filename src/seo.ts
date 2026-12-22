import { site } from "./config/site";
import { dictionaries, langPath, type Lang } from "./i18n";
import { email, whatsapp } from "./lib/contact";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Her dil sayfasının <head> etiketleri. WhatsApp önizleme kartı buradaki og: etiketlerinden okunur. */
export function renderHead(lang: Lang): string {
  const { meta, services } = dictionaries[lang];
  const abs = (path: string) => site.url + path;
  const other: Lang = lang === "tr" ? "en" : "tr";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description: meta.description,
    url: abs("/"),
    logo: abs("/assets/logo.png"),
    image: abs(meta.ogImage),
    founder: { "@type": "Person", name: site.owner },
    address: { "@type": "PostalAddress", addressLocality: "İzmir", addressCountry: "TR" },
    areaServed: [{ "@type": "Country", name: "Türkiye" }, "Worldwide"],
    makesOffer: Object.values(services.items).map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.text },
    })),
    ...(email && { email }),
    ...(whatsapp && { telephone: `+${whatsapp}` }),
    sameAs: ["https://www.instagram.com/syntartstudio"],
  };

  const og: Record<string, string> = {
    "og:type": "website",
    "og:site_name": site.name,
    "og:locale": meta.locale,
    "og:locale:alternate": dictionaries[other].meta.locale,
    "og:url": abs(langPath[lang]),
    "og:title": meta.ogTitle,
    "og:description": meta.ogDescription,
    "og:image": abs(meta.ogImage),
    "og:image:type": "image/png",
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:image:alt": meta.ogImageAlt,
  };

  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<link rel="canonical" href="${abs(langPath[lang])}" />`,
    `<link rel="alternate" hreflang="tr" href="${abs(langPath.tr)}" />`,
    `<link rel="alternate" hreflang="en" href="${abs(langPath.en)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${abs(langPath.tr)}" />`,
    ...Object.entries(og).map(([k, v]) => `<meta property="${k}" content="${esc(v)}" />`),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
}
