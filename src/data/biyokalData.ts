import { FlagshipProject, JapanStop, NavItem, PastWorkItem, PlanGroup } from '../types';

/**
 * BiyoKal Merkezi Veri Dosyası
 *
 * NOT: Bu sitede kullanıcıların veya ziyaretçilerin yeni proje eklemesine izin veren
 * herhangi bir form, input, buton veya arayüz bulunmaz. Tüm içerik güncellemeleri
 * doğrudan bu dosya üzerinden manuel olarak yapılır.
 *
 * GİZLİLİK VE İÇERİK KURALLARI:
 * - Kulüp danışman öğretmeni bilgisi eklenmez.
 * - Paylaşılan plan tablosu ve Japonya afişindeki kişi isimleri ve iletişim numaraları
 *   sitede kesinlikle kullanılmaz.
 * - Japonya rotası dışındaki tüm faaliyetlerin varsayılan konumu Kadıköy Anadolu Lisesi'dir.
 */

export const SITE_META = {
  clubName: 'BiyoKal',
  fullName: 'Kadıköy Anadolu Lisesi Biyoloji Kulübü',
  school: 'Kadıköy Anadolu Lisesi',
  instagramHandle: '@biyokal',
  instagramUrl: 'https://www.instagram.com/biyokal/',
  bioDedektifUrl: 'https://biyokal.github.io/biodedektif/',
  defaultLocation: 'Kadıköy Anadolu Lisesi',
  academicYear: '2026–2027',
};

/**
 * seerave.org üst menü barı ile birebir aynı sıra ve mantık.
 * Ventures yerinde "Zirve" yer alır ve ayrı Zirve bilgilendirme sayfasını açar.
 */
export const TOP_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Ana Sayfa' },
  { id: 'projects', label: 'Projeler' },
  { id: 'about', label: 'Hakkımızda' },
  { id: 'latest', label: 'Güncel' },
  { id: 'contact', label: 'İletişim' },
  { id: 'zirve', label: 'Zirve', isFeatured: true },
];

export const HERO_SPECIMENS = [
  {
    id: 'specimen-01',
    index: '01',
    label: 'BOTANİK DOKU',
    caption: 'İmleci yaprak yüzeyi üzerinde gezdirdiğinde altındaki hücresel mikroskopi katmanı görünür.',
    baseImage: './images/hero-botanical-macro.jpg',
    revealImage: './images/hero-botanical-micro.jpg',
    metaRight: 'Makro → Mikroskobik Kesit',
  },
  {
    id: 'specimen-02',
    index: '02',
    label: 'HERBARYUM & SERGİ',
    caption: 'EthnoHerba ortak çalışmasında preparat incelemeleri ve 24 Aralık sergisi için hazırlıklar sürüyor.',
    baseImage: './images/lab-microscopy.jpg',
    revealImage: './images/hero-botanical-micro.jpg',
    metaRight: 'EthnoHerba • 24 Aralık',
  },
  {
    id: 'specimen-03',
    index: '03',
    label: 'SAHA & EKOLOJİ',
    caption: 'Kadıköy Anadolu Lisesi laboratuvarlarından botanik bahçelerine ve doğa gözlem rotalarına.',
    baseImage: './images/botanic-garden.jpg',
    revealImage: './images/field-fungi-forest.jpg',
    metaRight: 'Kadıköy Anadolu Lisesi',
  },
];

export const HOME_OVERVIEW_ITEMS = [
  {
    value: '3',
    label: 'Ana Bilimsel Proje',
    detail: 'Zirve, Japonya ve EthnoHerba',
  },
  {
    value: '23',
    label: 'Planlı Alt Faaliyet',
    detail: '4 ana çalışma başlığında',
  },
  {
    value: '5–18 Mart',
    label: 'Japonya Aşaması',
    detail: 'Seul • Sapporo • Kyoto • Tokyo (2027)',
  },
  {
    value: '24 Aralık',
    label: 'EthnoHerba Sergisi',
    detail: 'Kadıköy Anadolu Lisesi',
  },
];

