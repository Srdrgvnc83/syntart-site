import { useState } from "react";
import type { OpenRequest } from "../App";
import { langPath, type Dictionary, type Lang } from "../i18n";

export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <img src="/assets/logo-acik.png" width={115} height={160} alt="" className="h-10 w-auto" />
      <span className="leading-none">
        <span className="block text-[1.0625rem] font-extrabold tracking-wide whitespace-nowrap">SYNT ART</span>
        <span className="mt-1 block text-[0.6875rem] font-semibold tracking-[0.3em]">STUDIO</span>
      </span>
    </span>
  );
}

function LangSwitch({ t, lang }: { t: Dictionary; lang: Lang }) {
  return (
    <nav aria-label={t.a11y.language} className="tag flex items-center">
      {(["tr", "en"] as const).map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && (
            <span aria-hidden="true" className="text-mist">
              |
            </span>
          )}
          <a
            href={langPath[code]}
            hrefLang={code}
            lang={code}
            aria-current={code === lang ? "true" : undefined}
            className="flex size-11 items-center justify-center text-mist underline-offset-8 hover:text-paper aria-current:text-paper aria-current:underline aria-current:decoration-copper aria-current:decoration-2"
          >
            {code.toUpperCase()}
          </a>
        </span>
      ))}
    </nav>
  );
}

export function Header({ t, lang, onRequest }: { t: Dictionary; lang: Lang; onRequest: OpenRequest }) {
  const [open, setOpen] = useState(false);
  const links = [
    ["#hizmetler", t.nav.services],
    ["#surec", t.nav.process],
    ["#ar-ge", t.nav.lab],
    ["#iletisim", t.nav.contact],
  ] as const;

  return (
    <header
      className="sticky top-0 z-40 border-b border-ink-line bg-ink text-paper"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4 lg:h-18">
        <a href={langPath[lang]} aria-label={t.a11y.home} className="flex min-h-11 items-center">
          <Logo />
        </a>

        <nav aria-label={t.a11y.mainNav} className="hidden lg:block">
          <ul className="flex gap-1">
            {links.map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  className="flex min-h-11 items-center px-3 text-[0.9375rem] font-medium whitespace-nowrap text-mist hover:text-paper"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-3">
          <LangSwitch t={t} lang={lang} />
          <button
            type="button"
            onClick={() => onRequest()}
            className="btn-copper hidden min-h-11 px-4 py-2 text-[0.9375rem] whitespace-nowrap sm:inline-flex"
          >
            {t.nav.cta}
          </button>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobil-menu"
            aria-label={t.a11y.menu}
            onClick={() => setOpen(!open)}
            className="-mr-2.5 flex size-11 cursor-pointer items-center justify-center lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 7h18M3 12h18M3 17h18"} />
            </svg>
          </button>
        </div>
      </div>

      <nav id="mobil-menu" aria-label={t.a11y.mainNav} hidden={!open} className="border-t border-ink-line lg:hidden">
        <ul className="wrap py-3">
          {links.map(([href, label]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} className="flex min-h-12 items-center text-lg font-semibold">
                {label}
              </a>
            </li>
          ))}
          <li className="pt-2 pb-2 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onRequest();
              }}
              className="btn-copper w-full"
            >
              {t.nav.cta}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
