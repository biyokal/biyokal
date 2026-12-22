import { FlagshipProject, JapanStop, Language, NavItem, PastWorkItem, PlanGroup, RouteId } from '../types';
import { SITE_META } from './biyokalData';

export interface HeroSpecimen {
  id: string;
  index: string;
  label: string;
  caption: string;
  baseImage: string;
  revealImage: string;
  metaRight: string;
}

export interface OverviewItem {
  value: string;
  label: string;
  detail: string;
}

export interface LocalizedSiteData {
  meta: {
    fullName: string;
    school: string;
    defaultLocation: string;
    academicYear: string;
  };
  routeTitles: Record<RouteId, string>;
  navItems: NavItem[];
  ui: {
    homeAriaLabel: string;
    navAriaLabel: string;
    mobileNavAriaLabel: string;
    menuOpenAria: string;
    menuCloseAria: string;
    specialPageBadge: string;
    zirveCursorLabel: string;
    langSwitcherAria: string;
    footer: {
      description: string;
      menuHeading: string;
      specialProjectsHeading: string;
      zirveLink: string;
      japonyaLink: string;
      ethnoherbaLink: string;
      gameBadge: string;
      gameLink: string;
      copyrightSuffix: string;
      locationFooter: string;
      japonyaCursorLabel: string;
      ethnoCursorLabel: string;
      playCursorLabel: string;
    };
    hero: {
      titleWords: string[];
      italicWordIndices: number[];
      description: string;
      zirveCta: string;
      projectsCta: string;
      cursorLabel: string;
    };
    manifesto: {
      eyebrow: string;
      quoteLead: string;
      quoteItalic: string;
      description: string;
      cta: string;
    };
    home: {
      zirveBadge: string;
      zirveEyebrow: string;
      zirveTitleMain: string;
      zirveTitleItalic: string;
      zirveCursorOpen: string;
      zirvePillFeature: string;
      zirveCta: string;
      zirveHintPrefix: string;
      zirveHintStrong: string;
      zirveHintSuffix: string;
      zirveImgAlt: string;
      featuredEyebrow: string;
      featuredTitleMain: string;
      featuredTitleItalic: string;
      viewAllProjects: string;
      japonyaCta: string;
      japonyaCursorDetail: string;
      japonyaImgCursor: string;
      ethnoCta: string;
      ethnoCursorOpen: string;
      ethnoImgCursor: string;
      playCursorLabel: string;
      latestEyebrow: string;
      latestTitleMain: string;
      latestTitleItalic: string;
      latestTitleEnd: string;
      viewAllLatest: string;
      featuredTalkBadge: string;
      pastWorksLabel: string;
      viewAllPastWorks: string;
      activitiesCountSuffix: string;
      openCursorLabel: string;
      followEyebrow: string;
      followTitleLead: string;
      contactPageBtn: string;
    };
    projects: {
      eyebrow: string;
      titleMain: string;
      titleItalic: string;
      titleEnd: string;
      subtitle: string;
      gameBoxTitle: string;
      openPageSuffix: string;
      otherHeadingEyebrow: string;
      otherHeadingMain: string;
      otherHeadingItalic: string;
      seeDetailsInLatest: string;
      subActivitiesSuffix: string;
      seeDetailsBtn: string;
      playCursorLabel: string;
    };
    about: {
      eyebrowPrefix: string;
      imgAlt: string;
      whoWeAre: string;
      sideTitleMain: string;
      sideTitleItalic: string;
      sideTitleEnd: string;
      sideNotePrefix: string;
      sideNoteSuffix: string;
      ctaEyebrow: string;
      ctaTitle: string;
      projectsBtn: string;
      latestBtn: string;
    };
    latest: {
      eyebrow: string;
      titleMain: string;
      titleItalic: string;
      titleEnd: string;
      subtitlePrefix: string;
      subtitleSuffix: string;
      filterAll: string;
      filterUpcoming: string;
      filterPast: string;
      upcomingEyebrow: string;
      upcomingTitleMain: string;
      upcomingTitleItalic: string;
      openSeparatePage: string;
      programEyebrow: string;
      programTitleMain: string;
      programTitleItalic: string;
      groupLabel: string;
      subActivityHeader: string;
      itemsCountSuffix: string;
      notePrefix: string;
      pastEyebrow: string;
      pastTitleMain: string;
      pastTitleItalic: string;
      openLinkFallback: string;
      playCursorLabel: string;
    };
    contact: {
      eyebrowPrefix: string;
      igLabel: string;
      igDescription: string;
      imgAlt: string;
      quickNavLabel: string;
    };
    basvuru: { eyebrow: string; formLanguageNote: string; cta: string };
    zirve: {
      backToProjects: string;
      heroImgAlt: string;
      titlePrefix: string;
      conceptEyebrow: string;
      conceptTitleMain: string;
      conceptTitleItalic: string;
      conceptTitleEnd: string;
      secondaryImgAlt: string;
      locationAndNoticeLabel: string;
      flowEyebrow: string;
      flowTitleMain: string;
      flowTitleItalic: string;
      otherProjectsEyebrow: string;
      otherProjectsTitle: string;
      japonyaBtn: string;
      ethnoBtn: string;
      ethnoCursorLabel: string;
    };
    japonya: {
      backToProjects: string;
      heroImgAlt: string;
      completedBadge: string;
      nextPhaseBadge: string;
      routeEyebrow: string;
      routeTitleItalic: string;
      stopLabel: string;
      scientificCenterBadge: string;
      scientificProgramEyebrow: string;
      culturalQuote: string;
      gameEyebrow: string;
      playCursorLabel: string;
    };
    ethnoherba: {
      backToProjects: string;
      heroImgAlt: string;
      exhibitionBadgePrefix: string;
      contentEyebrow: string;
      contentTitleMain: string;
      contentTitleItalic: string;
      img1Alt: string;
      img1Cursor: string;
      img2Alt: string;
      img2Cursor: string;
      dateLocationEyebrow: string;
      goToLatest: string;
    };
  };
  heroSpecimens: HeroSpecimen[];
  homeOverviewItems: OverviewItem[];
  marqueeTopics: string[];
  flagshipProjects: FlagshipProject[];
  zirveContent: {
    eyebrow: string;
    title: string;
    lead: string;
    location: string;
    status: string;
    heroImage: string;
    secondaryImage: string;
    pillars: { index: string; title: string; body: string }[];
    flowSteps: { phase: string; title: string; description: string }[];
    note: string;
  };
  japanStops: JapanStop[];
  japonyaContent: {
    eyebrow: string;
    title: string;
    subtitle: string;
    dateRange: string;
    partnerSchool: string;
    heroImage: string;
    phaseSummary: {
      completedTitle: string;
      completedBody: string;
      upcomingTitle: string;
      upcomingBody: string;
    };
    scientificProgram: {
      title: string;
      description: string;
      highlights: string[];
    };
    culturalProgram: {
      title: string;
      description: string;
    };
    gameInfo: {
      title: string;
      body: string;
      url: string;
      ctaLabel: string;
    };
  };
  ethnoherbaContent: {
    eyebrow: string;
    title: string;
    exhibitionDate: string;
    location: string;
    lead: string;
    heroImage: string;
    secondaryImage: string;
    tertiaryImage: string;
    focusAreas: { index: string; title: string; body: string }[];
    exhibitionNote: string;
  };
  planGroups: PlanGroup[];
  pastWorks: PastWorkItem[];
  aboutContent: {
    eyebrow: string;
    title: string;
    heroImage: string;
    paragraphs: string[];
    principles: { index: string; title: string; body: string }[];
  };
  contactContent: {
    eyebrow: string;
    title: string;
    subtitle: string;
    instagramHandle: string;
    instagramUrl: string;
    locationTitle: string;
    locationBody: string;
    locationNote: string;
    heroImage: string;
  };
}