export const MARQUEE_TOPICS = [
  'Biyoloji Zirvesi',
  'Case Tartışmaları',
  'Türkiye–Japonya Ortak Bilim Projesi',
  'Ritsumeikan Keisho',
  'EthnoHerba Sergisi • 24 Aralık',
  'Mikroskobik Preparat İncelemeleri',
  'Tıbbi Aromatik Bitkiler',
  'Bilim Şenliği',
  'BiyoDedektif',
  'BioAI Üniversite Paneli',
  'Kadıköy Anadolu Lisesi',
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'zirve',
    index: '01',
    title: 'Biyoloji Zirvesi',
    subtitle: 'Vaka Tartışmaları ve Uygulamalı Deney Oturumları',
    dateLabel: 'Yaklaşan Büyük Proje',
    status: 'Hazırlık Aşamasında',
    location: 'Kadıköy Anadolu Lisesi',
    summary:
      'BiyoKal’ın bu dönemki en kapsamlı organizasyonu: seçilmiş biyoloji konularında derinlemesine oturumlar, gerçek yaşam senaryoları üzerinden case (vaka) tartışmaları ve oturum aralarında katılımcıların doğrudan gözlem yapabileceği deneyler.',
    image: './images/zirve-lab.jpg',
    imageAlt: 'Kadıköy Anadolu Lisesi Biyoloji Zirvesi laboratuvar masası ve mikroskop',
    tags: ['Case Tartışması', 'Deney Araları', 'Konu Oturumları'],
    cursorMode: 'zirve',
    cursorLabel: 'Zirve',
  },
  {
    id: 'japonya',
    index: '02',
    title: 'Japonya',
    subtitle: 'Türkiye – Japonya Uluslararası Ortak Bilim Projesi',
    dateLabel: '5 – 18 Mart 2027',
    status: 'Türkiye Aşaması Tamamlandı',
    location: 'Seul • Sapporo • Kyoto • Tokyo',
    summary:
      'Japon öğrencilerin Türkiye’de ağırlanması ve ortak etkinliklerin gerçekleştirildiği Türkiye aşaması tamamlandı. Şimdi Türk öğrenciler 5 – 18 Mart 2027 tarihleri arasında Japonya’ya giderek Ritsumeikan Keisho öğrencileriyle 7 günlük ortak bilim projesine ve kültürel keşif programına katılacak.',
    image: './images/japonya-botanical.jpg',
    imageAlt: 'Japonya botanik bahçesi ve orman dokulu geleneksel geçit',
    tags: ['Ritsumeikan Keisho', '7 Günlük Lab', 'Kültürel Keşif'],
    cursorMode: 'card',
    cursorLabel: 'İncele',
    externalGameUrl: SITE_META.bioDedektifUrl,
    externalGameLabel: 'BiyoDedektif Oyununu Aç',
    externalGameNote:
      'Bu dedektiflik oyunu Japonya projesi için hazırlanmıştır; biyolojik çıkarım ve etkileşimli öğrenme amacıyla farklı etkinlik ve alanlarda da kullanılmakta ve kullanılmaya devam edecektir.',
  },
  {
    id: 'ethnoherba',
    index: '03',
    title: 'EthnoHerba',
    subtitle: 'Mikroskobik Bitki İncelemeleri ve Ortak Sergi',
    dateLabel: 'Sergi: 24 Aralık',
    status: 'Aktif Çalışma',
    location: 'Kadıköy Anadolu Lisesi',
    summary:
      'EthnoHerba ile birlikte yürütülen ortak çalışmada mikroskobik işlemler, preparat hazırlama ve incelemeleri ile bitkiler üzerine uygulamalı gözlemler gerçekleştiriliyor. Süreçte üretilen çalışmalar 24 Aralık’ta Kadıköy Anadolu Lisesi’nde sergilenecek.',
    image: './images/lab-microscopy.jpg',
    imageAlt: 'EthnoHerba çalışması için mikroskop altında bitki preparat incelemesi',
    tags: ['Mikroskobik İşlemler', 'Preparat İncelemesi', '24 Aralık Sergisi'],
    cursorMode: 'botanical',
    cursorLabel: 'Bitki İncele',
  },
];

