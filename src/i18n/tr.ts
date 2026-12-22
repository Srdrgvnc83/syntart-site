import { site } from "../config/site";

export const tr = {
  meta: {
    locale: "tr_TR",
    title: "SyntArt Studio | Dijital Ürün, Otomasyon ve İçerik Stüdyosu",
    description:
      "Üreticiler ve büyüyen işletmeler için çok dilli web siteleri, tanıtım videoları ve QR tabanlı web araçları. Sabit kapsam, tek seferlik teklif, tam devir.",
    ogTitle: "SyntArt Studio — Modern Web, Video ve QR Sistemleri",
    ogDescription:
      "Sabit kapsam, hızlı üretim, tam devir. İzmir merkezli; Türkiye geneli ve ihracat pazarlarına çevrim içi hizmet.",
    ogImage: "/og-tr.png",
    ogImageAlt: "SyntArt Studio: Dijital Ürün, Otomasyon ve İçerik Stüdyosu",
  },
  a11y: {
    skip: "İçeriğe geç",
    mainNav: "Ana menü",
    menu: "Menü",
    language: "Dil seçimi",
    home: "SyntArt Studio ana sayfa",
    newTab: "yeni sekmede açılır",
  },
  nav: {
    services: "Hizmetler",
    process: "Nasıl Çalışıyoruz",
    lab: "Yetenek & Ar-Ge",
    contact: "İletişim",
    cta: "Teklif / Gözlem İste",
  },
  hero: {
    eyebrow: "DİJİTAL ÜRÜN · OTOMASYON · İÇERİK",
    title: "Üreticiler ve Büyüyen İşletmeler İçin Modern Web, Video ve QR Sistemleri",
    text: "Aylık ajans yükü ve gereksiz karmaşa yok. Sabit kapsam, hızlı üretim, tam devir. Türkiye genelinde ve ihracat pazarlarında çevrim içi çalışıyoruz.",
    primary: "Ön Değerlendirme İste",
    secondary: "Çalışma Modelimiz",
    diagramTitle: "Dijital Vitrin Mimarisi",
    diagramLayers: ["Çok Dilli Web", "QR Kart", "Hafif Web Aracı"],
  },
  why: {
    title: "Neden sabit kapsamlı stüdyo?",
    items: [
      {
        title: "Önce Somut Gözlem",
        text: "Kuru satış sunumu yerine markanızın mevcut dijital açıklarına özel ön hazırlık yapıyoruz.",
      },
      {
        title: "Sıfır Sunucu Yükü",
        text: "Hızlı, güvenli, bakım gerektirmeyen modern statik altyapı. Alan adı ve kaynak dosyaların tamamı size devredilir.",
      },
      {
        title: "Tek Muhatap, Hızlı Çıktı",
        text: "Doğrudan üreticiyle konuşursunuz. Uzun ajans hiyerarşisi olmadan, net teslim tarihleriyle ilerler.",
      },
    ],
  },
  services: {
    title: "Kapsamı baştan belli üç hizmet",
    text: "Her iş için kapsam bazlı, tek seferlik ve şeffaf bir teklif hazırlıyoruz.",
    scopeLabel: "Kapsam",
    cta: "Kapsam Görüş",
    items: {
      web: {
        title: "Çok Dilli Kurumsal Web & İhracat Vitrini",
        short: "Çok dilli web & ihracat vitrini",
        text: "Yurt içi ve yurt dışı alıcının ürününüzü kendi dilinde inceleyebildiği kurumsal site.",
        scope: [
          "Mobil öncelikli kurumsal site",
          "Modüler çoklu dil altyapısı: TR, EN, DE, RU ve sağdan sola (RTL) AR",
          "Etkileşimli ürün / sistem seçici",
          "Teknik SEO ve hreflang hazırlığı",
        ],
      },
      video: {
        title: "Kurumsal Tanıtım Videosu & Fuar QR Kitleri",
        short: "Tanıtım videosu & fuar QR kiti",
        text: "Elinizdeki görüntülerden fuarda, katalogda ve sitede kullanılacak tanıtım malzemesi.",
        scope: [
          "Mevcut veya ham görüntülerden kısa ürün / kurumsal video kurgusu",
          "Fuar ve kataloglar için QR kartları",
          "Sitede açık olan dile göre indirilebilir kart",
        ],
      },
      tools: {
        title: "Hafif Web Araçları & QR Sistemleri",
        short: "Hafif web aracı & QR sistemi",
        text: "Uygulama indirmeden, telefonun tarayıcısında çalışan küçük ve odaklı araçlar.",
        scope: [
          "QR servis / bakım künyeleri",
          "Etkinlik fotoğraf ve anı duvarları",
          "Sade saha bildirim ekranları",
          "İhtiyaca göre özel kapsam",
        ],
      },
    },
  },
  process: {
    title: "Çalışma sürecimiz",
    text: "Dört adım. Her adımın sonunda elinizde ne olacağını önceden bilirsiniz.",
    steps: [
      {
        title: "Dijital Gözlem & Sektör Analizi",
        text: "Mevcut sitenizi, dil ve içerik durumunuzu inceler, gördüğümüz açıkları sizinle paylaşırız.",
      },
      {
        title: "Kapsam, Süre ve Sabit Teklif",
        text: "Neyin yapılacağı, teslim tarihi ve tek seferlik bedel iş başlamadan netleşir.",
      },
      {
        title: "Hızlı Üretim & Önizleme",
        text: "Çalışmayı size özel bir önizleme bağlantısında görür, notlarınızı yayından önce iletirsiniz.",
      },
      {
        title: "Teslim, Yayın & Devir",
        text: "Yayına alır, kaynak dosyaları ve hesap erişimlerini size devrederiz.",
      },
    ],
  },
  lab: {
    title: "Yetenek & Ar-\u2060Ge laboratuvarı",
    text: "Kendi ürünlerimizde ve şablonlarımızda denediğimiz, projelerde kullanmaya hazır yetenekler.",
    garden: {
      tag: "Canlı Ar-Ge Ürünü",
      title: "Anı Bahçesi",
      text: "Cloudflare altyapısı, QR kodlu paylaşım kartı üretimi ve onay panelli galeri mimarisini uçtan uca geliştirdiğimiz kendi ürünümüz.",
      link: "ani-bahcesi.pages.dev",
    },
    blueprint: {
      tag: "Teknik Yetenek · Konsept",
      title: "Çok Dilli (RTL) & Blueprint Endüstriyel Şablon Mimarisi",
      text: "İhracat yapan üreticiler için 5 dilli, Arapça RTL destekli, teknik çizim odaklı ve Google'a kapalı önizleme akışı.",
    },
  },
  contact: {
    title: "Mevcut dijital vitrininize birlikte bakalım",
    text: "Kısa bir not bırakın. Önce gözlemimizi, ardından kapsam bazlı, tek seferlik şeffaf teklifimizi paylaşalım.",
    cta: "Ön Gözlem / Teklif İste",
    email: "E-posta",
    whatsapp: "WhatsApp",
    location: "Çalışma alanı",
    locationValue: site.locationLabel,
    pending: "Yakında eklenecek",
  },
  form: {
    title: "Ön gözlem / teklif talebi",
    intro: "Bilgileriniz sitede saklanmaz; yalnızca göndereceğiniz mesaj hazırlanır.",
    name: "Ad-Soyad / Firma",
    service: "İlgilenilen hizmet",
    serviceOther: "Emin değilim / birden fazla",
    website: "Web sitesi",
    optional: "opsiyonel",
    note: "Kısa not",
    notePlaceholder: "Ürününüz, hedef pazarınız ya da aklınızdaki iş",
    contact: "Telefon veya e-posta",
    errorName: "Adınızı veya firma adınızı yazın.",
    errorContact: "Size dönebilmemiz için geçerli bir telefon numarası veya e-posta yazın.",
    submit: "Mesajı Hazırla",
    close: "Kapat",
    reviewTitle: "Mesajınız hazır, henüz gönderilmedi",
    reviewText: "Kontrol edin, sonra aşağıdaki kanallardan biriyle kendiniz gönderin.",
    reviewTextCopy: "Doğrudan gönderim kanalı henüz açık değil. Talep metnini kopyalayıp saklayabilirsiniz.",
    sendWhatsapp: "WhatsApp'ta Aç",
    sendEmail: "E-posta Taslağı Aç",
    copy: "Metni Kopyala",
    copied: "Kopyalandı",
    copyFailed: "Kopyalanamadı. Metni seçip elle kopyalayın.",
    edit: "Düzenle",
    subject: "Ön gözlem / teklif talebi",
    greeting: "Merhaba, SyntArt Studio'dan ön gözlem / teklif istiyorum.",
  },
  footer: {
    location: "İzmir · Çevrim içi / Türkiye geneli",
    legalNav: "Yasal sayfalar",
    kvkk: "KVKK Aydınlatma Metni",
    privacy: "Gizlilik Politikası",
  },
};

export type Dictionary = typeof tr;
