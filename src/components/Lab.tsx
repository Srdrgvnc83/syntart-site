import type { Dictionary } from "../i18n";

function GardenArt() {
  const tiles = [
    [0, 0, 2, 2],
    [2, 0, 1, 1],
    [3, 0, 1, 2],
    [2, 1, 1, 1],
    [4, 0, 2, 1],
    [4, 1, 1, 1],
    [5, 1, 1, 1],
  ];
  return (
    <svg viewBox="0 0 320 116" className="block w-full" aria-hidden="true">
      <rect width="320" height="116" fill="#E3E7EC" />
      {tiles.map(([x, y, w, h], i) => (
        <rect
          key={i}
          x={13 + x * 50}
          y={12 + y * 48}
          width={w * 50 - 6}
          height={h * 48 - 4}
          fill={i === 5 ? "#C86432" : i % 3 === 0 ? "#AEB8C3" : "#FFFFFF"}
        />
      ))}
    </svg>
  );
}

/* Soldan sağa ve sağdan sola aynı şablon: ölçü çizgili ayna görünüm */
function BlueprintArt() {
  const page = (
    <g fill="none" stroke="#AEB8C3" strokeWidth="1.5">
      <rect x="22" y="26" width="112" height="76" />
      <path d="M22 40h112M32 33h18M100 33h6M112 33h6M124 33h4" />
      <rect x="84" y="50" width="40" height="42" />
      <path d="M84 50l40 42M124 50l-40 42M32 62h34M32 70h40M32 78h26" />
      <path d="M32 53h40" stroke="#C86432" strokeWidth="4" />
      <path d="M22 16h112M22 12v8M134 12v8" stroke="#7E8B99" strokeWidth="1" />
    </g>
  );
  return (
    <svg viewBox="0 0 320 116" className="block w-full" aria-hidden="true">
      <rect width="320" height="116" fill="#11161C" />
      <path d="M160 0v116" stroke="#7E8B99" strokeDasharray="4 5" />
      {page}
      <g transform="translate(320 0) scale(-1 1)">{page}</g>
    </svg>
  );
}

export function Lab({ t }: { t: Dictionary }) {
  const { garden, blueprint } = t.lab;
  const card = "flex flex-col overflow-hidden rounded-lg border border-line bg-white";
  return (
    <section id="ar-ge" className="border-t border-line py-16 sm:py-24">
      <div className="wrap">
        <h2 className="section-title">{t.lab.title}</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate">{t.lab.text}</p>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className={card}>
            <GardenArt />
            <div className="flex grow flex-col items-start p-6 sm:p-8">
              <p className="tag text-slate">{garden.tag}</p>
              <h3 className="mt-3 text-xl leading-snug font-bold">{garden.title}</h3>
              <p className="mt-3 leading-relaxed text-slate">{garden.text}</p>
              <a
                href="https://ani-bahcesi.pages.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-copper decoration-2 underline-offset-4 hover:decoration-ink"
              >
                {garden.link}
                <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 3h8v8M13 3L3 13" />
                </svg>
                <span className="sr-only">({t.a11y.newTab})</span>
              </a>
            </div>
          </article>
          <article className={card}>
            <BlueprintArt />
            <div className="p-6 sm:p-8">
              <p className="tag text-slate">{blueprint.tag}</p>
              <h3 className="mt-3 text-xl leading-snug font-bold">{blueprint.title}</h3>
              <p className="mt-3 leading-relaxed text-slate">{blueprint.text}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
