# syntartstudio.com

Statik React + Vite + Tailwind sitesi (TR: `/`, EN: `/en/`). Veritabanı ya da sunucu kodu yok.

- İletişim bilgileri: `src/config/site.ts` (yasal sayfalar da buradan dolar)
- Metinler: `src/i18n/tr.ts`, `src/i18n/en.ts`
- KVKK ve gizlilik metinleri: `legal/`
- Olduğu gibi yayınlanan dosyalar: `public/` (`CNAME`, Google ve Yandex doğrulama dosyaları silinmemeli)
- WhatsApp önizleme görselleri: `public/og-tr.png`, `public/og-en.png`

## Komutlar

```sh
npm install
npm run dev        # yerel önizleme
npm run build      # tip kontrolü + derleme, çıktı dist/
```

## Cloudflare Pages'e yayın

```sh
npx wrangler login   # yalnızca ilk sefer
npm run build
npx wrangler pages deploy dist --project-name syntart-studio --branch main
```

## Şu anki yayın düzeni

- syntartstudio.com, Cloudflare Pages'teki `syntart-studio` projesinden yayınlanır. Proje git'e bağlı değildir: `git push` canlı siteyi değiştirmez, `dist/` ayrıca yüklenir.
- Güncel kaynak kod: `claude/project-thread-171vsn` dalı (26 Aralık 2026'da canlıya alındı; `claude/project-thread-11k8l5` dalının devamı).
- `main`: eski GitHub Pages'in derlenmiş dosyaları. GitHub Pages kapatılmadan kaynak kodla birleştirilmemeli.
