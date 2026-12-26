/**
 * SİTE BİLGİLERİ — sayfalar, altbilgi, teklif penceresi ve yasal metinler bu dosyadan okur.
 *
 * whatsappNumber : yalnızca rakam, başında ülke kodu (boşluk ve + yok)
 * phoneDisplay   : aynı numaranın ekranda görünen hâli
 */
export const site = {
  name: "SyntArt Studio",
  owner: "Serdar Güvenç",
  url: "https://syntartstudio.com",
  email: "info@syntartstudio.com",
  whatsappNumber: "905013650643",
  phoneDisplay: "+90 501 365 06 43",
  locationLabel: {
    tr: "Karşıyaka, İzmir · Türkiye geneli online hizmet",
    en: "Karşıyaka, Izmir · Online across Türkiye",
  },
  /** Ürün kartlarının canlı adresleri. null ise kartın düğmesi WhatsApp'a gider. */
  liveUrls: {
    // papyon.syntartstudio.xyz açıldığında buraya yazılacak; düğme "Canlı Demoyu İncele" olur.
    qr: null,
    memory: "https://ani-bahcesi.pages.dev",
    web: null,
    ads: null,
  } as Record<"qr" | "memory" | "web" | "ads", string | null>,
  links: {
    instagram: "https://www.instagram.com/syntartstudio",
    linkedin: "https://www.linkedin.com/in/serdar-g%C3%BCven%C3%A7-3552a4458",
    lab: "https://syntartstudio.xyz",
  },
};