export const ZIRVE_CONTENT = {
  eyebrow: 'BiyoKal Özel Proje — Kadıköy Anadolu Lisesi',
  title: 'Zirve',
  lead: 'BiyoKal’ın planladığı en kapsamlı bilimsel buluşma olan Biyoloji Zirvesi; seçilmiş biyoloji başlıklarını, gerçek vaka (case) tartışmalarını ve oturum aralarında gerçekleştirilen uygulamalı deneyleri tek bir gün içinde buluşturuyor.',
  location: 'Kadıköy Anadolu Lisesi',
  status: 'Yaklaşan Büyük Proje • Ön Çalışmalar Sürüyor',
  heroImage: './images/zirve-lab.jpg',
  secondaryImage: './images/science-fair-bench.jpg',
  pillars: [
    {
      index: '01',
      title: 'Tematik Konu Oturumları',
      body: 'Güncel biyoloji disiplinleri çerçevesinde belirlenen konu başlıkları, yapılandırılmış sunumlar ve öğrenciler arası soru-cevap akışıyla ele alınır.',
    },
    {
      index: '02',
      title: 'Case (Vaka) Tartışmaları',
      body: 'Katılımcılar tek yönlü dinleyici olmak yerine gerçek bilimsel vakaları analiz eder, hipotez kurar, kanıtları değerlendirir ve ortak çözüm önerileri geliştirir.',
    },
    {
      index: '03',
      title: 'Oturum Aralarında Deneyler',
      body: 'Teorik tartışmaların arasında doğrudan laboratuvar pratiğine geçilir; mikroskobik gözlem ve kısa deney istasyonlarıyla tartışılan konular somutlaşır.',
    },
  ],
  flowSteps: [
    {
      phase: 'Aşama 01',
      title: 'Ön Çalışma ve Hazırlık',
      description: 'Zirve kapsamında işlenecek mikroskobik bitki çalışmaları ve deney protokollerinin öğrenci ekipleri tarafından hazırlanması.',
    },
    {
      phase: 'Aşama 02',
      title: 'Konu ve Case Oturumları',
      description: 'Belirlenen biyoloji başlıklarının açılış oturumlarıyla çerçevelenmesi ve gruplar halinde vaka (case) tartışmalarının yürütülmesi.',
    },
    {
      phase: 'Aşama 03',
      title: 'Ara Deney İstasyonları',
      description: 'Oturum aralarında uygulamalı deneylerin ve gözlem etkinliklerinin Kadıköy Anadolu Lisesi’nde katılımcılara sunulması.',
    },
    {
      phase: 'Aşama 04',
      title: 'Değerlendirme ve Paylaşım',
      description: 'Vaka çıktılarının bir araya getirilmesi, bilimsel çıkarımların paylaşılması ve gelecek dönem çalışmalarına aktarılması.',
    },
  ],
  note: 'Biyoloji Zirvesi’nin tüm oturumları ve ara deneyleri Kadıköy Anadolu Lisesi bünyesinde gerçekleştirilecektir. Güncel takvim duyuruları @biyokal üzerinden paylaşılır.',
};

export const JAPAN_STOPS: JapanStop[] = [
  {
    id: 'seul',
    city: 'Seul',
    jpLabel: 'ソウル',
    dates: '5 – 7 Mart',
    nights: '2 gece',
    summary: 'Güney Kore durağında tarihi mekanlar, geleneksel kültür, yerel mutfak ve modern şehir yaşamına odaklanan başlangıç keşfi.',
  },
  {
    id: 'sapporo',
    city: 'Sapporo',
    jpLabel: '札幌',
    dates: '7 – 13 Mart',
    nights: '6 gece',
    summary: 'Programın bilimsel merkezi: Ritsumeikan Keisho öğrencileriyle ortak bilim projesi, laboratuvar çalışmaları, deney tasarımı, veri analizi ve sunum süreci.',
  },
  {
    id: 'kyoto',
    city: 'Kyoto',
    jpLabel: '京都',
    dates: '13 – 15 Mart',
    nights: '2 gece',
    summary: 'Japonya’nın tarihi dokusu, geleneksel sanatları, bahçe ve mimari kültürü üzerine gözlem ve kültürel keşif.',
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    jpLabel: '東京',
    dates: '15 – 17 Mart',
    nights: '2 gece',
    summary: 'Modern şehir yaşamı, bilim ve kültür duraklarıyla programın kapanış etabı; 18 Mart tarihinde dönüş yolculuğu.',
  },
];

