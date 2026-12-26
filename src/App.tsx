import { useCallback, useState } from "react";
import { Contact, Footer } from "./components/Contact";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Process } from "./components/Process";
import { Products } from "./components/Products";
import { RequestDialog } from "./components/RequestDialog";
import { Why } from "./components/Why";
import { dictionaries, type Lang } from "./i18n";

export type OpenRequest = () => void;

export function App({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  const [open, setOpen] = useState(false);

  const openRequest = useCallback<OpenRequest>(() => setOpen(true), []);

  return (
    <>
      <a
        href="#icerik"
        className="btn-copper sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
      >
        {t.a11y.skip}
      </a>
      <Header t={t} lang={lang} onRequest={openRequest} />
      <main id="icerik">
        <Hero t={t} />
        <Products t={t} />
        <Why t={t} />
        <Process t={t} />
        <Contact t={t} lang={lang} onRequest={openRequest} />
      </main>
      <Footer t={t} lang={lang} />
      <RequestDialog t={t} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
