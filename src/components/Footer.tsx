import { site } from "../config/site";
import { langPath, type Dictionary, type Lang } from "../i18n";

export function Footer({ t, lang }: { t: Dictionary; lang: Lang }) {
  // Yasal sayfalarda İngilizce metin aynı sayfanın alt bölümünde.
  const anchor = lang === "en" ? "#en" : "";
  const links = [
    { label: new URL(site.url).host, href: langPath[lang] },
    { label: t.contact, href: `mailto:${site.email}` },
    { label: "WhatsApp", href: `https://wa.me/${site.phone}`, newTab: true },
    { label: "KVKK", href: `/kvkk${anchor}` },
    { label: t.privacy, href: `/gizlilik${anchor}` },
  ];
  return (
    <footer className="border-t border-line font-mono text-[0.8125rem] text-muted">
      <div className="wrap flex flex-col py-3 lg:flex-row lg:items-center lg:justify-between">
        <p className="flex min-h-11 items-center">
          {site.name} — {site.locationLabel[lang]}
        </p>
        <ul className="flex flex-wrap items-center gap-x-5">
          {links.map(({ label, href, newTab }) => (
            <li key={href}>
              <a
                href={href}
                {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
                className="inline-flex min-h-11 items-center underline-offset-4 hover:text-copper hover:underline"
              >
                {label}
                {newTab && <span className="sr-only"> ({t.a11y.newTab})</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