const TR_DATA: LocalizedSiteData = {
  meta: {
    fullName: 'Kadıköy Anadolu Lisesi Biyoloji Kulübü',
    school: 'Kadıköy Anadolu Lisesi',
    defaultLocation: 'Kadıköy Anadolu Lisesi',
    academicYear: '2026–2027',
  },
  routeTitles: {
    home: 'BiyoKal — Kadıköy Anadolu Lisesi Biyoloji Kulübü',
    projects: 'Projeler — BiyoKal',
    about: 'Hakkımızda — BiyoKal',
    latest: 'Güncel — BiyoKal',
    contact: 'İletişim — BiyoKal',
    zirve: 'Zirve — BiyoKal Bilim Zirvesi',
    japonya: 'Japonya — Türkiye–Japonya Ortak Bilim Projesi | BiyoKal',
    ethnoherba: 'EthnoHerba — 24 Aralık Sergisi | BiyoKal',
    basvuru: 'Başvuru — BiyoKal Bilim Zirvesi',
  },
  navItems: [
    { id: 'home', label: 'Ana Sayfa' },
    { id: 'projects', label: 'Projeler' },
    { id: 'about', label: 'Hakkımızda' },
    { id: 'latest', label: 'Güncel' },
    { id: 'contact', label: 'İletişim' },
    { id: 'basvuru', label: 'Başvuru' },
    { id: 'zirve', label: 'Zirve', isFeatured: true },
  ],
  ui: {
    homeAriaLabel: 'BiyoKal Ana Sayfa',
    navAriaLabel: 'Ana navigasyon',
    mobileNavAriaLabel: 'Mobil navigasyon',
    menuOpenAria: 'Menüyü aç',
    menuCloseAria: 'Menüyü kapat',
    specialPageBadge: 'Özel Sayfa',
    zirveCursorLabel: 'Zirve',
    langSwitcherAria: 'Dil seçimi',
    footer: {
      description:
        'Öğrenciler tarafından, öğretmenlerin desteğiyle yürütülen deneyler, mikroskobik bitki incelemeleri, vaka tartışmalı Bilim Zirvesi ve uluslararası ortak bilim projeleri.',
      menuHeading: 'Menü',
      specialProjectsHeading: 'Özel Proje Sayfaları',
      zirveLink: 'Zirve — Case Tartışmaları & Deneyler',
      japonyaLink: 'Japonya — 5–18 Mart 2027 Ortak Proje',
      ethnoherbaLink: 'EthnoHerba — 24 Aralık Sergisi',
      gameBadge: 'Oyun',
      gameLink: 'BiyoDedektif’e Git',
      copyrightSuffix: 'Kadıköy Anadolu Lisesi Biyoloji Kulübü',
      locationFooter: 'Japonya projesi rotası dışındaki tüm çalışmalar Kadıköy Anadolu Lisesi’nde yürütülür.',
      japonyaCursorLabel: 'Japonya',
      ethnoCursorLabel: '24 Aralık',
      playCursorLabel: 'Oyna',
    },
    hero: {
      titleWords: ['Bilimsel', 'merakı', 'gözlem', 've', 'deneyle', 'büyütüyoruz.'],
      italicWordIndices: [2, 4],
      description:
        'BiyoKal; öğrencilerin yürüttüğü, öğretmenlerin desteğiyle şekillenen araştırma projeleri, mikroskobik bitki incelemeleri, saha gezileri, Bilim Zirvesi ve uluslararası ortak bilim çalışmalarıyla Kadıköy Anadolu Lisesi’nde aktif olarak üretiyor.',
      zirveCta: 'Zirve’ye Özel Erişim',
      projectsCta: 'Projeleri İncele',
      cursorLabel: 'Mikroskop',
    },
    manifesto: {
      eyebrow: 'Çalışma Yaklaşımımız',
      quoteLead: '“BiyoKal’ı yeniden aktif hale getirirken tek bir ilkeye yaslandık: ',
      quoteItalic:
        'biyolojiyi yalnızca okumak değil, mikroskop başında görmek, vaka tartışmak ve sahada deneyimlemek.',
      description:
        'Tüm çalışmalar öğrenciler tarafından, öğretmenlerin desteğiyle Kadıköy Anadolu Lisesi’nde planlanıyor ve uygulanıyor.',
      cta: 'Hakkımızda Sayfasına Git',
    },
    home: {
      zirveBadge: 'Özel Erişim',
      zirveEyebrow: 'BiyoKal’ın Büyük Projesi',
      zirveTitleMain: 'Bilim',
      zirveTitleItalic: 'Zirvesi',
      zirveCursorOpen: 'Zirve’yi Aç',
      zirvePillFeature: 'Konu oturumları, case tartışmaları & ara deneyler',
      zirveCta: 'Zirve Sayfasını Aç',
      zirveHintPrefix: 'Üst menüdeki',
      zirveHintStrong: 'Zirve',
      zirveHintSuffix: 'sekmesinden de ulaşabilirsiniz.',
      zirveImgAlt: 'Bilim Zirvesi laboratuvar masası, mikroskop ve preslenmiş yaprak örnekleri',
      featuredEyebrow: 'Ayrı Bilgilendirme Sayfaları',
      featuredTitleMain: 'Öne çıkan',
      featuredTitleItalic: 'projelerimiz',
      viewAllProjects: 'Tüm Projeleri Gör',
      japonyaCta: 'Japonya Sayfasına Git',
      japonyaCursorDetail: 'Detay',
      japonyaImgCursor: 'Japonya',
      ethnoCta: 'EthnoHerba Sayfasına Git',
      ethnoCursorOpen: 'Aç',
      ethnoImgCursor: 'Bitki İncele',
      playCursorLabel: 'Oyna',
      latestEyebrow: 'Güncel — Akış ve Plan',
      latestTitleMain: 'Yaptıklarımız ve',
      latestTitleItalic: 'planlanan',
      latestTitleEnd: 'çalışmalar',
      viewAllLatest: 'Tüm Güncel Sayfasını Gör',
      featuredTalkBadge: 'Öne Çıkan Söyleşi',
      pastWorksLabel: 'Yaptıklarımız',
      viewAllPastWorks: 'Tüm geçmiş çalışmaları incele',
      activitiesCountSuffix: 'faaliyet',
      openCursorLabel: 'Aç',
      followEyebrow: 'Bizi Takip Edin',
      followTitleLead: 'Güncel duyurular ve etkinlik paylaşımları için',
      contactPageBtn: 'İletişim Sayfası',
    },
    projects: {
      eyebrow: 'Projeler — BiyoKal Çalışma Alanları',
      titleMain: 'Devam eden ve',
      titleItalic: 'planlanan',
      titleEnd: 'projelerimiz',
      subtitle:
        'Aşağıda BiyoKal’ın üç ana projesine ait ayrı bilgilendirme sayfalarına doğrudan ulaşabilirsiniz. Japonya projesi kapsamında geliştirilen etkileşimli BiyoDedektif oyunu ise doğrudan proje bölümünden açılabilir.',
      gameBoxTitle: 'BiyoDedektif Etkileşimli Oyun',
      openPageSuffix: 'Sayfasını Aç',
      otherHeadingEyebrow: 'Diğer Program Başlıkları',
      otherHeadingMain: 'Plan tablosundaki',
      otherHeadingItalic: 'faaliyet alanları',
      seeDetailsInLatest: 'Tüm ayrıntıları Güncel sayfasında incele',
      subActivitiesSuffix: 'alt faaliyet',
      seeDetailsBtn: 'Detayları Gör',
      playCursorLabel: 'Oyna',
    },
    about: {
      eyebrowPrefix: 'Hakkımızda',
      imgAlt: 'Tarihi cam botanik serası ve derin orman yeşili bitkiler',
      whoWeAre: 'Kim Olduğumuz',
      sideTitleMain: 'Yeniden aktif,',
      sideTitleItalic: 'öğrenci odaklı',
      sideTitleEnd: 'bir bilim topluluğu',
      sideNotePrefix: 'Tüm faaliyetler öğrenciler tarafından, öğretmenlerin desteğiyle',
      sideNoteSuffix: 'bünyesinde yürütülmektedir.',
      ctaEyebrow: 'Çalışmaları İnceleyin',
      ctaTitle: 'Yaptıklarımız ve gelecek dönem planlarımızın tamamı burada.',
      projectsBtn: 'Projeler',
      latestBtn: 'Güncel Akışı',
    },
    latest: {
      eyebrow: 'Güncel — Faaliyet Akışı ve Program',
      titleMain: 'Yaptıklarımız,',
      titleItalic: 'yapacaklarımız',
      titleEnd: 've projelerimiz',
      subtitlePrefix:
        'BiyoKal yeniden aktif hale getirildiği için geçmiş çalışmalarımız şimdilik derli toplu bir seçkiden oluşuyor. Japonya gezisi rotası dışındaki tüm faaliyetler',
      subtitleSuffix: '’nde yürütülür.',
      filterAll: 'Tümü',
      filterUpcoming: 'Yaklaşan / Planlanan',
      filterPast: 'Yaptıklarımız',
      upcomingEyebrow: '01 — Yaklaşan & Planlanan',
      upcomingTitleMain: 'Öne çıkan',
      upcomingTitleItalic: 'ana projeler',
      openSeparatePage: 'Ayrı Sayfayı Aç',
      programEyebrow: 'Çalışma Programı — 4 Ana Başlık',
      programTitleMain: 'Planlanan',
      programTitleItalic: 'tüm faaliyetler',
      groupLabel: 'Grup',
      subActivityHeader: 'Alt Faaliyet / Çalışma İçeriği',
      itemsCountSuffix: 'madde',
      notePrefix: 'Not:',
      pastEyebrow: '02 — Yaptıklarımız',
      pastTitleMain: 'Tamamlanan',
      pastTitleItalic: 'çalışmalarımız',
      openLinkFallback: 'Bağlantıyı Aç',
      playCursorLabel: 'Oyna',
    },
    contact: {
      eyebrowPrefix: 'İletişim',
      igLabel: 'Resmî Instagram Hesabı',
      igDescription:
        'Etkinlik duyuruları, söyleşi bilgileri, 24 Aralık EthnoHerba sergisi, Bilim Zirvesi gelişmeleri ve Japonya projesi paylaşımları için bizi Instagram’dan takip edebilirsiniz.',
      imgAlt: 'Kadıköy Anadolu Lisesi BiyoKal botanik çalışma ortamı',
      quickNavLabel: 'Hızlı Sayfa Geçişleri',
    },
    basvuru: { eyebrow: 'Bilim Zirvesi Başvurusu', formLanguageNote: '', cta: 'Zirve’ye Başvur' },
    zirve: {
      backToProjects: 'Projeler Sayfasına Dön',
      heroImgAlt: 'Bilim Zirvesi laboratuvar masası ve mikroskop',
      titlePrefix: 'Bilim',
      conceptEyebrow: 'Etkinlik Kurgusu',
      conceptTitleMain: 'Tartışma ile',
      conceptTitleItalic: 'deneyi',
      conceptTitleEnd: 'aynı akışta buluşturmak',
      secondaryImgAlt: 'Ara deney istasyonları için cam deney tüpleri ve klorofil özütü',
      locationAndNoticeLabel: 'Konum ve Duyuru',
      flowEyebrow: 'Hazırlık ve Program Akışı',
      flowTitleMain: 'Ön çalışmadan',
      flowTitleItalic: 'vaka çıktılarına',
      otherProjectsEyebrow: 'Diğer Özel Projeler',
      otherProjectsTitle: 'Japonya ve EthnoHerba sayfalarını da keşfedin.',
      japonyaBtn: 'Japonya',
      ethnoBtn: 'EthnoHerba',
      ethnoCursorLabel: '24 Aralık',
    },
    japonya: {
      backToProjects: 'Projeler Sayfasına Dön',
      heroImgAlt: 'Japonya botanik bahçesi ve orman dokulu torii geçidi',
      completedBadge: 'Tamamlandı',
      nextPhaseBadge: 'Sıradaki Etap',
      routeEyebrow: 'Rota ve Konaklama',
      routeTitleItalic: 'yolculuk planı',
      stopLabel: 'Durak',
      scientificCenterBadge: ' • Bilimsel Merkez',
      scientificProgramEyebrow: 'Bilimsel Program',
      culturalQuote: 'Tarihi mekanlar, geleneksel sanatlar, mutfaklar ve modern şehir yaşamı.',
      gameEyebrow: 'Etkileşimli Oyun',
      playCursorLabel: 'Oyna',
    },
    ethnoherba: {
      backToProjects: 'Projeler Sayfasına Dön',
      heroImgAlt: 'EthnoHerba çalışması mikroskop objektifi altında bitki preparatı',
      exhibitionBadgePrefix: 'Sergi:',
      contentEyebrow: 'Ortak Çalışmanın İçeriği',
      contentTitleMain: 'Mikroskobik işlemler ve',
      contentTitleItalic: 'bitki gözlemleri',
      img1Alt: 'Bitki yaprağının hücresel damar yapısı',
      img1Cursor: 'Hücresel Yapı',
      img2Alt: 'Eğrelti otu, okaliptüs ve Monstera makro bitki dokusu',
      img2Cursor: 'Bitki Örneği',
      dateLocationEyebrow: 'Sergi Tarihi & Konum',
      goToLatest: 'Güncel Akışına Git',
    },
  },
  heroSpecimens: [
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
  ],
  homeOverviewItems: [
    { value: '3', label: 'Ana Bilimsel Proje', detail: 'Zirve, Japonya ve EthnoHerba' },
    { value: '23', label: 'Planlı Alt Faaliyet', detail: '4 ana çalışma başlığında' },
    { value: '5–18 Mart', label: 'Japonya Aşaması', detail: 'Seul • Sapporo • Kyoto • Tokyo (2027)' },
    { value: '24 Aralık', label: 'EthnoHerba Sergisi', detail: 'Kadıköy Anadolu Lisesi' },
  ],
  marqueeTopics: [
    'Bilim Zirvesi',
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
  ],
  flagshipProjects: [
    {
      id: 'zirve',
      index: '01',
      title: 'Bilim Zirvesi',
      subtitle: 'Vaka Tartışmaları ve Uygulamalı Deney Oturumları',
      dateLabel: '17–18 Nisan 2027',
      status: 'Hazırlık Aşamasında',
      location: 'Kadıköy Anadolu Lisesi',
      summary:
        'BiyoKal’ın bu dönemki en kapsamlı organizasyonu: seçilmiş biyoloji konularında derinlemesine oturumlar, gerçek yaşam senaryoları üzerinden case (vaka) tartışmaları ve oturum aralarında katılımcıların doğrudan gözlem yapabileceği deneyler.',
      image: './images/zirve-lab.jpg',
      imageAlt: 'Kadıköy Anadolu Lisesi Bilim Zirvesi laboratuvar masası ve mikroskop',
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
  ],
  zirveContent: {
    eyebrow: 'BiyoKal Özel Proje — Kadıköy Anadolu Lisesi',
    title: 'Zirvesi',
    lead: 'BiyoKal’ın planladığı en kapsamlı bilimsel buluşma olan Bilim Zirvesi; seçilmiş biyoloji başlıklarını, gerçek vaka (case) tartışmalarını ve oturum aralarında gerçekleştirilen uygulamalı deneyleri iki gün boyunca bir araya getiriyor.',
    location: 'Kadıköy Anadolu Lisesi',
    status: '17–18 Nisan 2027 • Ön Çalışmalar Sürüyor',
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
        description:
          'Zirve kapsamında işlenecek mikroskobik bitki çalışmaları ve deney protokollerinin öğrenci ekipleri tarafından hazırlanması.',
      },
      {
        phase: 'Aşama 02',
        title: 'Konu ve Case Oturumları',
        description:
          'Belirlenen biyoloji başlıklarının açılış oturumlarıyla çerçevelenmesi ve gruplar halinde vaka (case) tartışmalarının yürütülmesi.',
      },
      {
        phase: 'Aşama 03',
        title: 'Ara Deney İstasyonları',
        description:
          'Oturum aralarında uygulamalı deneylerin ve gözlem etkinliklerinin Kadıköy Anadolu Lisesi’nde katılımcılara sunulması.',
      },
      {
        phase: 'Aşama 04',
        title: 'Değerlendirme ve Paylaşım',
        description:
          'Vaka çıktılarının bir araya getirilmesi, bilimsel çıkarımların paylaşılması ve gelecek dönem çalışmalarına aktarılması.',
      },
    ],
    note: 'Bilim Zirvesi’nin tüm oturumları ve ara deneyleri Kadıköy Anadolu Lisesi bünyesinde gerçekleştirilecektir. Güncel takvim duyuruları @biyokal üzerinden paylaşılır.',
  },
  japanStops: [
    {
      id: 'seul',
      city: 'Seul',
      jpLabel: 'ソウル',
      dates: '5 – 7 Mart',
      nights: '2 gece',
      summary:
        'Güney Kore durağında tarihi mekanlar, geleneksel kültür, yerel mutfak ve modern şehir yaşamına odaklanan başlangıç keşfi.',
    },
    {
      id: 'sapporo',
      city: 'Sapporo',
      jpLabel: '札幌',
      dates: '7 – 13 Mart',
      nights: '6 gece',
      summary:
        'Programın bilimsel merkezi: Ritsumeikan Keisho öğrencileriyle ortak bilim projesi, laboratuvar çalışmaları, deney tasarımı, veri analizi ve sunum süreci.',
    },
    {
      id: 'kyoto',
      city: 'Kyoto',
      jpLabel: '京都',
      dates: '13 – 15 Mart',
      nights: '2 gece',
      summary:
        'Japonya’nın tarihi dokusu, geleneksel sanatları, bahçe ve mimari kültürü üzerine gözlem ve kültürel keşif.',
    },
    {
      id: 'tokyo',
      city: 'Tokyo',
      jpLabel: '東京',
      dates: '15 – 17 Mart',
      nights: '2 gece',
      summary:
        'Modern şehir yaşamı, bilim ve kültür duraklarıyla programın kapanış etabı; 18 Mart tarihinde dönüş yolculuğu.',
    },
  ],
  japonyaContent: {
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
  },
  ethnoherbaContent: {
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
  },
  planGroups: [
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
        { id: 'tab-1', title: 'Bilimsel Sunum (Nörolojik)', description: 'Nörolojik odaklı bilimsel sunum hazırlanması ve sunulması.' },
        { id: 'tab-2', title: 'Dijital Plan', description: 'Süreç ve organizasyona dair dijital planlamanın yapılması.' },
        { id: 'tab-3', title: 'Atölye Çalışmaları', description: '4 haftalık süreç halinde yürütülecek atölye çalışmaları.' },
        { id: 'tab-4', title: 'Pano, Poster ve Dergi İşleri', description: 'Görsel ve yazılı tanıtım materyallerinin (pano, poster, dergi işleri) tasarlanıp hazırlanması.' },
        { id: 'tab-5', title: 'Sergi', description: 'Elde edilen ürünlerin ve çalışmaların sergilenmesi.' },
        { id: 'tab-6', title: 'Genel Derleme ve Sunum', description: 'Tüm yapılanların toplanarak kapsamlı bir sunum haline getirilmesi.' },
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
        { id: 'bs-1', title: 'Mikroskop Çalışmaları', description: 'Mikroskop stant ve gözlem faaliyetleri.' },
        { id: 'bs-2', title: 'Kardiyoloji Çalışması', description: 'Kardiyoloji alanı ile ilgili gösterim ve bilgilendirme.' },
        { id: 'bs-3', title: 'Konferans Organizasyonu', description: 'Bilim Şenliği kapsamında konferans sunumu.' },
        { id: 'bs-4', title: 'Biyokimya Standı / Çalışması', description: 'Biyokimya konularına dair deney ve içerikler.' },
        { id: 'bs-5', title: 'Nöroloji Standı / Çalışması', description: 'Nöroloji alanı gösterimi ve sunumu.' },
        { id: 'bs-6', title: 'Oyun Tasarımı / Etkinliği', description: 'Şenlik ziyaretçileri için interaktif biyoloji oyunu.' },
        { id: 'bs-7', title: 'Panel Organizasyonu', description: 'Belirlenen konularda panel oturumu yürütülmesi.' },
        { id: 'bs-8', title: 'Biyofizik Çalışması', description: 'Biyofizik deney ve sunum hazırlığı.' },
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
        { id: 'gz-1', title: 'Saint Joseph Gezisi', description: 'Kültürel ve bilimsel saha gezisi.' },
        { id: 'gz-2', title: 'Botanik Bahçesi Gezisi', description: 'Bitki türlerini inceleme ve gözlem gezisi.' },
        { id: 'gz-3', title: 'Mantar Gezisi', description: 'Doğada mantar gözlemi ve saha çalışması.' },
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
        { id: 'ao-1', title: 'Sertifikalar ve Grup Süreci', description: 'Sertifika takipleri ve grup sürecinin koordinasyonu.' },
        { id: 'ao-2', title: 'İlk Yardım Sertifikası Programı', description: 'Kulüp üyeleri için ilk yardım eğitimi ve sertifikasyonu.' },
        { id: 'ao-3', title: 'Enzimatik Dönüşüm Proje Çalışması', description: 'Laboratuvar ortamında enzimatik dönüşüm proje çalışması.' },
        { id: 'ao-4', title: 'Özel Danışmanlıklı Proje Çalışması', description: 'Özel danışmanlıkla yürütülecek proje çalışması.' },
        { id: 'ao-5', title: 'Üniversite Paneli (BioAI)', description: 'Biyoloji ve Yapay Zeka (BioAI) odaklı üniversite paneli.' },
      ],
    },
  ],
  pastWorks: [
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
        '24 Aralık EthnoHerba sergisi ve yaklaşan Bilim Zirvesi öncesinde mikroskobik bitki çalışmaları ve hazırlık denemeleri gerçekleştirildi.',
      details: [
        'Mikroskobik bitki kesit ve preparat çalışmaları',
        'Sergi ve Zirve ara deneylerinin ön denemeleri',
      ],
      image: './images/lab-microscopy.jpg',
      imageAlt: 'Mikroskop objektifi altında bitki preparatı incelemesi',
    },
  ],
  aboutContent: {
    eyebrow: 'Kadıköy Anadolu Lisesi Biyoloji Kulübü',
    title: 'Öğrencilerin yürüttüğü, deneyle ve gözlemle yaşayan bir biyoloji kulübü.',
    heroImage: './images/botanic-garden.jpg',
    paragraphs: [
      'BiyoKal, Kadıköy Anadolu Lisesi bünyesinde faaliyet gösteren bir biyoloji kulübüdür. Bir süredir sakin seyreden kulüp çalışmalarını yeniden aktif hale getirerek yalnızca teori okuyan değil; laboratuvarda preparat hazırlayan, mikroskop başında gözlem yapan, sahaya çıkan ve öğrendiklerini okul ortamında paylaşan üretken bir yapı kurduk.',
      'Bugün elimizde halihazırda devam eden, takvimi belirlenmiş ve çok yönlü projeler bulunuyor. EthnoHerba ile yürüttüğümüz mikroskobik bitki incelemeleri 24 Aralık’taki sergiye doğru ilerliyor; Türkiye–Japonya Uluslararası Ortak Bilim Projesi’nin Türkiye aşaması tamamlandığı için çalışmalarımız 5–18 Mart 2027 Japonya etabına odaklanıyor. Aynı zamanda vaka (case) tartışmaları ve oturum arası deneyleriyle Bilim Zirvesi, Tıbbi Aromatik Bitkiler süreci, Bilim Şenliği hazırlıkları ve doğa gözlem gezileri birbirini besliyor.',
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
  },
  contactContent: {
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
  },
};

