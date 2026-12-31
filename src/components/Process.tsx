import { whatsappUrl } from "../config/site";
import type { Dictionary } from "../i18n";

export function Process({ t }: { t: Dictionary }) {
  return (
    <section aria-labelledby="surec-baslik" className="mt-16 sm:mt-24">
      <h2 id="surec-baslik" className="block-title">
        {t.process.title}
      </h2>
      <ol className="mt-5 grid divide-y divide-line border border-line md:grid-cols-3 md:divide-x md:divide-y-0">
        {t.process.steps.map((step, i) => (
          <li key={step.title} className="p-5">
            <h3 className="font-mono font-bold">
              <span className="text-copper">0{i + 1} /</span> {step.title}
            </h3>
            <p className="mt-3 leading-relaxed text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-outline mt-8">
        {t.whatsappCta} →<span className="sr-only"> ({t.a11y.newTab})</span>
      </a>
    </section>
  );
}
