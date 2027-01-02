import { site } from "./config/site";
import { localized, type Demo } from "./demos";
import { dictionaries, langPath, productPath, type Lang } from "./i18n";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const abs = (path: string) => site.url + path;

/** Başlık, açıklama, dil eşleri ve WhatsApp önizleme kartının okuduğu og: etiketleri. */
function pageTags(
  lang: Lang,
  page: { title: string; description: string; ogTitle: string; ogDescription: string; paths: Record<Lang, string> },
): string[] {
  const { meta } = dictionaries[lang];
  const url = abs(page.paths[lang]);
  const og: Record<string, string> = {
    "og:type": "website",
    "og:site_name": site.name,
    "og:locale": meta.locale,
    "og:locale:alternate": dictionaries[lang === "tr" ? "en" : "tr"].meta.locale,
    "og:url": url,
    "og:title": page.ogTitle,
    "og:description": page.ogDescription,
    "og:image": abs(meta.ogImage),
    "og:image:type": "image/png",
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:image:alt": meta.ogImageAlt,
  };
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="tr" href="${abs(page.paths.tr)}" />`,
    `<link rel="alternate" hreflang="en" href="${abs(page.paths.en)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${abs(page.paths.tr)}" />`,
    ...Object.entries(og).map(([k, v]) => `<meta property="${k}" content="${esc(v)}" />`),
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
}

export function renderProductHead(lang: Lang, demo: Demo & { slug: string }): string {
  const title = `${demo.title} | ${site.name}`;
  const description = localized(demo, lang).summary ?? dictionaries[lang].meta.description;
  const paths = { tr: productPath("tr", demo.slug), en: productPath("en", demo.slug) };
  return pageTags(lang, { title, description, ogTitle: title, ogDescription: description, paths }).join("\n    ");
}

/** Ana sayfanın <head> etiketleri. */
export function renderHead(lang: Lang): string {
  const { meta, scope } = dictionaries[lang];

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
    makesOffer: scope.items.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.text },
    })),
    email: site.email,
    telephone: `+${site.phone}`,
    sameAs: ["https://www.instagram.com/syntartstudio"],
  };

  return [
    ...pageTags(lang, { ...meta, paths: langPath }),
    `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
}