const EN_DATA: LocalizedSiteData = {
  meta: {
    fullName: 'Kadıköy Anatolian High School Biology Club',
    school: 'Kadıköy Anadolu Lisesi',
    defaultLocation: 'Kadıköy Anatolian High School',
    academicYear: '2026–2027',
  },
  routeTitles: {
    home: 'BiyoKal — Kadıköy Anatolian High School Biology Club',
    projects: 'Projects — BiyoKal',
    about: 'About Us — BiyoKal',
    latest: 'Latest — BiyoKal',
    contact: 'Contact — BiyoKal',
    zirve: 'Summit — BiyoKal Science Summit',
    japonya: 'Japan — Türkiye–Japan Joint Science Project | BiyoKal',
    ethnoherba: 'EthnoHerba — December 24 Exhibition | BiyoKal',
    basvuru: 'Apply — BiyoKal Science Summit',
  },
  navItems: [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'about', label: 'About Us' },
    { id: 'latest', label: 'Latest' },
    { id: 'contact', label: 'Contact' },
    { id: 'basvuru', label: 'Apply' },
    { id: 'zirve', label: 'Summit', isFeatured: true },
  ],
  ui: {
    homeAriaLabel: 'BiyoKal Home',
    navAriaLabel: 'Main navigation',
    mobileNavAriaLabel: 'Mobile navigation',
    menuOpenAria: 'Open menu',
    menuCloseAria: 'Close menu',
    specialPageBadge: 'Featured Page',
    zirveCursorLabel: 'Summit',
    langSwitcherAria: 'Language selector',
    footer: {
      description:
        'Experiments, microscopic plant studies, the case-discussion Science Summit, and international joint science projects led by students with teacher support.',
      menuHeading: 'Menu',
      specialProjectsHeading: 'Featured Project Pages',
      zirveLink: 'Summit — Case Discussions & Experiments',
      japonyaLink: 'Japan — March 5–18, 2027 Joint Project',
      ethnoherbaLink: 'EthnoHerba — December 24 Exhibition',
      gameBadge: 'Game',
      gameLink: 'Open BiyoDedektif',
      copyrightSuffix: 'Kadıköy Anatolian High School Biology Club',
      locationFooter:
        'All activities outside the Japan project route take place at Kadıköy Anatolian High School.',
      japonyaCursorLabel: 'Japan',
      ethnoCursorLabel: 'Dec 24',
      playCursorLabel: 'Play',
    },
    hero: {
      titleWords: ['Growing', 'scientific', 'curiosity', 'through', 'observation', 'and', 'experiments.'],
      italicWordIndices: [4, 6],
      description:
        'BiyoKal actively creates at Kadıköy Anatolian High School through student-led, teacher-supported research projects, microscopic plant studies, field trips, the Science Summit, and international joint science collaborations.',
      zirveCta: 'Summit Special Access',
      projectsCta: 'Explore Projects',
      cursorLabel: 'Microscope',
    },
    manifesto: {
      eyebrow: 'Our Approach',
      quoteLead: '“When revitalizing BiyoKal, we stood by a single principle: ',
      quoteItalic:
        'not just reading biology, but seeing it under the microscope, debating cases, and experiencing it in the field.',
      description:
        'All activities are planned and carried out by students with teacher support at Kadıköy Anatolian High School.',
      cta: 'Go to About Us',
    },
    home: {
      zirveBadge: 'Special Access',
      zirveEyebrow: 'BiyoKal’s Flagship Project',
      zirveTitleMain: 'Science',
      zirveTitleItalic: 'Summit',
      zirveCursorOpen: 'Open Summit',
      zirvePillFeature: 'Topic sessions, case discussions & lab breaks',
      zirveCta: 'Open Summit Page',
      zirveHintPrefix: 'Also accessible from the',
      zirveHintStrong: 'Summit',
      zirveHintSuffix: 'tab in the top menu.',
      zirveImgAlt: 'Science Summit laboratory bench, microscope, and pressed leaf specimens',
      featuredEyebrow: 'Dedicated Info Pages',
      featuredTitleMain: 'Our featured',
      featuredTitleItalic: 'projects',
      viewAllProjects: 'View All Projects',
      japonyaCta: 'Go to Japan Page',
      japonyaCursorDetail: 'Details',
      japonyaImgCursor: 'Japan',
      ethnoCta: 'Go to EthnoHerba Page',
      ethnoCursorOpen: 'Open',
      ethnoImgCursor: 'Inspect Plant',
      playCursorLabel: 'Play',
      latestEyebrow: 'Latest — Feed & Schedule',
      latestTitleMain: 'What we have done and',
      latestTitleItalic: 'planned',
      latestTitleEnd: 'activities',
      viewAllLatest: 'View Full Latest Page',
      featuredTalkBadge: 'Featured Talk',
      pastWorksLabel: 'Completed Work',
      viewAllPastWorks: 'Browse all past activities',
      activitiesCountSuffix: 'activities',
      openCursorLabel: 'Open',
      followEyebrow: 'Follow Us',
      followTitleLead: 'For current announcements and event updates, follow',
      contactPageBtn: 'Contact Page',
    },
    projects: {
      eyebrow: 'Projects — BiyoKal Focus Areas',
      titleMain: 'Ongoing and',
      titleItalic: 'planned',
      titleEnd: 'projects',
      subtitle:
        'Below you can directly access dedicated info pages for BiyoKal’s three flagship projects. The interactive BiyoDedektif game developed for the Japan project can also be launched directly from its section.',
      gameBoxTitle: 'BiyoDedektif Interactive Game',
      openPageSuffix: 'Page',
      otherHeadingEyebrow: 'Other Program Tracks',
      otherHeadingMain: 'Activity areas from our',
      otherHeadingItalic: 'plan schedule',
      seeDetailsInLatest: 'See full details on the Latest page',
      subActivitiesSuffix: 'sub-activities',
      seeDetailsBtn: 'See Details',
      playCursorLabel: 'Play',
    },
    about: {
      eyebrowPrefix: 'About Us',
      imgAlt: 'Historic glass botanical conservatory with deep forest green foliage',
      whoWeAre: 'Who We Are',
      sideTitleMain: 'A revitalized,',
      sideTitleItalic: 'student-driven',
      sideTitleEnd: 'science community',
      sideNotePrefix: 'All activities are carried out by students with teacher support at',
      sideNoteSuffix: '.',
      ctaEyebrow: 'Explore Our Work',
      ctaTitle: 'Everything we have accomplished and planned for the upcoming term is here.',
      projectsBtn: 'Projects',
      latestBtn: 'Latest Feed',
    },
    latest: {
      eyebrow: 'Latest — Activity Feed & Program',
      titleMain: 'Past work,',
      titleItalic: 'upcoming plans',
      titleEnd: 'and projects',
      subtitlePrefix:
        'As BiyoKal is newly revitalized, our archive currently features a focused selection of past work. All activities outside the Japan trip route are held at',
      subtitleSuffix: '.',
      filterAll: 'All',
      filterUpcoming: 'Upcoming / Planned',
      filterPast: 'Completed Work',
      upcomingEyebrow: '01 — Upcoming & Planned',
      upcomingTitleMain: 'Featured',
      upcomingTitleItalic: 'flagship projects',
      openSeparatePage: 'Open Page',
      programEyebrow: 'Program Schedule — 4 Main Tracks',
      programTitleMain: 'All planned',
      programTitleItalic: 'activities',
      groupLabel: 'Group',
      subActivityHeader: 'Sub-Activity / Scope',
      itemsCountSuffix: 'items',
      notePrefix: 'Note:',
      pastEyebrow: '02 — Completed Work',
      pastTitleMain: 'Completed',
      pastTitleItalic: 'activities',
      openLinkFallback: 'Open Link',
      playCursorLabel: 'Play',
    },
    contact: {
      eyebrowPrefix: 'Contact',
      igLabel: 'Official Instagram Account',
      igDescription:
        'Follow us on Instagram for event announcements, talk schedules, the December 24 EthnoHerba exhibition, Science Summit updates, and Japan project highlights.',
      imgAlt: 'Kadıköy Anatolian High School BiyoKal botanical workspace',
      quickNavLabel: 'Quick Navigation',
    },
    basvuru: { eyebrow: 'Science Summit Application', formLanguageNote: 'The application form is in Turkish.', cta: 'Apply to the Summit' },
    zirve: {
      backToProjects: 'Back to Projects',
      heroImgAlt: 'Science Summit laboratory bench and microscope',
      titlePrefix: 'Science',
      conceptEyebrow: 'Event Structure',
      conceptTitleMain: 'Bringing discussion and',
      conceptTitleItalic: 'experiments',
      conceptTitleEnd: 'into a single flow',
      secondaryImgAlt: 'Glass test tubes and chlorophyll extract for experiment stations',
      locationAndNoticeLabel: 'Location & Announcements',
      flowEyebrow: 'Preparation & Program Flow',
      flowTitleMain: 'From groundwork to',
      flowTitleItalic: 'case outcomes',
      otherProjectsEyebrow: 'Other Featured Projects',
      otherProjectsTitle: 'Explore our Japan and EthnoHerba pages as well.',
      japonyaBtn: 'Japan',
      ethnoBtn: 'EthnoHerba',
      ethnoCursorLabel: 'Dec 24',
    },
    japonya: {
      backToProjects: 'Back to Projects',
      heroImgAlt: 'Japan botanical garden and forested torii pathway',
      completedBadge: 'Completed',
      nextPhaseBadge: 'Next Phase',
      routeEyebrow: 'Route & Accommodation',
      routeTitleItalic: 'itinerary',
      stopLabel: 'Stop',
      scientificCenterBadge: ' • Scientific Hub',
      scientificProgramEyebrow: 'Scientific Program',
      culturalQuote: 'Historic landmarks, traditional arts, local cuisine, and modern city life.',
      gameEyebrow: 'Interactive Game',
      playCursorLabel: 'Play',
    },
    ethnoherba: {
      backToProjects: 'Back to Projects',
      heroImgAlt: 'Plant specimen slide under microscope objective for EthnoHerba',
      exhibitionBadgePrefix: 'Exhibition:',
      contentEyebrow: 'Joint Study Scope',
      contentTitleMain: 'Microscopic procedures and',
      contentTitleItalic: 'plant observations',
      img1Alt: 'Cellular vein structure of a plant leaf',
      img1Cursor: 'Cellular Structure',
      img2Alt: 'Fern, eucalyptus, and Monstera macro botanical texture',
      img2Cursor: 'Plant Specimen',
      dateLocationEyebrow: 'Exhibition Date & Venue',
      goToLatest: 'Go to Latest Feed',
    },
  },
  heroSpecimens: [
    {
      id: 'specimen-01',
      index: '01',
      label: 'BOTANICAL TISSUE',
      caption: 'Move the cursor across the leaf surface to reveal the cellular microscopy layer beneath.',
      baseImage: './images/hero-botanical-macro.jpg',
      revealImage: './images/hero-botanical-micro.jpg',
      metaRight: 'Macro → Microscopic Section',
    },
    {
      id: 'specimen-02',
      index: '02',
      label: 'HERBARIUM & EXHIBITION',
      caption: 'Slide preparation and preparations for the December 24 EthnoHerba exhibition are underway.',
      baseImage: './images/lab-microscopy.jpg',
      revealImage: './images/hero-botanical-micro.jpg',
      metaRight: 'EthnoHerba • Dec 24',
    },
    {
      id: 'specimen-03',
      index: '03',
      label: 'FIELD & ECOLOGY',
      caption: 'From Kadıköy Anatolian High School labs to botanical gardens and nature observation routes.',
      baseImage: './images/botanic-garden.jpg',
      revealImage: './images/field-fungi-forest.jpg',
      metaRight: 'Kadıköy Anatolian High School',
    },
  ],
  homeOverviewItems: [
    { value: '3', label: 'Flagship Science Projects', detail: 'Summit, Japan & EthnoHerba' },
    { value: '23', label: 'Planned Sub-Activities', detail: 'Across 4 main program tracks' },
    { value: 'Mar 5–18', label: 'Japan Phase', detail: 'Seoul • Sapporo • Kyoto • Tokyo (2027)' },
    { value: 'Dec 24', label: 'EthnoHerba Exhibition', detail: 'Kadıköy Anatolian High School' },
  ],
  marqueeTopics: [
    'Science Summit',
    'Case Discussions',
    'Türkiye–Japan Joint Science Project',
    'Ritsumeikan Keisho',
    'EthnoHerba Exhibition • Dec 24',
    'Microscopic Slide Analysis',
    'Medicinal Aromatic Plants',
    'Science Fair',
    'BiyoDedektif',
    'BioAI University Panel',
    'Kadıköy Anatolian High School',
  ],
  flagshipProjects: [
    {
      id: 'zirve',
      index: '01',
      title: 'Science Summit',
      subtitle: 'Case Discussions & Hands-On Experiment Sessions',
      dateLabel: 'April 17–18, 2027',
      status: 'In Preparation',
      location: 'Kadıköy Anatolian High School',
      summary:
        'BiyoKal’s most comprehensive event this term: in-depth sessions on selected biology topics, case discussions grounded in real-life scenarios, and hands-on experiment stations between sessions.',
      image: './images/zirve-lab.jpg',
      imageAlt: 'Science Summit laboratory table and microscope at Kadıköy Anatolian High School',
      tags: ['Case Discussion', 'Lab Breaks', 'Topic Sessions'],
      cursorMode: 'zirve',
      cursorLabel: 'Summit',
    },
    {
      id: 'japonya',
      index: '02',
      title: 'Japan',
      subtitle: 'Türkiye – Japan International Joint Science Project',
      dateLabel: 'March 5 – 18, 2027',
      status: 'Türkiye Phase Completed',
      location: 'Seoul • Sapporo • Kyoto • Tokyo',
      summary:
        'The Türkiye phase—hosting Japanese students and running joint activities—has been completed. Next, Turkish students will travel to Japan from March 5 to 18, 2027, for a 7-day joint science project with Ritsumeikan Keisho students and a cultural exploration program.',
      image: './images/japonya-botanical.jpg',
      imageAlt: 'Japanese botanical garden and forested traditional pathway',
      tags: ['Ritsumeikan Keisho', '7-Day Lab', 'Cultural Discovery'],
      cursorMode: 'card',
      cursorLabel: 'Explore',
      externalGameUrl: SITE_META.bioDedektifUrl,
      externalGameLabel: 'Open BiyoDedektif Game',
      externalGameNote:
        'This detective game was created for the Japan project; it is also used and will continue to be used across other events and learning spaces for biological reasoning.',
    },
    {
      id: 'ethnoherba',
      index: '03',
      title: 'EthnoHerba',
      subtitle: 'Microscopic Plant Studies & Joint Exhibition',
      dateLabel: 'Exhibition: Dec 24',
      status: 'Active Study',
      location: 'Kadıköy Anatolian High School',
      summary:
        'In our joint collaboration with EthnoHerba, we conduct microscopic procedures, slide preparation, and hands-on botanical observations. All produced work will be exhibited on December 24 at Kadıköy Anatolian High School.',
      image: './images/lab-microscopy.jpg',
      imageAlt: 'Plant slide examination under a microscope for EthnoHerba',
      tags: ['Microscopy', 'Slide Analysis', 'Dec 24 Exhibition'],
      cursorMode: 'botanical',
      cursorLabel: 'Inspect Plant',
    },
  ],
  zirveContent: {
    eyebrow: 'BiyoKal Special Project — Kadıköy Anatolian High School',
    title: 'Summit',
    lead: 'As BiyoKal’s most comprehensive scientific gathering, the Science Summit brings together selected biology topics, real-world case discussions, and hands-on experiments between sessions across two days.',
    location: 'Kadıköy Anatolian High School',
    status: 'April 17–18, 2027 • Preparation Underway',
    heroImage: './images/zirve-lab.jpg',
    secondaryImage: './images/science-fair-bench.jpg',
    pillars: [
      {
        index: '01',
        title: 'Thematic Topic Sessions',
        body: 'Selected topics across contemporary biology disciplines are explored through structured presentations and peer-to-peer Q&A.',
      },
      {
        index: '02',
        title: 'Case Discussions',
        body: 'Instead of passive listening, participants analyze real scientific cases, form hypotheses, weigh evidence, and propose collaborative solutions.',
      },
      {
        index: '03',
        title: 'Lab Break Experiments',
        body: 'Between theoretical discussions, participants move directly into lab practice—bringing concepts to life through microscopy and short experiment stations.',
      },
    ],
    flowSteps: [
      {
        phase: 'Phase 01',
        title: 'Groundwork & Preparation',
        description:
          'Student teams prepare microscopic plant studies and experiment protocols to be featured at the Summit.',
      },
      {
        phase: 'Phase 02',
        title: 'Topic & Case Sessions',
        description:
          'Opening talks frame the chosen biology themes, followed by group-based case discussions.',
      },
      {
        phase: 'Phase 03',
        title: 'Break Experiment Stations',
        description:
          'Hands-on experiments and observation activities are presented to participants between sessions at Kadıköy Anatolian High School.',
      },
      {
        phase: 'Phase 04',
        title: 'Synthesis & Sharing',
        description:
          'Case outcomes are brought together, scientific takeaways are shared, and insights carry forward into future term projects.',
      },
    ],
    note: 'All Science Summit sessions and break experiments will take place at Kadıköy Anatolian High School. Updated schedule announcements are shared via @biyokal.',
  },
  japanStops: [
    {
      id: 'seul',
      city: 'Seoul',
      jpLabel: 'ソウル',
      dates: 'Mar 5 – 7',
      nights: '2 nights',
      summary:
        'An opening stop in South Korea focusing on historic sites, traditional culture, local cuisine, and modern city life.',
    },
    {
      id: 'sapporo',
      city: 'Sapporo',
      jpLabel: '札幌',
      dates: 'Mar 7 – 13',
      nights: '6 nights',
      summary:
        'The scientific hub of the program: joint science project with Ritsumeikan Keisho students, lab work, experiment design, data analysis, and presentations.',
    },
    {
      id: 'kyoto',
      city: 'Kyoto',
      jpLabel: '京都',
      dates: 'Mar 13 – 15',
      nights: '2 nights',
      summary:
        'Observation and cultural discovery centered on Japan’s historic fabric, traditional arts, gardens, and architecture.',
    },
    {
      id: 'tokyo',
      city: 'Tokyo',
      jpLabel: '東京',
      dates: 'Mar 15 – 17',
      nights: '2 nights',
      summary:
        'Closing leg covering modern urban life, science, and culture stops, followed by the return journey on March 18.',
    },
  ],
  japonyaContent: {
    eyebrow: 'International Joint Science Project',
    title: 'Japan',
    subtitle: 'Türkiye – Japan International Joint Science Project',
    dateRange: 'March 5 – 18, 2027',
    partnerSchool: 'Ritsumeikan Keisho',
    heroImage: './images/japonya-botanical.jpg',
    phaseSummary: {
      completedTitle: 'Completed Phase — Türkiye Leg',
      completedBody:
        'The Türkiye phase—hosting Japanese students, leading city and campus visits, and conducting joint activities—has been successfully completed.',
      upcomingTitle: 'Upcoming Phase — Japan Trip (March 5 – 18, 2027)',
      upcomingBody:
        'Now Turkish students will travel to Japan for cultural visits and scientific activities, generating data and presenting alongside international peers in the lab.',
    },
    scientificProgram: {
      title: '7-Day Joint Science Project',
      description:
        'During the 7-day joint science project with Ritsumeikan Keisho students, participants carry out laboratory work, design experiments, analyze data, and present their findings scientifically.',
      highlights: [
        '7 days of joint collaboration with Ritsumeikan Keisho students',
        'Hands-on laboratory sessions',
        'Experimental design and control variable setup',
        'Data analysis, interpretation, and scientific presentation',
      ],
    },
    culturalProgram: {
      title: 'Cultural Discovery',
      description:
        'Throughout the route, students experience the historic sites, traditional arts, cuisine, and modern urban life of South Korea and Japan.',
    },
    gameInfo: {
      title: 'BiyoDedektif — Interactive Game Built for the Project',
      body: 'Developed for the Türkiye–Japan project, BiyoDedektif is a detective experience built around solving cases with biological clues. Although designed for the Japan exchange, it is also used across other club events and learning spaces.',
      url: SITE_META.bioDedektifUrl,
      ctaLabel: 'Open BiyoDedektif',
    },
  },
  ethnoherbaContent: {
    eyebrow: 'Joint Botanical & Microscopy Study',
    title: 'EthnoHerba',
    exhibitionDate: 'December 24',
    location: 'Kadıköy Anatolian High School',
    lead: 'In our joint study with EthnoHerba, plant tissues are examined closely—bringing together microscopic procedures, slide preparation, and observation practices for a scientific exhibition.',
    heroImage: './images/lab-microscopy.jpg',
    secondaryImage: './images/hero-botanical-micro.jpg',
    tertiaryImage: './images/hero-botanical-macro.jpg',
    focusAreas: [
      {
        index: '01',
        title: 'Microscopic Procedures',
        body: 'Sectioning plant specimens, focusing under light microscopy, and systematically examining cellular structures.',
      },
      {
        index: '02',
        title: 'Slide Analysis',
        body: 'Preparing glass slides and coverslips, conducting comparative tissue observations, and documenting distinguishing traits across plant species.',
      },
      {
        index: '03',
        title: 'Botanical Studies',
        body: 'Studying the morphology, ethnobotanical context, and exhibition-ready visual documentation of medicinal and culturally significant plants.',
      },
    ],
    exhibitionNote:
      'Slide observations and botanical materials produced during this collaboration will be presented to visitors at the exhibition on December 24 at Kadıköy Anatolian High School.',
  },
  planGroups: [
    {
      id: 'tibbi-aromatik-bitkiler',
      index: '01',
      category: 'Medicinal Aromatic Plants',
      summary:
        'A multi-stage botany program spanning a neurology-focused scientific talk, 4-week workshops, print publications, an exhibition, and a major conference attended by the Provincial/District Directorate of National Education.',
      image: './images/hero-botanical-macro.jpg',
      imageAlt: 'Medicinal and aromatic leaf textures, fern, and eucalyptus',
      location: 'Kadıköy Anatolian High School',
      items: [
        { id: 'tab-1', title: 'Scientific Presentation (Neurology)', description: 'Preparing and delivering a neurology-focused scientific presentation.' },
        { id: 'tab-2', title: 'Digital Plan', description: 'Creating the digital planning framework for the process and organization.' },
        { id: 'tab-3', title: 'Workshop Sessions', description: 'Workshops conducted over a 4-week schedule.' },
        { id: 'tab-4', title: 'Boards, Posters & Magazine Work', description: 'Designing and producing visual and written outreach materials (boards, posters, magazine features).' },
        { id: 'tab-5', title: 'Exhibition', description: 'Showcasing produced materials and study outputs.' },
        { id: 'tab-6', title: 'General Compilation & Presentation', description: 'Compiling all outcomes into a comprehensive presentation.' },
        {
          id: 'tab-7',
          title: 'Major Conference',
          description: 'Sharing project outcomes at a large-scale conference.',
          note: 'The Provincial/District Directorate of National Education (MEM) will attend.',
        },
      ],
    },
    {
      id: 'bilim-senligi',
      index: '02',
      category: 'Science Fair',
      summary:
        'A broad fair program featuring microscope booths, cardiology, biochemistry, neurology, and biophysics demos, an interactive biology game, panels, and conference sessions.',
      image: './images/science-fair-bench.jpg',
      imageAlt: 'Test tubes, chlorophyll extract, and lab glassware prepared for the science fair',
      location: 'Kadıköy Anatolian High School',
      items: [
        { id: 'bs-1', title: 'Microscope Studies', description: 'Microscope booth and observation activities.' },
        { id: 'bs-2', title: 'Cardiology Study', description: 'Demonstration and informational booth on cardiology.' },
        { id: 'bs-3', title: 'Conference Organization', description: 'Conference presentation within the Science Fair.' },
        { id: 'bs-4', title: 'Biochemistry Booth / Study', description: 'Experiments and educational content in biochemistry.' },
        { id: 'bs-5', title: 'Neurology Booth / Study', description: 'Neurology demonstrations and presentations.' },
        { id: 'bs-6', title: 'Game Design / Activity', description: 'Interactive biology game for fair visitors.' },
        { id: 'bs-7', title: 'Panel Organization', description: 'Hosting panel discussions on selected topics.' },
        { id: 'bs-8', title: 'Biophysics Study', description: 'Preparation of biophysics experiments and presentations.' },
      ],
    },
    {
      id: 'geziler',
      index: '03',
      category: 'Field Trips',
      summary:
        'Field excursions beyond the classroom and lab focused on observing plant species, fungi ecosystems, and cultural-scientific heritage in situ.',
      image: './images/field-fungi-forest.jpg',
      imageAlt: 'Moss and wild fungi observation on a forest floor',
      location: 'Fieldwork — Istanbul (BiyoKal / Kadıköy Anatolian High School)',
      items: [
        { id: 'gz-1', title: 'Saint Joseph Visit', description: 'Cultural and scientific field excursion.' },
        { id: 'gz-2', title: 'Botanical Garden Trip', description: 'Plant species study and field observation visit.' },
        { id: 'gz-3', title: 'Fungi Field Trip', description: 'Wild fungi observation and fieldwork in nature.' },
      ],
    },
    {
      id: 'ayri-ozel-calismalar',
      index: '04',
      category: 'Special / Independent Studies',
      summary:
        'Certification tracks, first-aid training, enzymatic conversion lab research, mentored independent projects, and a BioAI-focused university panel.',
      image: './images/lab-microscopy.jpg',
      imageAlt: 'Specialized laboratory and microscopy work',
      location: 'Kadıköy Anatolian High School',
      items: [
        { id: 'ao-1', title: 'Certificates & Group Coordination', description: 'Tracking certifications and coordinating group progress.' },
        { id: 'ao-2', title: 'First Aid Certificate Program', description: 'First aid training and certification for club members.' },
        { id: 'ao-3', title: 'Enzymatic Conversion Project', description: 'Laboratory research project on enzymatic conversion.' },
        { id: 'ao-4', title: 'Mentored Project Study', description: 'Independent project conducted with dedicated mentorship.' },
        { id: 'ao-5', title: 'University Panel (BioAI)', description: 'University panel focusing on Biology and Artificial Intelligence (BioAI).' },
      ],
    },
  ],
  pastWorks: [
    {
      id: 'erdem-oner-soylesisi',
      index: '01',
      title: 'Erdem Öner Talk — “Food Safety & Health”',
      category: 'Talk',
      dateLabel: 'Wed, Dec 16, 2026 • 11:00',
      location: 'School Conference Hall (Kadıköy Anatolian High School)',
      summary:
        'BiyoKal hosted Food Engineer and Food Safety Specialist Erdem Öner (571K followers on social media) at our school.',
      details: [
        'Topic: Food Safety and Health',
        'Speaker: Erdem Öner — Food Engineer & Food Safety Specialist (571K followers)',
        'Date & Time: Wednesday, December 16, 2026, at 11:00',
        'Venue: School Conference Hall, Kadıköy Anatolian High School',
      ],
      image: './images/botanic-garden.jpg',
      imageAlt: 'Greenhouse representing food safety and natural plant ecosystems',
      highlight: true,
    },
    {
      id: 'gecen-yil-bilim-senligi',
      index: '02',
      title: 'Last Year’s Science Fair',
      category: 'Science Fair',
      dateLabel: 'Previous Term',
      location: 'Kadıköy Anatolian High School',
      summary:
        'A school fair featuring experiments, microscope examinations, blood-type testing demonstrations, and physics experiments; photographs are kept in the club archive.',
      details: [
        'Hands-on experiment booths and demonstrations',
        'Microscope examinations',
        'Blood-type identification demo',
        'Physics experiments and student participation',
        'Event photos preserved in the club archive',
      ],
      image: './images/science-fair-bench.jpg',
      imageAlt: 'Science fair laboratory experiment equipment',
    },
    {
      id: 'turkiye-japonya-turkiye-asamasi',
      index: '03',
      title: 'Türkiye – Japan Project (Türkiye Phase)',
      category: 'International Project',
      dateLabel: 'Completed',
      location: 'Kadıköy Anatolian High School / Istanbul',
      summary:
        'In the first leg of the joint science project, Japanese students were hosted in Türkiye for school visits, city tours, and collaborative activities.',
      details: [
        'Hosting visiting Japanese students in Türkiye',
        'Joint excursions, cultural exchange, and science activities',
        'Next phase: March 5 – 18, 2027 Japan trip',
      ],
      image: './images/japonya-botanical.jpg',
      imageAlt: 'Botanical imagery representing the Türkiye–Japan joint project',
    },
    {
      id: 'biyodedektif-oyunu',
      index: '04',
      title: 'BiyoDedektif Game',
      category: 'Digital & Interactive',
      dateLabel: 'Live',
      location: 'Online / Event Spaces',
      summary:
        'An interactive detective game developed for the Japan project; tested and produced by students, and used across other activities as well.',
      details: [
        'Designed for the Türkiye – Japan project',
        'Gamified scenarios based on biological reasoning',
        'Reusable across other events and educational settings',
      ],
      image: './images/hero-botanical-micro.jpg',
      imageAlt: 'Cellular microscopy texture representing BiyoDedektif',
      externalUrl: SITE_META.bioDedektifUrl,
      externalLabel: 'Open Game',
    },
    {
      id: 'ethnoherba-zirve-on-calisma',
      index: '05',
      title: 'EthnoHerba & Summit Groundwork',
      category: 'Lab Preparation',
      dateLabel: 'Ongoing',
      location: 'Kadıköy Anatolian High School',
      summary:
        'Preliminary microscopic plant studies and trial experiments carried out ahead of the December 24 EthnoHerba exhibition and upcoming Science Summit.',
      details: [
        'Microscopic plant sectioning and slide work',
        'Pilot trials for exhibition and Summit break experiments',
      ],
      image: './images/lab-microscopy.jpg',
      imageAlt: 'Plant slide inspection under a microscope objective',
    },
  ],
  aboutContent: {
    eyebrow: 'Kadıköy Anatolian High School Biology Club',
    title: 'A biology club run by students, alive with experiments and observation.',
    heroImage: './images/botanic-garden.jpg',
    paragraphs: [
      'BiyoKal is the biology club of Kadıköy Anatolian High School. After a quieter period, we reactivated the club to build a productive community that does not merely read theory, but prepares slides in the lab, observes through microscopes, goes into the field, and shares what it learns across the school.',
      'Today we have active, scheduled, multifaceted projects underway. Our microscopic plant studies with EthnoHerba are progressing toward the December 24 exhibition; with the Türkiye leg of the Türkiye–Japan International Joint Science Project complete, our focus is now on the March 5–18, 2027 Japan phase. Alongside these, the Science Summit with case discussions and lab breaks, the Medicinal Aromatic Plants track, Science Fair preparations, and field trips continuously reinforce one another.',
      'What defines BiyoKal most clearly is how we work: every event, research effort, experiment setup, presentation, and digital tool (such as the BiyoDedektif game developed for the Japan project and used across other spaces) is carried out by students with teacher support. Taking ownership, learning from experimental setbacks, and making science clear are central to our daily practice.',
      'In this newly revitalized chapter, our past work forms a focused, intentional foundation—from the December 16, 2026 Erdem Öner talk to last year’s Science Fair and the completed Türkiye leg of our Japan exchange—strengthening the ground for even broader projects ahead.',
    ],
    principles: [
      {
        index: '01',
        title: 'Student-Led, Teacher-Supported',
        body: 'Project planning, lab preparation, and presentations are led by students, while teacher support ensures scientific rigor throughout.',
      },
      {
        index: '02',
        title: 'Observation & Practice',
        body: 'Microscopy, slide analysis, biochemistry and biophysics experiments, and nature field trips connect textbook concepts with real observation.',
      },
      {
        index: '03',
        title: 'Continuity & Sharing',
        body: 'Every outcome is shared with the school community through exhibitions, talks, the case-discussion Summit, and interactive tools like BiyoDedektif.',
      },
    ],
  },
  contactContent: {
    eyebrow: 'Contact & Location',
    title: 'Connect with BiyoKal.',
    subtitle:
      'Follow our Instagram account for announcements, event photography, upcoming sessions, and exhibition schedules.',
    instagramHandle: SITE_META.instagramHandle,
    instagramUrl: SITE_META.instagramUrl,
    locationTitle: 'Default Event Location',
    locationBody:
      'All BiyoKal projects, experiments, talks, and exhibitions outside the Türkiye–Japan International Joint Science Project route (Seoul, Sapporo, Kyoto, Tokyo) take place at Kadıköy Anatolian High School.',
    locationNote:
      'Aside from off-campus field trips (Saint Joseph, Botanical Garden, Fungi Trip), our main hub is Kadıköy Anatolian High School.',
    heroImage: './images/botanic-garden.jpg',
  },
};

