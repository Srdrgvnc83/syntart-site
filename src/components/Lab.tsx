import type { Dictionary } from "../i18n";
import { whatsappUrl } from "../lib/contact";

/* Telefonda QR menü ve damga kartı */
function MenuArt() {
  return (
    <svg viewBox="0 0 320 116" className="block w-full" aria-hidden="true">
      <rect width="320" height="116" fill="#11161C" />
      <path d="M160 0v116" stroke="#E3E7EC" strokeOpacity="0.5" strokeDasharray="4 5" />
      <g fill="none" stroke="#E3E7EC" strokeWidth="1.5">
        <path d="M50 16h56M50 12v8M106 12v8M186 16h112M186 12v8M298 12v8" strokeWidth="1" strokeOpacity="0.5" />
        {/* telefonda menü */}
        <rect x="50" y="26" width="56" height="76" rx="5" />
        <path d="M58 47h22M58 60h26M58 73h20M58 86h24M92 47h6M92 60h6M92 73h6M92 86h6" />
        <path d="M58 36h40" stroke="#C86432" strokeWidth="4" />
        {/* damga kartı */}
        <rect x="186" y="26" width="112" height="76" />
        <path d="M194 38h44" />
        <circle cx="206" cy="60" r="8" />
        <circle cx="230" cy="60" r="8" />
        <circle cx="254" cy="60" r="8" />
        <circle cx="278" cy="60" r="8" />
        <circle cx="206" cy="84" r="8" />
        <circle cx="230" cy="84" r="8" />
        <circle cx="254" cy="84" r="8" />
        <circle cx="278" cy="84" r="8" />
      </g>
      <g fill="#C86432">
        <circle cx="206" cy="60" r="5" />
        <circle cx="230" cy="60" r="5" />
        <circle cx="254" cy="60" r="5" />
      </g>
    </svg>
  );
}

/* Bilgisayarda kafe sitesi, telefonda kategorili menü */
function CafeArt() {
  return (
    <svg viewBox="0 0 320 116" className="block w-full" aria-hidden="true">
      <rect width="320" height="116" fill="#11161C" />
      <path d="M160 0v116" stroke="#E3E7EC" strokeOpacity="0.5" strokeDasharray="4 5" />
      <g fill="none" stroke="#E3E7EC" strokeWidth="1.5">
        <path d="M22 16h112M22 12v8M134 12v8M214 16h56M214 12v8M270 12v8" strokeWidth="1" strokeOpacity="0.5" />
        {/* site girişi: papyon çizgileri */}
        <rect x="22" y="26" width="112" height="76" />
        <path d="M22 40h112M32 33h18M112 33h6M124 33h4" />
        <path d="M84 50l40 32V50L84 82zM84 58l40 16M124 58L84 74M84 66h40" />
        <path d="M32 64h36M32 72h28" />
        <path d="M32 55h40M32 88h24" stroke="#C86432" strokeWidth="4" />
        {/* telefonda menü */}
        <rect x="214" y="26" width="56" height="76" rx="5" />
        <path d="M222 36h8M236 36h10M252 36h10M222 52h22M222 65h26M222 78h20M222 91h24M256 52h6M256 65h6M256 78h6M256 91h6" />
        <path d="M222 42h8" stroke="#C86432" strokeWidth="3" />
      </g>
    </svg>
  );
}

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

function NewTab({ t }: { t: Dictionary }) {
  return (
    <>
      <svg viewBox="0 0 16 16" className="ml-2 size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M5 3h8v8M13 3L3 13" />
      </svg>
      <span className="sr-only"> ({t.a11y.newTab})</span>
    </>
  );
}

export function Lab({ t }: { t: Dictionary }) {
  const { menu, cafe, garden, web } = t.lab;
  const projects = [
    { ...menu, Art: MenuArt, href: "https://syntart-qr-menu.pages.dev/menu/", demo: null },
    { ...cafe, Art: CafeArt, href: "https://papyon-bostanli.pages.dev/", demo: null },
    { ...garden, Art: GardenArt, href: "https://ani-bahcesi.pages.dev", demo: null },
    {
      ...web,
      Art: BlueprintArt,
      href: whatsappUrl(web.message),
      demo: { href: "https://dora.syntartstudio.com", label: web.demo },
    },
  ];
  return (
    <section id="ar-ge" className="border-t border-line py-16 sm:py-24">
      <div className="wrap">
        <h2 className="section-title">{t.lab.title}</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate">{t.lab.text}</p>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {projects.map(({ Art, ...item }) => (
            <article key={item.title} className="flex flex-col overflow-hidden rounded-lg border border-line bg-white">
              <Art />
              <div className="flex grow flex-col items-start p-6 sm:p-7">
                <ul className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <li key={tag} className="tag rounded-md border border-line px-2 py-1 text-slate">
                      {tag}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-4 text-xl leading-snug font-bold">{item.title}</h3>
                <p className="mt-3 mb-6 leading-relaxed text-slate">{item.text}</p>
                <div className="mt-auto flex w-full flex-col items-start gap-2">
                  {item.demo && (
                    <a
                      href={item.demo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center font-semibold underline decoration-copper decoration-2 underline-offset-4 hover:decoration-ink"
                    >
                      {item.demo.label}
                      <NewTab t={t} />
                    </a>
                  )}
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="btn-outline w-full">
                    {item.button}
                    <NewTab t={t} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
