import type { Dictionary } from "../i18n";
import { whatsappUrl } from "../lib/contact";
import { ArchitectureDiagram } from "./ArchitectureDiagram";

export function Hero({ t }: { t: Dictionary }) {
  return (
    <section className="bg-ink text-paper">
      <div className="wrap grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.12fr_1fr] lg:gap-10 lg:py-24">
        <div>
          <p className="tag text-mist">{t.hero.eyebrow}</p>
          <h1 className="mt-5 text-[2rem] leading-[1.14] font-bold tracking-tight sm:text-5xl sm:leading-[1.1]">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">{t.hero.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#urunler" className="btn-copper">
              {t.hero.primary}
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-outline">
              {t.hero.secondary}
              <span className="sr-only"> ({t.a11y.newTab})</span>
            </a>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1.5 text-sm font-medium text-mist">
            {t.hero.trust.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-copper" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <ArchitectureDiagram title={t.hero.diagramTitle} layers={t.hero.diagramLayers} />
      </div>
    </section>
  );
}
