import type { Dictionary } from "../i18n";

export function Process({ t }: { t: Dictionary }) {
  return (
    <section id="surec" className="border-t border-line bg-white py-16 sm:py-24">
      <div className="wrap">
        <h2 className="section-title">{t.process.title}</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate">{t.process.text}</p>
        <ol className="mt-12 grid lg:grid-cols-4">
          {t.process.steps.map((step, i) => (
            <li
              key={step.title}
              className="relative border-l-2 border-line pb-10 pl-8 last:border-transparent last:pb-0 lg:border-t-2 lg:border-l-0 lg:pt-8 lg:pr-8 lg:pb-0 lg:pl-0 lg:last:border-line"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 -left-[9px] size-4 bg-copper lg:-top-[9px] lg:left-0"
              />
              <p className="tag -mt-0.5 text-slate" aria-hidden="true">
                0{i + 1}
              </p>
              <h3 className="mt-2 text-lg leading-snug font-bold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-slate">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
