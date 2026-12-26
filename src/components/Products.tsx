import { site } from "../config/site";
import { productIds, type Dictionary } from "../i18n";
import { whatsappUrl } from "../lib/contact";

/* Telefonda QR menü, yanında yönetim paneli */
function MenuArt() {
  return (
    <svg viewBox="0 0 320 116" className="block w-full" aria-hidden="true">
      <rect width="320" height="116" fill="#121214" />
      <path d="M160 0v116" stroke="#E6E6EA" strokeOpacity="0.5" strokeDasharray="4 5" />
      <g fill="none" stroke="#E6E6EA" strokeWidth="1.5">
        <path d="M50 16h56M50 12v8M106 12v8M186 16h112M186 12v8M298 12v8" strokeWidth="1" strokeOpacity="0.5" />
        {/* telefonda menü */}
        <rect x="50" y="26" width="56" height="76" rx="5" />
        <path d="M58 47h22M58 60h26M58 73h20M58 86h24M92 47h6M92 60h6M92 73h6M92 86h6" />
        <path d="M58 36h40" stroke="#C86432" strokeWidth="4" />
        {/* şifreli yönetim paneli: kilit ve açık/kapalı satırlar */}
        <rect x="186" y="26" width="112" height="76" />
        <path d="M186 44h112M206 35h36M196 57h44M196 73h34M196 89h40" />
        <path d="M194 34v-2a3 3 0 0 1 6 0v2" />
        <rect x="270" y="52" width="18" height="10" rx="5" />
        <rect x="270" y="68" width="18" height="10" rx="5" />
        <rect x="270" y="84" width="18" height="10" rx="5" />
      </g>
      <g fill="#C86432">
        <rect x="192" y="34" width="10" height="6" />
        <circle cx="283" cy="57" r="4" />
        <circle cx="283" cy="73" r="4" />
        <circle cx="275" cy="89" r="4" />
      </g>
    </svg>
  );
}

/* QR kart ve galeri çerçevesi; alttaki şablon çizimiyle aynı çizgi dili */
function GardenArt() {
  return (
    <svg viewBox="0 0 320 116" className="block w-full" aria-hidden="true">
      <rect width="320" height="116" fill="#121214" />
      <path d="M160 0v116" stroke="#E6E6EA" strokeOpacity="0.5" strokeDasharray="4 5" />
      <g fill="none" stroke="#E6E6EA" strokeWidth="1.5">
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
    <g fill="none" stroke="#E6E6EA" strokeWidth="1.5">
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
      <rect width="320" height="116" fill="#121214" />
      <path d="M160 0v116" stroke="#E6E6EA" strokeOpacity="0.5" strokeDasharray="4 5" />
      {page}
      <g transform="translate(320 0) scale(-1 1)">{page}</g>
    </svg>
  );
}

/* Harita iğnesi ve arama sonucu, yanında tanıtım videosu karesi */
function AdsArt() {
  return (
    <svg viewBox="0 0 320 116" className="block w-full" aria-hidden="true">
      <rect width="320" height="116" fill="#121214" />
      <path d="M160 0v116" stroke="#E6E6EA" strokeOpacity="0.5" strokeDasharray="4 5" />
      <g fill="none" stroke="#E6E6EA" strokeWidth="1.5">
        <path d="M22 16h112M22 12v8M134 12v8M186 16h112M186 12v8M298 12v8" strokeWidth="1" strokeOpacity="0.5" />
        {/* arama sonucu ve harita */}
        <rect x="22" y="26" width="112" height="76" />
        <path d="M22 42h112M36 34h50" />
        <circle cx="29" cy="33" r="3" />
        <path d="M31 35l3 3M30 62h34M30 70h28M30 78h32M30 92h20" />
        <path d="M74 42v60M74 74l60-18M96 102l10-60" strokeOpacity="0.5" />
        {/* video karesi */}
        <rect x="186" y="26" width="112" height="76" />
        <path d="M194 92h96" />
      </g>
      <path d="M30 53h38" stroke="#C86432" strokeWidth="4" />
      <path d="M112 86c-7-9-10-13-10-18a10 10 0 0 1 20 0c0 5-3 9-10 18z" fill="#C86432" />
      <circle cx="112" cy="68" r="3.5" fill="#121214" />
      <path d="M232 44l24 14-24 14z" fill="#C86432" />
      <path d="M194 92h36" stroke="#C86432" strokeWidth="4" />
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

const art = { qr: MenuArt, memory: GardenArt, web: BlueprintArt, ads: AdsArt };

export function Products({ t }: { t: Dictionary }) {
  const p = t.products;
  return (
    <section id="urunler" className="border-t border-line bg-ink-alt py-16 sm:py-24">
      <div className="wrap">
        <h2 className="section-title">{p.title}</h2>
        <p className="mt-4 max-w-2xl text-lg text-mist">{p.text}</p>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {productIds.map((id) => {
            const item = p.items[id];
            const Art = art[id];
            const live = site.liveUrls[id];
            return (
              <article key={id} className="flex flex-col overflow-hidden rounded-lg border border-line bg-card">
                <Art />
                <div className="flex grow flex-col items-start border-t border-line p-5 sm:p-7">
                  <p className="tag text-copper-light">{item.audience}</p>
                  <h3 className="mt-2 text-xl leading-snug font-bold">{item.title}</h3>
                  <dl className="mt-4 grid gap-3 leading-relaxed">
                    <div>
                      <dt className="text-sm font-semibold text-mist">{p.problem}</dt>
                      <dd className="text-mist">{item.problem}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-semibold text-mist">{p.solution}</dt>
                      <dd>{item.solution}</dd>
                    </div>
                  </dl>
                  <ul className="mt-5 mb-6 flex flex-wrap gap-2">
                    {item.badges.map((badge) => (
                      <li key={badge} className="tag rounded-md border border-line px-2 py-1 text-mist">
                        {badge}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={live ?? whatsappUrl(item.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${live ? "btn-copper" : "btn-outline"} mt-auto w-full`}
                  >
                    {live ? item.liveButton : item.button}
                    <NewTab t={t} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
