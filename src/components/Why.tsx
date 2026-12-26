import type { Dictionary } from "../i18n";

/* 1: büyüteçli yüzey, 2: devredilen paket, 3: iki uç arasında tek hat */
const icons = [
  "M4 5h24v18H4zM4 10h24M22 22a5 5 0 1 0 10 0a5 5 0 1 0-10 0M31 26l5 5",
  "M20 4l14 7v16l-14 7-14-7V11zM6 11l14 7 14-7M20 18v16",
  "M4 14h12v12H4zM16 20h15M26 14l6 6-6 6M36 10v20",
];

export function Why({ t }: { t: Dictionary }) {
  return (
    <section className="border-t border-line py-16 sm:py-24">
      <div className="wrap">
        <h2 className="section-title">{t.why.title}</h2>
        <ul className="mt-10 grid gap-5 lg:grid-cols-3">
          {t.why.items.map((item, i) => (
            <li key={item.title} className="rounded-lg border border-line bg-card p-6 sm:p-7">
              <svg viewBox="0 0 40 40" className="size-10" fill="none" stroke="#C86432" strokeWidth="2" aria-hidden="true">
                <path d={icons[i]} />
              </svg>
              <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-mist">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
