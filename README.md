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
npx wrangler login
npx wrangler pages project create syntart-studio --production-branch main   # yalnızca ilk sefer
npm run build
npx wrangler pages deploy dist --project-name syntart-studio --branch main
```

GitHub Pages bu depoyu derlemeden yayınlar; alan adı Cloudflare'e geçmeden `main` dalına birleştirilirse canlı site boş görünür.
