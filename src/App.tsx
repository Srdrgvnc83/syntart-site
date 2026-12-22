import { useCallback, useState } from "react";
import { Contact, Footer } from "./components/Contact";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Lab } from "./components/Lab";
import { Process } from "./components/Process";
import { RequestDialog } from "./components/RequestDialog";
import { Services } from "./components/Services";
import { Why } from "./components/Why";
import { dictionaries, type Lang, type ServiceId } from "./i18n";

export type OpenRequest = (service?: ServiceId) => void;

export function App({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  const [open, setOpen] = useState(false);
  const [service, setService] = useState<ServiceId | "">("");

  const openRequest = useCallback<OpenRequest>((id) => {
    if (id) setService(id);
    setOpen(true);
  }, []);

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
        <Hero t={t} onRequest={openRequest} />
        <Why t={t} />
        <Services t={t} onRequest={openRequest} />
        <Process t={t} />
        <Lab t={t} />
        <Contact t={t} lang={lang} onRequest={openRequest} />
      </main>
      <Footer t={t} lang={lang} />
      <RequestDialog t={t} open={open} service={service} onService={setService} onClose={() => setOpen(false)} />
    </>
  );
}