export const JAPONYA_CONTENT = {
  eyebrow: 'Uluslararası Ortak Bilim Projesi',
  title: 'Japonya',
  subtitle: 'Türkiye – Japonya Uluslararası Ortak Bilim Projesi',
  dateRange: '5 – 18 Mart 2027',
  partnerSchool: 'Ritsumeikan Keisho',
  heroImage: './images/japonya-botanical.jpg',
  phaseSummary: {
    completedTitle: 'Tamamlanan Aşama — Türkiye Ayağı',
    completedBody:
      'Japon öğrencilerin Türkiye’de ağırlanması, şehir ve okul gezilerinin yürütülmesi ve ortak etkinliklerin gerçekleştirildiği Türkiye aşaması başarıyla tamamlandı.',
    upcomingTitle: 'Yaklaşan Aşama — Japonya Gezisi (5 – 18 Mart 2027)',
    upcomingBody:
      'Şimdi Türk öğrenciler Japonya’ya giderek gezi ve bilimsel etkinliklere katılacak; laboratuvar ortamında uluslararası akranlarıyla birlikte veri üretip sunum yapacak.',
  },
  scientificProgram: {
    title: '7 Günlük Ortak Bilim Projesi',
    description:
      'Ritsumeikan Keisho öğrencileriyle birlikte yürütülen 7 günlük ortak bilim projesi kapsamında öğrenciler laboratuvar çalışmaları gerçekleştirir, deney tasarlar, veri analizi yapar ve elde ettikleri bulguları bilimsel bir sunumla paylaşır.',
    highlights: [
      'Ritsumeikan Keisho öğrencileriyle 7 günlük ortak çalışma',
      'Laboratuvar ortamında uygulamalı çalışmalar',
      'Deney tasarımı ve kontrol değişkenlerinin kurulması',
      'Veri analizi, bulgu yorumlama ve bilimsel sunum',
    ],
  },
  culturalProgram: {
    title: 'Kültürel Keşif',
    description:
      'Güney Kore ve Japonya’nın tarihi mekanları, geleneksel sanatları, mutfakları ve modern şehir yaşamı rota boyunca deneyimlenir.',
  },
  gameInfo: {
    title: 'BiyoDedektif — Proje İçin Geliştirilen Etkileşimli Oyun',
    body: 'Türkiye – Japonya projesi için geliştirilen BiyoDedektif oyunu, biyolojik ipuçlarını bir araya getirerek vaka çözmeye dayalı bir dedektiflik deneyimidir. Japonya projesi kapsamında tasarlanmış olsa da kulübün farklı etkinlik ve alanlarında da kullanılmakta ve kullanılmaya devam edecektir.',
    url: SITE_META.bioDedektifUrl,
    ctaLabel: 'BiyoDedektif’i Aç',
  },
};

export const ETHNOHERBA_CONTENT = {
  eyebrow: 'Ortak Botanik ve Mikroskopi Çalışması',
  title: 'EthnoHerba',
  exhibitionDate: '24 Aralık',
  location: 'Kadıköy Anadolu Lisesi',
  lead: 'EthnoHerba ile yürütülen ortak çalışmada bitki dokuları yakından inceleniyor; mikroskobik işlemler, preparat hazırlama ve gözlem pratikleri üzerinden bilimsel bir sergi ortaya konuyor.',
  heroImage: './images/lab-microscopy.jpg',
  secondaryImage: './images/hero-botanical-micro.jpg',
  tertiaryImage: './images/hero-botanical-macro.jpg',
  focusAreas: [
    {
      index: '01',
      title: 'Mikroskobik İşlemler',
      body: 'Bitki örneklerinden kesit alma, ışık mikroskobu altında odaklama ve hücresel yapıların sistemli olarak incelenmesi.',
    },
    {
      index: '02',
      title: 'Preparat İncelemeleri',
      body: 'Lam–lamel hazırlama, dokuların karşılaştırmalı gözlemlenmesi ve farklı bitki örneklerinin ayırt edici özelliklerinin kayıt altına alınması.',
    },
    {
      index: '03',
      title: 'Bitkiler Üzerine Çalışmalar',
      body: 'Tıbbi ve etnobotanik açıdan değer taşıyan bitkilerin morfolojik yapıları, kullanım bağlamları ve sergiye hazır görsel belgeleri üzerine çalışmalar.',
    },
  ],
  exhibitionNote:
    'Ortak çalışma kapsamında elde edilen preparat gözlemleri ve bitki materyalleri 24 Aralık tarihinde Kadıköy Anadolu Lisesi’nde düzenlenecek sergide ziyaretçilerle buluşacak.',
};

