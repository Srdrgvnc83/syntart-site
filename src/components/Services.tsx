import type { OpenRequest } from "../App";
import { serviceIds, type Dictionary } from "../i18n";

export function Services({ t, onRequest }: { t: Dictionary; onRequest: OpenRequest }) {
  return (
    <section id="hizmetler" className="border-t border-line py-16 sm:py-24">
      <div className="wrap">
        <h2 className="section-title">{t.services.title}</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate">{t.services.text}</p>
        <div className="mt-10 grid gap-5">
          {serviceIds.map((id, i) => {
            const item = t.services.items[id];
            return (
              <article
                key={id}
                className="grid gap-x-12 gap-y-6 rounded-lg border border-line bg-white p-6 sm:p-8 lg:grid-cols-2"
              >
                <div className="flex flex-col items-start">
                  <p className="tag text-slate" aria-hidden="true">
                    0{i + 1}
                  </p>
                  <h3 className="mt-3 text-2xl leading-snug font-bold tracking-tight">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate">{item.text}</p>
                  <button
                    type="button"
                    onClick={() => onRequest(id)}
                    aria-label={`${t.services.cta}: ${item.title}`}
                    className="btn-outline mt-6 hidden lg:inline-flex"
                  >
                    {t.services.cta}
                  </button>
                </div>
                <div>
                  <p className="tag text-slate">{t.services.scopeLabel}</p>
                  <ul className="mt-2 divide-y divide-line">
                    {item.scope.map((line) => (
                      <li key={line} className="flex gap-3 py-3 leading-relaxed">
                        <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 bg-copper" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onRequest(id)}
                  aria-label={`${t.services.cta}: ${item.title}`}
                  className="btn-outline lg:hidden"
                >
                  {t.services.cta}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
