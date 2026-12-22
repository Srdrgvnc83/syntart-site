import type { OpenRequest } from "../App";
import { site } from "../config/site";
import type { Dictionary } from "../i18n";
import { email, mailUrl, whatsappDisplay, whatsappUrl } from "../lib/contact";

const mail = mailUrl();
const wa = whatsappUrl();

export function Contact({ t, onRequest }: { t: Dictionary; onRequest: OpenRequest }) {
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
            { label: c.email, value: email, href: mail },
            { label: c.whatsapp, value: whatsappDisplay, href: wa },
            { label: c.location, value: c.locationValue, href: null },
          ].map(({ label, value, href }) => (
            <div key={label} className="grid min-h-16 content-center gap-x-6 py-3 sm:grid-cols-[9rem_1fr] sm:items-center">
              <dt className="tag text-mist">{label}</dt>
              <dd className="font-semibold break-words">
                {href ? (
                  <a href={href} className={`${link} inline-flex min-h-11 items-center`}>
                    {value}
                  </a>
                ) : (
                  (value ?? <span className="font-normal text-mist">{c.pending}</span>)
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Footer({ t }: { t: Dictionary }) {
  const link = "inline-flex min-h-11 items-center hover:text-paper hover:underline underline-offset-4";
  return (
    <footer className="border-t border-ink-line bg-ink text-[0.9375rem] text-mist">
      <div className="wrap flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-semibold text-paper">
            © 2026 {site.name} — {site.owner}
          </p>
          <p className="mt-1">{t.footer.location}</p>
        </div>
        <div className="flex flex-wrap gap-x-6">
          {mail && (
            <a href={mail} className={link}>
              {t.contact.email}
            </a>
          )}
          {wa && (
            <a href={wa} className={link}>
              {t.contact.whatsapp}
            </a>
          )}
          <nav aria-label={t.footer.legalNav} className="flex flex-wrap gap-x-6">
            <a href="/kvkk" hrefLang="tr" className={link}>
              {t.footer.kvkk}
            </a>
            <a href="/gizlilik" hrefLang="tr" className={link}>
              {t.footer.privacy}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