export const PLAN_GROUPS: PlanGroup[] = [
  {
    id: 'tibbi-aromatik-bitkiler',
    index: '01',
    category: 'Tıbbi Aromatik Bitkiler',
    summary:
      'Nörolojik odaklı bilimsel sunumdan 4 haftalık atölyelere, yayın materyallerinden sergiye ve İl/İlçe MEM katılımlı büyük konferansa uzanan çok aşamalı botanik programı.',
    image: './images/hero-botanical-macro.jpg',
    imageAlt: 'Tıbbi ve aromatik yaprak dokuları, eğrelti otu ve okaliptüs',
    location: 'Kadıköy Anadolu Lisesi',
    items: [
      {
        id: 'tab-1',
        title: 'Bilimsel Sunum (Nörolojik)',
        description: 'Nörolojik odaklı bilimsel sunum hazırlanması ve sunulması.',
      },
      {
        id: 'tab-2',
        title: 'Dijital Plan',
        description: 'Süreç ve organizasyona dair dijital planlamanın yapılması.',
      },
      {
        id: 'tab-3',
        title: 'Atölye Çalışmaları',
        description: '4 haftalık süreç halinde yürütülecek atölye çalışmaları.',
      },
      {
        id: 'tab-4',
        title: 'Pano, Poster ve Dergi İşleri',
        description: 'Görsel ve yazılı tanıtım materyallerinin (pano, poster, dergi işleri) tasarlanıp hazırlanması.',
      },
      {
        id: 'tab-5',
        title: 'Sergi',
        description: 'Elde edilen ürünlerin ve çalışmaların sergilenmesi.',
      },
      {
        id: 'tab-6',
        title: 'Genel Derleme ve Sunum',
        description: 'Tüm yapılanların toplanarak kapsamlı bir sunum haline getirilmesi.',
      },
      {
        id: 'tab-7',
        title: 'Büyük Konferans',
        description: 'Süreç çıktılarının geniş katılımlı bir konferansta paylaşılması.',
        note: 'İl/İlçe Milli Eğitim Müdürlüğü (MEM) katılım sağlayacaktır.',
      },
    ],
  },
  {
    id: 'bilim-senligi',
    index: '02',
    category: 'Bilim Şenliği',
    summary:
      'Mikroskop stantlarından kardiyoloji, biyokimya, nöroloji ve biyofizik gösterimlerine; interaktif biyoloji oyunundan panel ve konferanslara kadar geniş yelpazeli şenlik içeriği.',
    image: './images/science-fair-bench.jpg',
    imageAlt: 'Bilim şenliği için hazırlanan deney tüpleri, klorofil özütü ve cam laboratuvar malzemeleri',
    location: 'Kadıköy Anadolu Lisesi',
    items: [
      {
        id: 'bs-1',
        title: 'Mikroskop Çalışmaları',
        description: 'Mikroskop stant ve gözlem faaliyetleri.',
      },
      {
        id: 'bs-2',
        title: 'Kardiyoloji Çalışması',
        description: 'Kardiyoloji alanı ile ilgili gösterim ve bilgilendirme.',
      },
      {
        id: 'bs-3',
        title: 'Konferans Organizasyonu',
        description: 'Bilim Şenliği kapsamında konferans sunumu.',
      },
      {
        id: 'bs-4',
        title: 'Biyokimya Standı / Çalışması',
        description: 'Biyokimya konularına dair deney ve içerikler.',
      },
      {
        id: 'bs-5',
        title: 'Nöroloji Standı / Çalışması',
        description: 'Nöroloji alanı gösterimi ve sunumu.',
      },
      {
        id: 'bs-6',
        title: 'Oyun Tasarımı / Etkinliği',
        description: 'Şenlik ziyaretçileri için interaktif biyoloji oyunu.',
      },
      {
        id: 'bs-7',
        title: 'Panel Organizasyonu',
        description: 'Belirlenen konularda panel oturumu yürütülmesi.',
      },
      {
        id: 'bs-8',
        title: 'Biyofizik Çalışması',
        description: 'Biyofizik deney ve sunum hazırlığı.',
      },
    ],
  },
  {
    id: 'geziler',
    index: '03',
    category: 'Geziler',
    summary:
      'Sınıf ve laboratuvar duvarlarının ötesinde bitki türleri, mantar ekosistemleri ve kültürel bilim mirasını yerinde incelemeye odaklanan saha gezileri.',
    image: './images/field-fungi-forest.jpg',
    imageAlt: 'Orman zemininde yosun ve yabani mantar gözlemi',
    location: 'Saha Çalışması — İstanbul (BiyoKal / Kadıköy Anadolu Lisesi)',
    items: [
      {
        id: 'gz-1',
        title: 'Saint Joseph Gezisi',
        description: 'Kültürel ve bilimsel saha gezisi.',
      },
      {
        id: 'gz-2',
        title: 'Botanik Bahçesi Gezisi',
        description: 'Bitki türlerini inceleme ve gözlem gezisi.',
      },
      {
        id: 'gz-3',
        title: 'Mantar Gezisi',
        description: 'Doğada mantar gözlemi ve saha çalışması.',
      },
    ],
  },
  {
    id: 'ayri-ozel-calismalar',
    index: '04',
    category: 'Ayrı / Özel Çalışmalar',
    summary:
      'Sertifikasyon, ilk yardım eğitimi, enzimatik dönüşüm laboratuvar araştırması, özel danışmanlıklı proje süreci ve BioAI odaklı üniversite paneli.',
    image: './images/lab-microscopy.jpg',
    imageAlt: 'Özel laboratuvar ve mikroskopi çalışması',
    location: 'Kadıköy Anadolu Lisesi',
    items: [
      {
        id: 'ao-1',
        title: 'Sertifikalar ve Grup Süreci',
        description: 'Sertifika takipleri ve grup sürecinin koordinasyonu.',
      },
      {
        id: 'ao-2',
        title: 'İlk Yardım Sertifikası Programı',
        description: 'Kulüp üyeleri için ilk yardım eğitimi ve sertifikasyonu.',
      },
      {
        id: 'ao-3',
        title: 'Enzimatik Dönüşüm Proje Çalışması',
        description: 'Laboratuvar ortamında enzimatik dönüşüm proje çalışması.',
      },
      {
        id: 'ao-4',
        title: 'Özel Danışmanlıklı Proje Çalışması',
        description: 'Özel danışmanlıkla yürütülecek proje çalışması.',
      },
      {
        id: 'ao-5',
        title: 'Üniversite Paneli (BioAI)',
        description: 'Biyoloji ve Yapay Zeka (BioAI) odaklı üniversite paneli.',
      },
    ],
  },
];