const JA_DATA: LocalizedSiteData = {
  meta: {
    fullName: 'カドゥキョイ・アナトリア高校 生物学クラブ',
    school: 'Kadıköy Anadolu Lisesi',
    defaultLocation: 'カドゥキョイ・アナトリア高校',
    academicYear: '2026–2027',
  },
  routeTitles: {
    home: 'BiyoKal — カドゥキョイ・アナトリア高校 生物学クラブ',
    projects: 'プロジェクト — BiyoKal',
    about: '私たちについて — BiyoKal',
    latest: '最新情報 — BiyoKal',
    contact: 'お問い合わせ — BiyoKal',
    zirve: 'サミット — BiyoKal 科学サミット',
    japonya: '日本 — トルコ・日本 共同科学プロジェクト | BiyoKal',
    ethnoherba: 'EthnoHerba — 12月24日 展示会 | BiyoKal',
    basvuru: '申し込み — BiyoKal 科学サミット',
  },
  navItems: [
    { id: 'home', label: 'ホーム' },
    { id: 'projects', label: 'プロジェクト' },
    { id: 'about', label: '私たちについて' },
    { id: 'latest', label: '最新情報' },
    { id: 'contact', label: 'お問い合わせ' },
    { id: 'basvuru', label: '申し込み' },
    { id: 'zirve', label: 'サミット', isFeatured: true },
  ],
  ui: {
    homeAriaLabel: 'BiyoKal ホーム',
    navAriaLabel: 'メインナビゲーション',
    mobileNavAriaLabel: 'モバイルナビゲーション',
    menuOpenAria: 'メニューを開く',
    menuCloseAria: 'メニューを閉じる',
    specialPageBadge: '特設ページ',
    zirveCursorLabel: 'サミット',
    langSwitcherAria: '言語選択',
    footer: {
      description:
        '教員のサポートのもと生徒主体で進める実験、顕微鏡での植物観察、ケースディスカッション形式の科学サミット、そして国際共同科学プロジェクト。',
      menuHeading: 'メニュー',
      specialProjectsHeading: '特設プロジェクトページ',
      zirveLink: 'サミット — ケース討議と実験',
      japonyaLink: '日本 — 2027年3月5日〜18日 共同プロジェクト',
      ethnoherbaLink: 'EthnoHerba — 12月24日 展示会',
      gameBadge: 'ゲーム',
      gameLink: 'BiyoDedektif を開く',
      copyrightSuffix: 'カドゥキョイ・アナトリア高校 生物学クラブ',
      locationFooter:
        '日本プロジェクトのルート以外のすべての活動はカドゥキョイ・アナトリア高校で実施されます。',
      japonyaCursorLabel: '日本',
      ethnoCursorLabel: '12月24日',
      playCursorLabel: 'プレイ',
    },
    hero: {
      titleWords: ['観察', 'と', '実験', 'で、', '科学的', '好奇心', 'を育てる。'],
      italicWordIndices: [0, 2],
      description:
        'BiyoKalは、教員のサポートのもと生徒が主体となり、研究プロジェクト、顕微鏡植物観察、フィールドワーク、科学サミット、国際共同科学活動を通じてカドゥキョイ・アナトリア高校で活発に活動しています。',
      zirveCta: 'サミット特設ページへ',
      projectsCta: 'プロジェクトを見る',
      cursorLabel: '顕微鏡',
    },
    manifesto: {
      eyebrow: '私たちの姿勢',
      quoteLead: '「BiyoKalを再始動するにあたり、私たちが掲げた原則はただ一つ：',
      quoteItalic:
        '生物学を読むだけでなく、顕微鏡で観察し、ケースを議論し、現場で体験すること。',
      description:
        'すべての活動は、教員のサポートのもと生徒たち自身によってカドゥキョイ・アナトリア高校で計画・実施されています。',
      cta: '私たちについてへ',
    },
    home: {
      zirveBadge: '特設アクセス',
      zirveEyebrow: 'BiyoKalの主要プロジェクト',
      zirveTitleMain: '科学',
      zirveTitleItalic: 'サミット',
      zirveCursorOpen: 'サミットを開く',
      zirvePillFeature: 'テーマ別セッション・ケース討議・合間の実験',
      zirveCta: 'サミットページを開く',
      zirveHintPrefix: '上部メニューの',
      zirveHintStrong: 'サミット',
      zirveHintSuffix: 'タブからもアクセスできます。',
      zirveImgAlt: '科学サミットの実験台、顕微鏡、押し葉標本',
      featuredEyebrow: '個別案内ページ',
      featuredTitleMain: '注目の',
      featuredTitleItalic: 'プロジェクト',
      viewAllProjects: 'すべてのプロジェクトを見る',
      japonyaCta: '日本ページへ',
      japonyaCursorDetail: '詳細',
      japonyaImgCursor: '日本',
      ethnoCta: 'EthnoHerba ページへ',
      ethnoCursorOpen: '開く',
      ethnoImgCursor: '植物観察',
      playCursorLabel: 'プレイ',
      latestEyebrow: '最新情報 — 活動記録と計画',
      latestTitleMain: 'これまでの実績と',
      latestTitleItalic: '予定されている',
      latestTitleEnd: '活動',
      viewAllLatest: '最新情報ページをすべて見る',
      featuredTalkBadge: '注目の講演会',
      pastWorksLabel: '実績',
      viewAllPastWorks: '過去の活動をすべて見る',
      activitiesCountSuffix: '件の活動',
      openCursorLabel: '開く',
      followEyebrow: 'フォローする',
      followTitleLead: '最新のお知らせやイベント情報は',
      contactPageBtn: 'お問い合わせ',
    },
    projects: {
      eyebrow: 'プロジェクト — BiyoKalの活動分野',
      titleMain: '進行中および',
      titleItalic: '計画中の',
      titleEnd: 'プロジェクト',
      subtitle:
        'BiyoKalの3つの主要プロジェクトの個別案内ページへ直接アクセスできます。日本プロジェクトのために制作されたインタラクティブゲーム「BiyoDedektif」も各セクションから開けます。',
      gameBoxTitle: 'BiyoDedektif インタラクティブゲーム',
      openPageSuffix: 'ページを開く',
      otherHeadingEyebrow: 'その他のプログラム',
      otherHeadingMain: '年間計画の',
      otherHeadingItalic: '活動分野',
      seeDetailsInLatest: '詳細は最新情報ページでご覧いただけます',
      subActivitiesSuffix: '件の活動',
      seeDetailsBtn: '詳細を見る',
      playCursorLabel: 'プレイ',
    },
    about: {
      eyebrowPrefix: '私たちについて',
      imgAlt: '歴史的なガラス張りの植物温室と深い森の緑',
      whoWeAre: '私たちについて',
      sideTitleMain: '再始動した、',
      sideTitleItalic: '生徒主体の',
      sideTitleEnd: '科学コミュニティ',
      sideNotePrefix: 'すべての活動は教員のサポートのもと生徒によって',
      sideNoteSuffix: '内で実施されています。',
      ctaEyebrow: '活動を見る',
      ctaTitle: 'これまでの実績と今後の活動計画をすべてご覧いただけます。',
      projectsBtn: 'プロジェクト',
      latestBtn: '最新情報',
    },
    latest: {
      eyebrow: '最新情報 — 活動記録とプログラム',
      titleMain: 'これまでの実績、',
      titleItalic: '今後の予定',
      titleEnd: 'とプロジェクト',
      subtitlePrefix:
        'BiyoKalは再始動したばかりのため、現在は厳選された過去実績を掲載しています。日本渡航ルート以外の活動はすべて',
      subtitleSuffix: 'で実施されます。',
      filterAll: 'すべて',
      filterUpcoming: '予定・計画中',
      filterPast: 'これまでの実績',
      upcomingEyebrow: '01 — 予定・計画中',
      upcomingTitleMain: '注目の',
      upcomingTitleItalic: '主要プロジェクト',
      openSeparatePage: '個別ページを開く',
      programEyebrow: '活動プログラム — 4つの主要分野',
      programTitleMain: '計画されている',
      programTitleItalic: 'すべての活動',
      groupLabel: 'グループ',
      subActivityHeader: '活動項目・内容',
      itemsCountSuffix: '項目',
      notePrefix: '注記：',
      pastEyebrow: '02 — これまでの実績',
      pastTitleMain: '完了した',
      pastTitleItalic: '活動',
      openLinkFallback: 'リンクを開く',
      playCursorLabel: 'プレイ',
    },
    contact: {
      eyebrowPrefix: 'お問い合わせ',
      igLabel: '公式Instagramアカウント',
      igDescription:
        'イベント告知、講演会情報、12月24日のEthnoHerba展示会、科学サミットの続報、日本プロジェクトの最新情報はInstagramでご覧いただけます。',
      imgAlt: 'カドゥキョイ・アナトリア高校 BiyoKal 植物研究スペース',
      quickNavLabel: 'クイックナビゲーション',
    },
    basvuru: { eyebrow: '科学サミット参加申し込み', formLanguageNote: '申し込みフォームはトルコ語です。', cta: 'サミットに申し込む' },
    zirve: {
      backToProjects: 'プロジェクトへ戻る',
      heroImgAlt: '科学サミットの実験台と顕微鏡',
      titlePrefix: '科学',
      conceptEyebrow: 'イベント構成',
      conceptTitleMain: '議論と',
      conceptTitleItalic: '実験',
      conceptTitleEnd: 'を一つの流れに',
      secondaryImgAlt: '実験ステーション用の試験管とクロロフィル抽出液',
      locationAndNoticeLabel: '開催場所・告知',
      flowEyebrow: '準備とプログラムの流れ',
      flowTitleMain: '事前準備から',
      flowTitleItalic: 'ケース討議の成果へ',
      otherProjectsEyebrow: 'その他の特設プロジェクト',
      otherProjectsTitle: '日本およびEthnoHerbaのページもぜひご覧ください。',
      japonyaBtn: '日本',
      ethnoBtn: 'EthnoHerba',
      ethnoCursorLabel: '12月24日',
    },
    japonya: {
      backToProjects: 'プロジェクトへ戻る',
      heroImgAlt: '日本の植物園と森に囲まれた鳥居の小道',
      completedBadge: '完了',
      nextPhaseBadge: '次のステップ',
      routeEyebrow: 'ルートと宿泊日程',
      routeTitleItalic: '渡航計画',
      stopLabel: '滞在地',
      scientificCenterBadge: ' • 科学プログラム拠点',
      scientificProgramEyebrow: '科学プログラム',
      culturalQuote: '歴史的建造物、伝統芸術、食文化、そして現代の都市生活。',
      gameEyebrow: 'インタラクティブゲーム',
      playCursorLabel: 'プレイ',
    },
    ethnoherba: {
      backToProjects: 'プロジェクトへ戻る',
      heroImgAlt: 'EthnoHerba研究の顕微鏡下における植物プレパラート',
      exhibitionBadgePrefix: '展示会：',
      contentEyebrow: '共同研究の内容',
      contentTitleMain: '顕微鏡操作と',
      contentTitleItalic: '植物観察',
      img1Alt: '植物の葉の細胞・葉脈構造',
      img1Cursor: '細胞構造',
      img2Alt: 'シダ、ユーカリ、モンステラのマクロ植物テクスチャ',
      img2Cursor: '植物標本',
      dateLocationEyebrow: '展示日程・会場',
      goToLatest: '最新情報を見る',
    },
  },
  heroSpecimens: [
    {
      id: 'specimen-01',
      index: '01',
      label: '植物組織',
      caption: '葉の表面にカーソルを動かすと、その下にある細胞の顕微鏡レイヤーが現れます。',
      baseImage: './images/hero-botanical-macro.jpg',
      revealImage: './images/hero-botanical-micro.jpg',
      metaRight: 'マクロ → 顕微鏡断面',
    },
    {
      id: 'specimen-02',
      index: '02',
      label: '標本・展示',
      caption: 'EthnoHerbaとの共同研究でプレパラート観察と12月24日の展示会準備が進んでいます。',
      baseImage: './images/lab-microscopy.jpg',
      revealImage: './images/hero-botanical-micro.jpg',
      metaRight: 'EthnoHerba • 12月24日',
    },
    {
      id: 'specimen-03',
      index: '03',
      label: 'フィールド・生態',
      caption: 'カドゥキョイ・アナトリア高校の実験室から植物園や自然観察ルートへ。',
      baseImage: './images/botanic-garden.jpg',
      revealImage: './images/field-fungi-forest.jpg',
      metaRight: 'カドゥキョイ・アナトリア高校',
    },
  ],
  homeOverviewItems: [
    { value: '3', label: '主要科学プロジェクト', detail: 'サミット・日本・EthnoHerba' },
    { value: '23', label: '計画中の活動項目', detail: '4つの主要プログラム分野' },
    { value: '3月5–18日', label: '日本渡航フェーズ', detail: 'ソウル・札幌・京都・東京（2027年）' },
    { value: '12月24日', label: 'EthnoHerba 展示会', detail: 'カドゥキョイ・アナトリア高校' },
  ],
  marqueeTopics: [
    '科学サミット',
    'ケースディスカッション',
    'トルコ・日本 共同科学プロジェクト',
    '立命館慶祥',
    'EthnoHerba 展示会 • 12月24日',
    '顕微鏡プレパラート観察',
    '薬用・芳香植物',
    'サイエンスフェア',
    'BiyoDedektif',
    'BioAI 大学パネル',
    'カドゥキョイ・アナトリア高校',
  ],
  flagshipProjects: [
    {
      id: 'zirve',
      index: '01',
      title: '科学サミット',
      subtitle: 'ケースディスカッションと体験実験セッション',
      dateLabel: '2027年4月17日〜18日',
      status: '準備中',
      location: 'カドゥキョイ・アナトリア高校',
      summary:
        'BiyoKal今期最大規模の企画です。厳選された生物学テーマの深いセッション、実社会のシナリオを用いたケース（事例）ディスカッション、そしてセッション間の体験実験ステーションを組み合わせます。',
      image: './images/zirve-lab.jpg',
      imageAlt: 'カドゥキョイ・アナトリア高校 科学サミットの実験台と顕微鏡',
      tags: ['ケース討議', '合間の実験', 'テーマセッション'],
      cursorMode: 'zirve',
      cursorLabel: 'サミット',
    },
    {
      id: 'japonya',
      index: '02',
      title: '日本',
      subtitle: 'トルコ・日本 国際共同科学プロジェクト',
      dateLabel: '2027年3月5日〜18日',
      status: 'トルコ受入完了',
      location: 'ソウル • 札幌 • 京都 • 東京',
      summary:
        '日本の生徒たちをトルコに迎えて共同活動を行ったトルコフェーズは無事に完了しました。次は2027年3月5日〜18日にトルコの生徒が訪日し、立命館慶祥の生徒たちとの7日間の共同科学プロジェクトおよび文化体験プログラムに参加します。',
      image: './images/japonya-botanical.jpg',
      imageAlt: '日本の植物園と森に囲まれた鳥居の道',
      tags: ['立命館慶祥', '7日間ラボ', '文化交流'],
      cursorMode: 'card',
      cursorLabel: '詳細',
      externalGameUrl: SITE_META.bioDedektifUrl,
      externalGameLabel: 'BiyoDedektif を開く',
      externalGameNote:
        'この推理ゲームは日本プロジェクトのために開発されましたが、生物学的推論とインタラクティブな学習を目的として、今後もさまざまなイベントや場で活用されます。',
    },
    {
      id: 'ethnoherba',
      index: '03',
      title: 'EthnoHerba',
      subtitle: '顕微鏡植物観察と共同展示会',
      dateLabel: '展示会：12月24日',
      status: '進行中',
      location: 'カドゥキョイ・アナトリア高校',
      summary:
        'EthnoHerbaとの共同研究として、顕微鏡操作、プレパラート作製と観察、そして植物の実践的な調査を行っています。制作した成果物は12月24日にカドゥキョイ・アナトリア高校で展示されます。',
      image: './images/lab-microscopy.jpg',
      imageAlt: 'EthnoHerba研究のため顕微鏡下で植物プレパラートを観察する様子',
      tags: ['顕微鏡操作', 'プレパラート観察', '12月24日展示会'],
      cursorMode: 'botanical',
      cursorLabel: '植物観察',
    },
  ],
  zirveContent: {
    eyebrow: 'BiyoKal 特設プロジェクト — カドゥキョイ・アナトリア高校',
    title: 'サミット',
    lead: 'BiyoKal最大の科学イベントである科学サミットでは、厳選された生物学テーマ、実社会のケース（事例）ディスカッション、そしてセッションの合間に行う実践的な実験を2日間にわたって展開します。',
    location: 'カドゥキョイ・アナトリア高校',
    status: '2027年4月17日〜18日 • 準備中',
    heroImage: './images/zirve-lab.jpg',
    secondaryImage: './images/science-fair-bench.jpg',
    pillars: [
      {
        index: '01',
        title: 'テーマ別セッション',
        body: '現代生物学の専門分野から選んだテーマを、構成されたプレゼンテーションと生徒同士の質疑応答で掘り下げます。',
      },
      {
        index: '02',
        title: 'ケース（事例）討議',
        body: '受け身で聴くだけでなく、実際の科学的事例を分析し、仮説を立て、根拠を評価しながら共同で解決策を考えます。',
      },
      {
        index: '03',
        title: 'セッション間の実験',
        body: '理論的な議論の合間に直接ラボ実習へ移り、顕微鏡観察やミニ実験ステーションで議論の内容を具体的に体験します。',
      },
    ],
    flowSteps: [
      {
        phase: 'フェーズ 01',
        title: '事前研究と準備',
        description: '生徒チームがサミットで扱う顕微鏡植物研究や実験プロトコルを準備します。',
      },
      {
        phase: 'フェーズ 02',
        title: 'テーマ＆ケースセッション',
        description: 'オープニングセッションでテーマを提示し、グループごとにケースディスカッションを進めます。',
      },
      {
        phase: 'フェーズ 03',
        title: '合間の実験ステーション',
        description: 'カドゥキョイ・アナトリア高校にて、セッション間に体験実験と観察アクティビティを提供します。',
      },
      {
        phase: 'フェーズ 04',
        title: 'まとめと共有',
        description: 'ケース討議の成果を集約し、科学的な考察を共有して次期の活動へとつなげます。',
      },
    ],
    note: '科学サミットの全セッションおよび実験はカドゥキョイ・アナトリア高校で開催されます。最新日程は @biyokal でお知らせします。',
  },
  japanStops: [
    {
      id: 'seul',
      city: 'ソウル',
      jpLabel: 'Seoul',
      dates: '3月5日〜7日',
      nights: '2泊',
      summary: '韓国での最初の滞在地。歴史的スポット、伝統文化、現地グルメ、現代的な都市生活に触れる探索プログラム。',
    },
    {
      id: 'sapporo',
      city: '札幌',
      jpLabel: 'Sapporo',
      dates: '3月7日〜13日',
      nights: '6泊',
      summary:
        'プログラムの科学拠点。立命館慶祥の生徒たちとの共同科学プロジェクト、実験、実験設計、データ分析、発表を行います。',
    },
    {
      id: 'kyoto',
      city: '京都',
      jpLabel: 'Kyoto',
      dates: '3月13日〜15日',
      nights: '2泊',
      summary: '日本の歴史的な街並み、伝統芸術、庭園や建築文化を観察・体験する文化探索。',
    },
    {
      id: 'tokyo',
      city: '東京',
      jpLabel: 'Tokyo',
      dates: '3月15日〜17日',
      nights: '2泊',
      summary: '現代都市・科学・文化スポットをめぐる締めくくりの滞在。3月18日に帰国予定です。',
    },
  ],
  japonyaContent: {
    eyebrow: '国際共同科学プロジェクト',
    title: '日本',
    subtitle: 'トルコ・日本 国際共同科学プロジェクト',
    dateRange: '2027年3月5日〜18日',
    partnerSchool: '立命館慶祥',
    heroImage: './images/japonya-botanical.jpg',
    phaseSummary: {
      completedTitle: '完了フェーズ — トルコ受入',
      completedBody:
        '日本の生徒たちをトルコにお迎えし、学校・市内見学や共同アクティビティを実施したトルコフェーズは無事に完了しました。',
      upcomingTitle: '今後のフェーズ — 日本渡航（2027年3月5日〜18日）',
      upcomingBody:
        '次はトルコの生徒たちが訪日し、文化・科学交流に参加。実験室で同世代の仲間とデータを収集し、研究発表を行います。',
    },
    scientificProgram: {
      title: '7日間の共同科学プロジェクト',
      description:
        '立命館慶祥の生徒とともに実施する7日間の共同科学プロジェクトでは、実験室での実習、実験設計、データ分析、そして研究成果の科学的発表を行います。',
      highlights: [
        '立命館慶祥の生徒との7日間の共同研究',
        '実験室での実践的な研究活動',
        '実験設計と対照条件の設定',
        'データ分析・考察・科学プレゼンテーション',
      ],
    },
    culturalProgram: {
      title: '文化探索',
      description: 'ルート各地で、韓国と日本の歴史的建造物、伝統芸術、食文化、現代の都市生活を体験します。',
    },
    gameInfo: {
      title: 'BiyoDedektif — プロジェクト開発インタラクティブゲーム',
      body: 'トルコ・日本プロジェクトのために開発されたBiyoDedektifは、生物学的な手がかりを組み合わせて事件を解決する推理ゲームです。日本プロジェクトをきっかけに作られましたが、クラブの他のイベントや学びの場でも活用されています。',
      url: SITE_META.bioDedektifUrl,
      ctaLabel: 'BiyoDedektif を開く',
    },
  },
  ethnoherbaContent: {
    eyebrow: '共同植物・顕微鏡研究',
    title: 'EthnoHerba',
    exhibitionDate: '12月24日',
    location: 'カドゥキョイ・アナトリア高校',
    lead: 'EthnoHerbaとの共同研究では植物組織を詳しく観察し、顕微鏡操作、プレパラート作製、観察実践を通じて科学展示を作り上げます。',
    heroImage: './images/lab-microscopy.jpg',
    secondaryImage: './images/hero-botanical-micro.jpg',
    tertiaryImage: './images/hero-botanical-macro.jpg',
    focusAreas: [
      {
        index: '01',
        title: '顕微鏡操作',
        body: '植物標本から切片を作製し、光学顕微鏡でピントを合わせ、細胞構造を体系的に観察します。',
      },
      {
        index: '02',
        title: 'プレパラート観察',
        body: 'スライドガラスとカバーガラスの作製、組織の比較観察、植物種ごとの特徴的な構造の記録を行います。',
      },
      {
        index: '03',
        title: '植物に関する研究',
        body: '薬用・民族植物学的に重要な植物の形態構造や活用背景、展示用の視覚記録を研究します。',
      },
    ],
    exhibitionNote:
      '共同研究で得られたプレパラート観察記録と植物標本は、12月24日にカドゥキョイ・アナトリア高校で開催される展示会で公開されます。',
  },
  planGroups: [
    {
      id: 'tibbi-aromatik-bitkiler',
      index: '01',
      category: '薬用・芳香植物',
      summary:
        '神経科学をテーマにした発表から4週間のワークショップ、広報制作、展示会、そして県・地区教育局（MEM）参加の大型カンファレンスまで続く多段階ボタニカルプログラム。',
      image: './images/hero-botanical-macro.jpg',
      imageAlt: '薬用・芳香植物の葉、シダ、ユーカリ',
      location: 'カドゥキョイ・アナトリア高校',
      items: [
        { id: 'tab-1', title: '科学発表（神経科学）', description: '神経科学に焦点を当てた科学プレゼンテーションの準備と発表。' },
        { id: 'tab-2', title: 'デジタル計画', description: '進行と運営に関するデジタル計画の作成。' },
        { id: 'tab-3', title: 'ワークショップ活動', description: '4週間にわたって実施する連続ワークショップ。' },
        { id: 'tab-4', title: '掲示・ポスター・冊子制作', description: '視覚・文章による広報資料（掲示物、ポスター、冊子）の設計・制作。' },
        { id: 'tab-5', title: '展示会', description: '制作した成果物や研究内容の展示。' },
        { id: 'tab-6', title: '総まとめと発表', description: 'これまでの活動内容を統合した包括的なプレゼンテーション。' },
        {
          id: 'tab-7',
          title: '大型カンファレンス',
          description: 'プロジェクト成果を大規模カンファレンスで共有。',
          note: '県・地区教育局（MEM）が参加予定です。',
        },
      ],
    },
    {
      id: 'bilim-senligi',
      index: '02',
      category: 'サイエンスフェア',
      summary:
        '顕微鏡ブースから循環器・生化学・神経科学・生物物理の実演、インタラクティブな生物学ゲーム、パネル討議・カンファレンスまで幅広いフェア企画。',
      image: './images/science-fair-bench.jpg',
      imageAlt: 'サイエンスフェア用の試験管、クロロフィル抽出液、実験ガラス器具',
      location: 'カドゥキョイ・アナトリア高校',
      items: [
        { id: 'bs-1', title: '顕微鏡ワーク', description: '顕微鏡ブースと観察体験活動。' },
        { id: 'bs-2', title: '循環器研究ブース', description: '循環器分野に関する実演と解説。' },
        { id: 'bs-3', title: 'カンファレンス運営', description: 'サイエンスフェア内でのカンファレンス発表。' },
        { id: 'bs-4', title: '生化学ブース・研究', description: '生化学に関する実験と展示コンテンツ。' },
        { id: 'bs-5', title: '神経科学ブース・研究', description: '神経科学分野の実演と発表。' },
        { id: 'bs-6', title: 'ゲーム設計・イベント', description: '来場者向けのインタラクティブな生物学ゲーム。' },
        { id: 'bs-7', title: 'パネル運営', description: '指定テーマによるパネルセッションの実施。' },
        { id: 'bs-8', title: '生物物理研究', description: '生物物理の実験と発表準備。' },
      ],
    },
    {
      id: 'geziler',
      index: '03',
      category: 'フィールドワーク・見学',
      summary: '教室と実験室の外に出て、植物種、菌類生態系、科学文化遺産を現地で観察するフィールドトリップ。',
      image: './images/field-fungi-forest.jpg',
      imageAlt: '森の地面の苔と野生キノコの観察',
      location: 'フィールドワーク — イスタンブール（BiyoKal / カドゥキョイ・アナトリア高校）',
      items: [
        { id: 'gz-1', title: 'サン・ジョゼフ訪問', description: '文化・科学フィールド見学。' },
        { id: 'gz-2', title: '植物園見学', description: '植物種の観察と現地学習。' },
        { id: 'gz-3', title: 'キノコ観察ツアー', description: '自然の中での菌類観察とフィールド調査。' },
      ],
    },
    {
      id: 'ayri-ozel-calismalar',
      index: '04',
      category: '特別・個別研究',
      summary: '認定証管理、救急救命講習、酵素変換ラボ研究、個別メンタリング研究、そしてBioAIをテーマにした大学パネル。',
      image: './images/lab-microscopy.jpg',
      imageAlt: '特別実験・顕微鏡作業',
      location: 'カドゥキョイ・アナトリア高校',
      items: [
        { id: 'ao-1', title: '認定証とグループ管理', description: '認定証の発行管理とグループ活動の調整。' },
        { id: 'ao-2', title: '救急救命講習プログラム', description: 'クラブメンバー向けの応急手当トレーニングと資格取得。' },
        { id: 'ao-3', title: '酵素変換プロジェクト', description: '実験室で行う酵素変換に関する研究プロジェクト。' },
        { id: 'ao-4', title: '特別指導プロジェクト', description: '専任の指導を受けながら進める個別研究。' },
        { id: 'ao-5', title: '大学パネル（BioAI）', description: '生物学とAI（BioAI）に焦点を当てた大学パネルディスカッション。' },
      ],
    },
  ],
  pastWorks: [
    {
      id: 'erdem-oner-soylesisi',
      index: '01',
      title: 'エルデム・オネル講演会「食品安全と健康」',
      category: '講演会',
      dateLabel: '2026年12月16日（水）• 11:00',
      location: '講堂（カドゥキョイ・アナトリア高校）',
      summary:
        '食品技師・食品安全専門家のエルデム・オネル氏（SNSフォロワー57.1万人）をBiyoKalとして本校にお迎えしました。',
      details: [
        'テーマ：食品安全と健康',
        '講師：エルデム・オネル氏 — 食品技師・食品安全専門家（フォロワー57.1万人）',
        '日時：2026年12月16日（水）11:00',
        '会場：カドゥキョイ・アナトリア高校 講堂',
      ],
      image: './images/botanic-garden.jpg',
      imageAlt: '食品安全と自然植物生態系を象徴する温室',
      highlight: true,
    },
    {
      id: 'gecen-yil-bilim-senligi',
      index: '02',
      title: '昨年のサイエンスフェア',
      category: 'サイエンスフェア',
      dateLabel: '前期',
      location: 'カドゥキョイ・アナトリア高校',
      summary:
        '各種実験、顕微鏡観察、血液型判定デモ、物理実験を実施した校内フェア。活動写真はクラブのアーカイブに保管されています。',
      details: [
        '体験型実験ブースと実演',
        '顕微鏡観察',
        '血液型判定デモ',
        '物理実験と生徒の参加',
        'イベント写真はクラブアーカイブに保存済み',
      ],
      image: './images/science-fair-bench.jpg',
      imageAlt: 'サイエンスフェアの実験器具',
    },
    {
      id: 'turkiye-japonya-turkiye-asamasi',
      index: '03',
      title: 'トルコ・日本プロジェクト（トルコ受入）',
      category: '国際プロジェクト',
      dateLabel: '完了',
      location: 'カドゥキョイ・アナトリア高校 / イスタンブール',
      summary:
        '共同科学プロジェクトの第1段階として日本の生徒をトルコにお迎えし、学校見学や市内観光、共同活動を実施しました。',
      details: [
        '日本の生徒のトルコ受入',
        '共同見学・交流・科学イベント',
        '次のステップ：2027年3月5日〜18日 日本渡航',
      ],
      image: './images/japonya-botanical.jpg',
      imageAlt: 'トルコ・日本共同プロジェクトを象徴する植物ビジュアル',
    },
    {
      id: 'biyodedektif-oyunu',
      index: '04',
      title: 'BiyoDedektif ゲーム',
      category: 'デジタル・体験型',
      dateLabel: '公開中',
      location: 'オンライン / イベント会場',
      summary:
        '日本プロジェクトのために開発されたインタラクティブ推理ゲーム。制作・テストを経て、他のイベントや場でも活用されています。',
      details: [
        'トルコ・日本プロジェクト向けに設計',
        '生物学的推論に基づくゲームシナリオ',
        '他のイベントや教育の場でも活用可能',
      ],
      image: './images/hero-botanical-micro.jpg',
      imageAlt: 'BiyoDedektifを象徴する細胞顕微鏡テクスチャ',
      externalUrl: SITE_META.bioDedektifUrl,
      externalLabel: 'ゲームを開く',
    },
    {
      id: 'ethnoherba-zirve-on-calisma',
      index: '05',
      title: 'EthnoHerba・サミット事前準備',
      category: '実験準備',
      dateLabel: '進行中',
      location: 'カドゥキョイ・アナトリア高校',
      summary:
        '12月24日のEthnoHerba展示会および今後の科学サミットに向けて、顕微鏡での植物観察と予備実験を行いました。',
      details: ['植物切片の作製とプレパラート研究', '展示会・サミット実験の予備試行'],
      image: './images/lab-microscopy.jpg',
      imageAlt: '顕微鏡対物レンズ下の植物プレパラート',
    },
  ],
  aboutContent: {
    eyebrow: 'カドゥキョイ・アナトリア高校 生物学クラブ',
    title: '生徒が主体となり、実験と観察で息づく生物学クラブ。',
    heroImage: './images/botanic-garden.jpg',
    paragraphs: [
      'BiyoKalはカドゥキョイ・アナトリア高校で活動する生物学クラブです。落ち着いた時期を経て活動を再始動し、教科書を読むだけでなく、実験室でプレパラートを作り、顕微鏡を覗き、フィールドに出て、学んだことを校内に共有する実践的なコミュニティを築きました。',
      '現在、日程が定まった多角的なプロジェクトが同時進行しています。EthnoHerbaとの顕微鏡植物観察は12月24日の展示会へと向かっており、トルコ・日本国際共同科学プロジェクトはトルコ受入が完了し、2027年3月5日〜18日の日本渡航フェーズに注力しています。さらにケース討議と実験を伴う科学サミット、薬用・芳香植物プログラム、サイエンスフェア準備、自然観察ツアーが互いに連携しています。',
      'BiyoKalの最大の特徴は活動の進め方にあります。イベント運営、研究、実験準備、発表、そしてデジタル教材（日本プロジェクトのために制作され、他の場でも活用されるBiyoDedektifゲームなど）のすべてが、教員のサポートのもと生徒たち自身の手で進められています。',
      '再始動した今、2026年12月16日のエルデム・オネル講演会から昨年のサイエンスフェア、完了したトルコ・日本プロジェクトの受入まで、確かな実績を土台としてより大きなプロジェクトへと前進しています。',
    ],
    principles: [
      {
        index: '01',
        title: '生徒の創造と教員の支援',
        body: 'プロジェクトの企画・実験準備・発表は生徒が主体的に担い、教員のサポートによって科学的な正確さを保ちます。',
      },
      {
        index: '02',
        title: '観察と実践',
        body: '顕微鏡観察、プレパラート作製、生化学・生物物理実験、自然観察ツアーを通じて、教科書の知識を現場で確かめます。',
      },
      {
        index: '03',
        title: '継続と共有',
        body: '展示会、講演会、ケース討議型サミット、そしてBiyoDedektifのような教材を通じて、成果を学校全体と共有します。',
      },
    ],
  },
  contactContent: {
    eyebrow: 'お問い合わせ・アクセス',
    title: 'BiyoKalとつながる。',
    subtitle: 'イベント告知、活動写真、今後のセッションや展示日程は公式Instagramでご確認いただけます。',
    instagramHandle: SITE_META.instagramHandle,
    instagramUrl: SITE_META.instagramUrl,
    locationTitle: '主な活動場所',
    locationBody:
      'トルコ・日本 国際共同科学プロジェクトのルート（ソウル、札幌、京都、東京）以外のすべてのBiyoKalプロジェクト・実験・講演会・展示会は、カドゥキョイ・アナトリア高校で実施されます。',
    locationNote: '校外フィールドワーク（サン・ジョゼフ、植物園、キノコ観察）以外の拠点はカドゥキョイ・アナトリア高校です。',
    heroImage: './images/botanic-garden.jpg',
  },
};

export const LOCALIZED_DATA: Record<Language, LocalizedSiteData> = {
  tr: TR_DATA,
  en: EN_DATA,
  ja: JA_DATA,
};

export function getLocalizedData(lang: Language): LocalizedSiteData {
  return LOCALIZED_DATA[lang] || TR_DATA;
}
