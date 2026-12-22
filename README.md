# syntartstudio.com

Statik React + Vite + Tailwind sitesi (TR: `/`, EN: `/en/`). Veritabanı ya da sunucu kodu yok.

- İletişim bilgileri: `src/config/site.ts` (yasal sayfalar da buradan dolar)
- Metinler: `src/i18n/tr.ts`, `src/i18n/en.ts`
- KVKK ve gizlilik metinleri: `legal/`
- Olduğu gibi yayınlanan dosyalar: `public/` (`CNAME` ve Google doğrulama dosyası silinmemeli)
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

- `main`: syntartstudio.com'da görünen derlenmiş dosyalar (GitHub Pages, geçici). Elle düzenlenmez.
- `claude/project-thread-t07n6p`: kaynak kod. `dist/` içeriği `main`'e kopyalanarak yayınlanır.

Alan adı Cloudflare'e geçmeden kaynak kod `main` ile birleştirilirse canlı site boş görünür.