export const PAST_WORKS: PastWorkItem[] = [
  {
    id: 'erdem-oner-soylesisi',
    index: '01',
    title: 'Erdem Öner Söyleşisi — “Gıda Güvenliği ve Sağlık”',
    category: 'Söyleşi',
    dateLabel: '16.12.2026 Çarşamba • Saat 11.00',
    location: 'Okul Konferans Salonu (Kadıköy Anadolu Lisesi)',
    summary:
      'Gıda Mühendisi ve Gıda Güvenliği Uzmanı (sosyal medyada 571 bin takipçisi bulunan) Erdem Öner’i BiyoKal olarak okulumuzda ağırladık.',
    details: [
      'Konu: Gıda Güvenliği ve Sağlık',
      'Konuk: Erdem Öner — Gıda Mühendisi ve Gıda Güvenliği Uzmanı (571 bin takipçi)',
      'Tarih & Saat: 16.12.2026 Çarşamba, saat 11.00',
      'Mekân: Okul Konferans Salonu, Kadıköy Anadolu Lisesi',
    ],
    image: './images/botanic-garden.jpg',
    imageAlt: 'Gıda güvenliği ve doğal bitki ekosistemini temsil eden sera görünümü',
    highlight: true,
  },
  {
    id: 'gecen-yil-bilim-senligi',
    index: '02',
    title: 'Geçen Yıl Bilim Şenliği',
    category: 'Bilim Şenliği',
    dateLabel: 'Önceki Dönem',
    location: 'Kadıköy Anadolu Lisesi',
    summary:
      'Deneylerin, mikroskop incelemelerinin, kan grubu bulma uygulamalarının ve fizik deneylerinin gerçekleştirildiği okul şenliği; çalışmalara ait fotoğraflar kulüp arşivinde yer alıyor.',
    details: [
      'Uygulamalı deney stantları ve gösterimler',
      'Mikroskop incelemeleri',
      'Kan grubu bulma uygulaması',
      'Fizik deneyleri ve öğrenci katılımı',
      'Etkinliğe ait fotoğraflar arşivde bulunuyor',
    ],
    image: './images/science-fair-bench.jpg',
    imageAlt: 'Bilim şenliği laboratuvar deney ekipmanları',
  },
  {
    id: 'turkiye-japonya-turkiye-asamasi',
    index: '03',
    title: 'Türkiye – Japonya Projesi (Türkiye Aşaması)',
    category: 'Uluslararası Proje',
    dateLabel: 'Tamamlandı',
    location: 'Kadıköy Anadolu Lisesi / İstanbul',
    summary:
      'Ortak bilim projesinin ilk ayağında Japon öğrenciler Türkiye’de ağırlandı; okul ve şehir gezileri ile ortak etkinlikler tamamlandı.',
    details: [
      'Japon konuk öğrencilerin Türkiye’de ağırlanması',
      'Ortak gezi, tanıtım ve bilim etkinlikleri',
      'Sıradaki aşama: 5 – 18 Mart 2027 Japonya gezisi',
    ],
    image: './images/japonya-botanical.jpg',
    imageAlt: 'Türkiye ve Japonya ortak projesi botanik görsel',
  },
  {
    id: 'biyodedektif-oyunu',
    index: '04',
    title: 'BiyoDedektif Oyunu',
    category: 'Dijital & Etkileşimli Çalışma',
    dateLabel: 'Yayında',
    location: 'Çevrimiçi / Etkinlik Alanları',
    summary:
      'Japonya projesi için geliştirilen interaktif dedektiflik oyunu; üretim süreci ve test çalışmaları gerçekleştirildi ve farklı alanlarda da kullanıldı / kullanılmaya devam edecek.',
    details: [
      'Türkiye – Japonya projesi için tasarlandı',
      'Oyunlaştırma ve biyolojik çıkarım temelli senaryolar',
      'Farklı etkinlik ve eğitim alanlarında da kullanılabilir yapıda',
    ],
    image: './images/hero-botanical-micro.jpg',
    imageAlt: 'Hücresel mikroskopi dokusu ve BiyoDedektif temsili görsel',
    externalUrl: SITE_META.bioDedektifUrl,
    externalLabel: 'Oyuna Git',
  },
  {
    id: 'ethnoherba-zirve-on-calisma',
    index: '05',
    title: 'EthnoHerba ve Zirve Ön Çalışmaları',
    category: 'Laboratuvar Hazırlığı',
    dateLabel: 'Devam Eden Süreç',
    location: 'Kadıköy Anadolu Lisesi',
    summary:
      '24 Aralık EthnoHerba sergisi ve yaklaşan Biyoloji Zirvesi öncesinde mikroskobik bitki çalışmaları ve hazırlık denemeleri gerçekleştirildi.',
    details: [
      'Mikroskobik bitki kesit ve preparat çalışmaları',
      'Sergi ve Zirve ara deneylerinin ön denemeleri',
    ],
    image: './images/lab-microscopy.jpg',
    imageAlt: 'Mikroskop objektifi altında bitki preparatı incelemesi',
  },
];

