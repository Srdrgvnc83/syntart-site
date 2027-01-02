import { DemoCard } from "./components/DemoCard";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Process } from "./components/Process";
import { ProductDetail } from "./components/ProductDetail";
import { Scope } from "./components/Scope";
import { hasDetail, useDemos, type Demo } from "./demos";
import { dictionaries, type Route } from "./i18n";

export function App({ route: { lang, slug }, initialDemos }: { route: Route; initialDemos: Demo[] }) {
  const t = dictionaries[lang];
  const demos = useDemos(initialDemos);
  // Kayıt yayındaki listeden sonradan çıkarılmışsa sayfa, derlendiği andaki içerikle kalır.
  const bySlug = (d: Demo) => hasDetail(d) && d.slug === slug;
  const product = slug ? (demos.find(bySlug) ?? initialDemos.find(bySlug)) : undefined;

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#icerik"
        className="btn-copper sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
      >
        {t.a11y.skip}
      </a>
      <Header t={t} lang={lang} liveUrl={demos.find((d) => d.url)?.url} />
      <main id="icerik" className="wrap grow py-8 sm:py-12">
        {slug ? (
          product && <ProductDetail demo={product} t={t} lang={lang} />
        ) : (
          <>
            <h1 className="sr-only">SyntArt Studio — {t.products}</h1>
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {demos.map((demo) => (
                <DemoCard key={demo.title} demo={demo} t={t} lang={lang} />
              ))}
            </ul>
            <Scope t={t} />
            <Process t={t} />
          </>
        )}
      </main>
      <Footer t={t} lang={lang} />
    </div>
  );
}
