import type { Dictionary } from "../i18n";

/* QR kart ve galeri çerçevesi; alttaki şablon çizimiyle aynı çizgi dili */
function GardenArt() {
  return (
    <svg viewBox="0 0 320 116" className="block w-full" aria-hidden="true">
      <rect width="320" height="116" fill="#11161C" />
      <path d="M160 0v116" stroke="#E3E7EC" strokeOpacity="0.5" strokeDasharray="4 5" />
      <g fill="none" stroke="#E3E7EC" strokeWidth="1.5">
        <path d="M50 16h56M50 12v8M106 12v8M186 16h112M186 12v8M298 12v8" strokeWidth="1" strokeOpacity="0.5" />
        {/* QR kart */}
        <rect x="50" y="26" width="56" height="76" />
        <path d="M58 34h14v14h-14zM84 34h14v14h-14zM58 60h14v14h-14z" />
        <path d="M78 34v8M78 48v6h6M58 54h8M72 54h6M90 54h8M78 60v14M84 60h6v6h8M84 74h6M98 72v2" />
        <path d="M58 92h24" />
        <path d="M58 84h40" stroke="#C86432" strokeWidth="4" />
        {/* galeri çerçevesi */}
        <rect x="186" y="26" width="112" height="76" />
        <rect x="194" y="34" width="54" height="60" />
        <path d="M194 84l16-20 12 14 8-9 18 21" />
        <rect x="256" y="34" width="34" height="26" />
        <path d="M256 55l10-10 7 7 6-5 11 10" />
        <rect x="256" y="68" width="34" height="26" />
      </g>
      <circle cx="235" cy="48" r="5" fill="#C86432" />
      <path d="M266 81l5 5 9-10" fill="none" stroke="#C86432" strokeWidth="2.5" />
    </svg>
  );
}

/* Soldan sağa ve sağdan sola aynı şablon: ölçü çizgili ayna görünüm */
function BlueprintArt() {
  const page = (
    <g fill="none" stroke="#E3E7EC" strokeWidth="1.5">
      <rect x="22" y="26" width="112" height="76" />
      <path d="M22 40h112M32 33h18M100 33h6M112 33h6M124 33h4" />
      <rect x="84" y="50" width="40" height="42" />
      <path d="M84 50l40 42M124 50l-40 42M32 62h34M32 70h40M32 78h26" />
      <path d="M32 53h40" stroke="#C86432" strokeWidth="4" />
      <path d="M22 16h112M22 12v8M134 12v8" strokeWidth="1" strokeOpacity="0.5" />
    </g>
  );
  return (
    <svg viewBox="0 0 320 116" className="block w-full" aria-hidden="true">
      <rect width="320" height="116" fill="#11161C" />
      <path d="M160 0v116" stroke="#E3E7EC" strokeOpacity="0.5" strokeDasharray="4 5" />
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