export const ABOUT_CONTENT = {
  eyebrow: 'Kadıköy Anadolu Lisesi Biyoloji Kulübü',
  title: 'Öğrencilerin yürüttüğü, deneyle ve gözlemle yaşayan bir biyoloji kulübü.',
  heroImage: './images/botanic-garden.jpg',
  paragraphs: [
    'BiyoKal, Kadıköy Anadolu Lisesi bünyesinde faaliyet gösteren bir biyoloji kulübüdür. Bir süredir sakin seyreden kulüp çalışmalarını yeniden aktif hale getirerek yalnızca teori okuyan değil; laboratuvarda preparat hazırlayan, mikroskop başında gözlem yapan, sahaya çıkan ve öğrendiklerini okul ortamında paylaşan üretken bir yapı kurduk.',
    'Bugün elimizde halihazırda devam eden, takvimi belirlenmiş ve çok yönlü projeler bulunuyor. EthnoHerba ile yürüttüğümüz mikroskobik bitki incelemeleri 24 Aralık’taki sergiye doğru ilerliyor; Türkiye–Japonya Uluslararası Ortak Bilim Projesi’nin Türkiye aşaması tamamlandığı için çalışmalarımız 5–18 Mart 2027 Japonya etabına odaklanıyor. Aynı zamanda vaka (case) tartışmaları ve oturum arası deneyleriyle Biyoloji Zirvesi, Tıbbi Aromatik Bitkiler süreci, Bilim Şenliği hazırlıkları ve doğa gözlem gezileri birbirini besliyor.',
    'BiyoKal’ın en belirgin özelliği çalışma biçimidir: tüm bu organizasyonlar, araştırmalar, deney hazırlıkları, sunumlar ve dijital araçlar (Japonya projesi için geliştirilen ve farklı alanlarda da kullanılan BiyoDedektif oyunu gibi) öğrenciler tarafından, öğretmenlerin desteğiyle yürütülmektedir. Sorumluluk alarak üretmek, deney hatasından öğrenmek ve bilimsel bilgiyi anlaşılır hale getirmek kulübümüzün günlük pratiğinin merkezinde yer alır.',
    'Yeniden aktifleştiğimiz bu dönemde geçmiş çalışmalarımız bilinçli ve derli toplu bir temel oluşturuyor; 16 Aralık 2026 tarihli Erdem Öner söyleşisinden geçen yılın Bilim Şenliği’ne ve tamamlanan Türkiye–Japonya Türkiye ayağına kadar her adım, önümüzdeki dönem yapacağımız daha kapsamlı projelerin zeminini güçlendiriyor.',
  ],
  principles: [
    {
      index: '01',
      title: 'Öğrenci Üretimi, Öğretmen Desteği',
      body: 'Projelerin planlanması, deney hazırlıkları ve sunumlar öğrenciler tarafından yürütülür; süreç boyunca öğretmenlerin desteğiyle bilimsel tutarlılık korunur.',
    },
    {
      index: '02',
      title: 'Gözlem ve Uygulama',
      body: 'Mikroskopi, preparat incelemeleri, biyokimya ve biyofizik deneyleri ile doğa gözlem gezileri, ders kitaplarındaki bilginin sahada karşılığını görmemizi sağlar.',
    },
    {
      index: '03',
      title: 'Süreklilik ve Paylaşım',
      body: 'Sergiler, söyleşiler, vaka tartışmalı Zirve ve BiyoDedektif gibi etkileşimli materyaller aracılığıyla üretilen her çalışma okul topluluğuyla paylaşılır.',
    },
  ],
};

export const CONTACT_CONTENT = {
  eyebrow: 'İletişim & Konum',
  title: 'BiyoKal ile bağlantı kurun.',
  subtitle:
    'Duyurular, etkinlik fotoğrafları, yaklaşan oturumlar ve sergi takvimleri için Instagram hesabımızı takip edebilirsiniz.',
  instagramHandle: SITE_META.instagramHandle,
  instagramUrl: SITE_META.instagramUrl,
  locationTitle: 'Varsayılan Etkinlik Konumu',
  locationBody:
    'Türkiye – Japonya Uluslararası Ortak Bilim Projesi rotası (Seul, Sapporo, Kyoto, Tokyo) dışında gerçekleştirilen tüm BiyoKal projeleri, deneyleri, söyleşileri ve sergileri Kadıköy Anadolu Lisesi’nde yapılır.',
  locationNote:
    'Saha gezileri (Saint Joseph, Botanik Bahçesi, Mantar Gezisi) dışında ana merkezimiz Kadıköy Anadolu Lisesi’dir.',
  heroImage: './images/botanic-garden.jpg',
};
