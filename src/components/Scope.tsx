import type { Dictionary } from "../i18n";

/** Hizmet kapsamı: geniş ekranda üç sütunlu satırlar, telefonda alt alta. */
export function Scope({ t }: { t: Dictionary }) {
  return (
    <section id="kapsam" aria-labelledby="kapsam-baslik" className="mt-16 sm:mt-24">
      <h2 id="kapsam-baslik" className="block-title">
        {t.scope.title}
      </h2>
      <ul className="mt-5 divide-y divide-line border border-line bg-surface">
        {t.scope.items.map((item, i) => (
          <li
            key={item.title}
            className="grid gap-x-8 gap-y-2 p-5 md:grid-cols-[17rem_1fr_9.5rem] md:items-center"
          >
            <h3 className="font-mono font-bold">
              <span className="text-copper">0{i + 1} //</span> {item.title}
            </h3>
            <p className="leading-relaxed text-muted">{item.text}</p>
            <p className="mt-1 justify-self-start border border-line px-2 py-1 font-mono text-xs whitespace-nowrap text-muted md:mt-0 md:justify-self-end">
              {item.tag}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
