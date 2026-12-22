import type { OpenRequest } from "../App";
import type { Dictionary } from "../i18n";
import { ArchitectureDiagram } from "./ArchitectureDiagram";

export function Hero({ t, onRequest }: { t: Dictionary; onRequest: OpenRequest }) {
  return (
    <section className="bg-ink text-paper">
      <div className="wrap grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.12fr_1fr] lg:gap-10 lg:py-24">
        <div>
          <p className="tag text-mist">{t.hero.eyebrow}</p>
          <h1 className="mt-5 text-[2rem] leading-[1.14] font-bold tracking-tight sm:text-5xl sm:leading-[1.1]">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">{t.hero.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <button type="button" onClick={() => onRequest()} className="btn-copper">
              {t.hero.primary}
            </button>
            <a
              href="#surec"
              className="flex min-h-11 items-center justify-center font-semibold underline decoration-copper decoration-2 underline-offset-8 hover:decoration-paper"
            >
              {t.hero.secondary}
            </a>
          </div>
        </div>
        <ArchitectureDiagram title={t.hero.diagramTitle} layers={t.hero.diagramLayers} />
      </div>
    </section>
  );
}
