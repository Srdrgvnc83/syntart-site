# syntartstudio.com

Statik React + Vite + Tailwind sitesi (TR: `/`, EN: `/en/`). Veritabanı ya da sunucu kodu yok.

- Demo kartları: `public/demos.json` (`title`, `image`, `stack`, `url`). `image` boşsa yer tutucu, `url` boşsa "Hazırlanıyor" görünür. Ekran görüntüleri `public/demos/`, 1280×720 WebP. Rozetler tek satırdır, sığmayan gizlenir (en çok 3-4 kısa rozet).
- Ürün detay sayfası: kayıtta `slug` ve `url` doluysa `/urun/<slug>` (EN: `/en/urun/<slug>`) derlemede oluşur; yeni `slug` için yeniden derleme gerekir. İçeriği isteğe bağlı `summary`, `gallery` (`url`, `caption`, dikey telefon görüntüsünde `portrait: true`), `features`, `specs`; İngilizcesi `en` altında.
- "Canlı Demo" düğmesi, listede `url` alanı dolu ilk kaydı açar
- Renk ve yazı tipi kuralları: `src/index.css` (köşe yuvarlama, gölge, gradyan ve bulanıklık yok)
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
- Güncel kaynak kod: `claude/project-thread-n6vfsq` dalı (endüstriyel vitrin, 1 Ocak 2027'de canlıya alındı; `claude/project-thread-3w3fap` dalının devamı).
- `main`: eski GitHub Pages'in derlenmiş dosyaları. GitHub Pages kapatılmadan kaynak kodla birleştirilmemeli.
