import type { OpenRequest } from "../App";
import { site } from "../config/site";
import type { Dictionary, Lang } from "../i18n";
import { mailUrl, telUrl, whatsappUrl } from "../lib/contact";

export function Contact({ t, lang, onRequest }: { t: Dictionary; lang: Lang; onRequest: OpenRequest }) {
  const c = t.contact;
  const link = "underline decoration-copper decoration-2 underline-offset-4 hover:decoration-paper";
  return (
    <section id="iletisim" className="bg-ink text-paper">
      <div className="wrap grid gap-12 py-16 sm:py-24 lg:grid-cols-2">
        <div>
          <h2 className="section-title">{c.title}</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-mist">{c.text}</p>
          <button type="button" onClick={() => onRequest()} className="btn-copper mt-8 w-full sm:w-auto">
            {c.cta}
          </button>
        </div>
        <dl className="divide-y divide-ink-line self-center border-y border-ink-line">
          {[
            { label: c.whatsapp, value: site.phoneDisplay, href: whatsappUrl() },
            { label: c.phone, value: site.phoneDisplay, href: telUrl },
            { label: c.email, value: site.email, href: mailUrl() },
            { label: c.location, value: site.locationLabel[lang], href: null },
          ].map(({ label, value, href }) => (
            <div key={label} className="grid min-h-16 content-center gap-x-6 py-3 sm:grid-cols-[9rem_1fr] sm:items-center">
              <dt className="tag text-mist">{label}</dt>
              <dd className="font-semibold break-words">
                {href ? (
                  <a href={href} className={`${link} inline-flex min-h-11 items-center`}>
                    {value}
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Footer({ t, lang }: { t: Dictionary; lang: Lang }) {
  const link = "inline-flex min-h-11 items-center hover:text-paper hover:underline underline-offset-4";
  // İngilizce metin aynı sayfanın alt bölümünde.
  const anchor = lang === "en" ? "#en" : "";
  return (
    <footer className="border-t border-ink-line bg-ink text-[0.9375rem] text-mist">
      <div className="wrap flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-semibold text-paper">
            © 2026 {site.name} — {site.owner}
          </p>
          <p className="mt-1">{site.locationLabel[lang]}</p>
        </div>
        <div className="flex flex-wrap gap-x-6">
          <a href={mailUrl()} className={link}>
            {t.contact.email}
          </a>
          <a href={whatsappUrl()} className={link}>
            {t.contact.whatsapp}
          </a>
          <nav aria-label={t.footer.legalNav} className="flex flex-wrap gap-x-6">
            <a href={`/kvkk${anchor}`} className={link}>
              {t.footer.kvkk}
            </a>
            <a href={`/gizlilik${anchor}`} className={link}>
              {t.footer.privacy}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
