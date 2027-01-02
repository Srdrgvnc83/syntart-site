import { whatsappUrl } from "../config/site";
import { localized, type Demo } from "../demos";
import { langPath, type Dictionary, type Lang } from "../i18n";
import { Screenshot } from "./Screenshot";

export function ProductDetail({ demo, t, lang }: { demo: Demo; t: Dictionary; lang: Lang }) {
  const { title, url, summary, specs = [], gallery = [], features = [] } = localized(demo, lang);
  return (
    <article>
      <a
        href={langPath[lang]}
        className="inline-flex min-h-11 items-center font-mono text-sm text-muted underline-offset-4 hover:text-copper hover:underline"
      >
        ← {t.detail.back}
      </a>
      <h1 className="mt-4 font-mono text-2xl leading-snug font-bold break-words sm:text-3xl">{title}</h1>
      {summary && <p className="mt-4 max-w-3xl leading-relaxed text-muted sm:text-lg">{summary}</p>}
      {specs.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2">
          {specs.map((spec) => (
            <li key={spec} className="border border-line px-2 py-1 font-mono text-xs text-muted">
              {spec}
            </li>
          ))}
        </ul>
      )}

      {gallery.length > 0 && (
        <section aria-label={t.detail.gallery} className="mt-10 grid gap-6 md:grid-cols-2">
          {gallery.map((shot, i) => (
            // Tek sayıda görselde sonuncu iki kolonu kaplar.
            <figure key={i} className="flex flex-col border border-line bg-surface md:last:odd:col-span-2">
              <div className={`flex grow justify-center ${shot.portrait ? "px-5 pt-5" : ""}`}>
                <div className={shot.portrait ? "w-full max-w-[22rem] self-end border-x border-t border-line" : "w-full"}>
                  <Screenshot
                    key={shot.url}
                    src={shot.url}
                    alt={`${title} — ${shot.caption}`}
                    placeholder={t.noImage}
                    portrait={shot.portrait}
                  />
                </div>
              </div>
              <figcaption className="border-t border-line px-5 py-3 font-mono text-[0.8125rem] text-muted">
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </section>
      )}

      {features.length > 0 && (
        <section aria-labelledby="ozellikler" className="mt-16">
          <h2 id="ozellikler" className="block-title">
            {t.detail.features}
          </h2>
          <ul className="mt-5 divide-y divide-line border border-line bg-surface">
            {features.map((feature, i) => (
              <li key={feature} className="flex gap-4 p-5 leading-relaxed">
                <span aria-hidden="true" className="font-mono font-bold text-copper">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <a href={url} target="_blank" rel="noopener noreferrer" className="btn-copper min-h-12 justify-center sm:px-6">
          {t.detail.openDemo} →<span className="sr-only"> ({t.a11y.newTab})</span>
        </a>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-outline justify-center">
          {t.whatsappCta} →<span className="sr-only"> ({t.a11y.newTab})</span>
        </a>
      </div>
    </article>
  );
}
