import { ArrowUpRight, Calendar, Compass, FlaskConical, Instagram, MapPin } from 'lucide-react';
import { SITE_META } from '../data/biyokalData';
import { getLocalizedData } from '../data/translations';
import { useLanguage } from '../i18n/LanguageContext';
import { RouteId } from '../types';
import { HeroSpotlight } from '../components/HeroSpotlight';
import { ParallaxManifesto } from '../components/ParallaxManifesto';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { VisionPillButton } from '../components/VisionPillButton';

interface HomePageProps {
  onNavigate: (route: RouteId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);
  const t = data.ui.home;
  const erdemTalk = data.pastWorks[0];
  const japanProject = data.flagshipProjects.find((p) => p.id === 'japonya')!;
  const ethnoProject = data.flagshipProjects.find((p) => p.id === 'ethnoherba')!;

  return (
    <div className="page-enter">
      {/* 1. Hero — Makro -> Mikro İmleç Spotlight */}
      <HeroSpotlight onNavigate={onNavigate} />

      {/* 2. İnce Bilgi Akış Şeridi */}
      <div className="w-full overflow-hidden border-y border-[#C7D6C9]/12 bg-[#0A1D14] py-3.5">
        <div className="animate-marquee flex items-center gap-10">
          {[...data.marqueeTopics, ...data.marqueeTopics].map((topic, idx) => (
            <span
              key={`${topic}-${idx}`}
              className="inline-flex items-center gap-10 text-xs uppercase tracking-[0.12em] text-[#8FA893] whitespace-nowrap"
            >
              <span>{topic}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#5A1621]" />
            </span>
          ))}
        </div>
      </div>

      {/* 3. Özet Rakamlar Şeridi */}
      <section className="bg-[#0F2A1D] border-b border-[#C7D6C9]/12">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 md:py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 lg:divide-x lg:divide-[#C7D6C9]/14">
            {data.homeOverviewItems.map((item, idx) => (
              <RevealOnScroll
                key={item.label}
                delayMs={idx * 70}
                className={idx > 0 ? 'lg:pl-8' : ''}
              >
                <p className="font-serif-editorial text-[clamp(2.2rem,3.6vw,3.1rem)] leading-none text-[#EAF0EA]">
                  {item.value}
                </p>
                <p className="text-sm font-semibold text-[#C7D6C9] mt-2">{item.label}</p>
                <p className="text-xs text-[#8FA893] mt-1">{item.detail}</p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Zirve Özel Erişim Alanı */}
      <section className="relative bg-[#163828] py-20 md:py-28 lg:py-32 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -left-32 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full opacity-35 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(90, 22, 33, 0.72) 0%, transparent 66%)',
          }}
        />
        <div className="relative max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <RevealOnScroll>
            <div className="rounded-[24px] overflow-hidden border border-[#C7D6C9]/18 bg-[#0A1D14] grid grid-cols-1 lg:grid-cols-12 shadow-2xl">
              <div
                onClick={() => onNavigate('zirve')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onNavigate('zirve')}
                data-cursor="zirve"
                data-cursor-label={t.zirveCursorOpen}
                className="lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] overflow-hidden group cursor-pointer"
              >
                <img
                  src={data.zirveContent.heroImage}
                  alt={t.zirveImgAlt}
                  className="absolute inset-0 w-full h-full object-cover specimen-img"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(125deg, rgba(90, 22, 33, 0.25) 0%, rgba(10, 29, 20, 0.55) 100%)',
                  }}
                />
                <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 bg-[#5A1621]/92 text-[#EAF0EA] text-[11px] font-semibold uppercase tracking-[0.08em] backdrop-blur-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C7D6C9] animate-dot-pulse" />
                  {t.zirveBadge}
                </div>
              </div>

              <div className="lg:col-span-6 p-7 sm:p-10 lg:p-14 flex flex-col justify-between">
                <div>
                  <p className="type-label text-[#9E2A3C] mb-3">{t.zirveEyebrow}</p>
                  <h2 className="type-h2 text-[#EAF0EA]">
                    {t.zirveTitleMain}{' '}
                    <span className="italic text-[#C7D6C9]">{t.zirveTitleItalic}</span>
                  </h2>
                  <p className="text-[#B2C3B5] text-sm sm:text-base leading-relaxed mt-5 max-w-[52ch]">
                    {data.zirveContent.lead}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-7 pt-6 border-t border-[#C7D6C9]/14 text-sm">
                    <div className="flex items-start gap-2.5 text-[#C7D6C9]">
                      <FlaskConical className="w-4 h-4 text-[#9E2A3C] shrink-0 mt-0.5" />
                      <span>{t.zirvePillFeature}</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-[#C7D6C9]">
                      <MapPin className="w-4 h-4 text-[#9E2A3C] shrink-0 mt-0.5" />
                      <span>{data.zirveContent.location}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 mt-9">
                  <VisionPillButton
                    label={t.zirveCta}
                    variant="cherry"
                    cursorMode="zirve"
                    cursorLabel={data.ui.zirveCursorLabel}
                    onClick={() => onNavigate('zirve')}
                  />
                  <span className="text-xs text-[#8FA893]">
                    {t.zirveHintPrefix}{' '}
                    <strong className="text-[#C7D6C9]">{t.zirveHintStrong}</strong>{' '}
                    {t.zirveHintSuffix}
                  </span>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 5. Asimetrik Editoryal Proje Vitrini */}
      <section className="bg-[#0F2A1D] py-20 md:py-28 lg:py-36">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-18">
            <div className="max-w-2xl">
              <p className="type-label text-[#8FA893] mb-3">{t.featuredEyebrow}</p>
              <h2 className="type-h2 text-[#EAF0EA]">
                {t.featuredTitleMain}{' '}
                <span className="italic text-[#C7D6C9]">{t.featuredTitleItalic}</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              data-cursor="link"
              className="self-start md:self-auto nav-link-underline text-sm font-medium text-[#C7D6C9] hover:text-[#EAF0EA] inline-flex items-center gap-1.5"
            >
              {t.viewAllProjects}
              <ArrowUpRight className="w-4 h-4 text-[#9E2A3C]" />
            </button>
          </RevealOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8">
            <RevealOnScroll className="lg:col-span-7 flex">
              <article className="group w-full rounded-[24px] overflow-hidden border border-[#C7D6C9]/15 bg-[#163828] flex flex-col">
                <div
                  onClick={() => onNavigate('japonya')}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && onNavigate('japonya')}
                  data-cursor="card"
                  data-cursor-label={t.japonyaImgCursor}
                  className="relative aspect-[16/10] overflow-hidden cursor-pointer"
                >
                  <img
                    src={japanProject.image}
                    alt={japanProject.imageAlt}
                    className="w-full h-full object-cover specimen-img"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D14]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3.5 py-1 rounded-full bg-[#0A1D14]/80 border border-[#C7D6C9]/20 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C7D6C9]">
                      {japanProject.dateLabel}
                    </span>
                    <span className="px-3.5 py-1 rounded-full bg-[#5A1621]/90 text-[11px] font-semibold text-[#EAF0EA]">
                      {japanProject.status}
                    </span>
                  </div>
                </div>
                <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="type-label text-[#8FA893] mb-2">
                      {japanProject.index} — {japanProject.location}
                    </p>
                    <h3 className="font-serif-editorial text-3xl sm:text-4xl text-[#EAF0EA]">
                      {japanProject.title}
                    </h3>
                    <p className="text-sm text-[#B2C3B5] leading-relaxed mt-3 max-w-[58ch]">
                      {japanProject.summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 mt-7 pt-5 border-t border-[#C7D6C9]/12">
                    <button
                      type="button"
                      onClick={() => onNavigate('japonya')}
                      data-cursor="card"
                      data-cursor-label={t.japonyaCursorDetail}
                      className="btn-fill-sweep rounded-full px-5 py-2.5 text-sm font-medium bg-[#0F2A1D] border border-[#C7D6C9]/25 text-[#EAF0EA] hover:text-[#0A1D14]"
                      style={{ ['--sweep-bg' as string]: 'var(--color-sage-soft)' }}
                    >
                      {t.japonyaCta}
                    </button>
                    <a
                      href={SITE_META.bioDedektifUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="game"
                      data-cursor-label={t.playCursorLabel}
                      className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium bg-[#5A1621] hover:bg-[#731D2B] text-[#EAF0EA] transition-colors"
                    >
                      BiyoDedektif
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            </RevealOnScroll>

            <RevealOnScroll delayMs={100} className="lg:col-span-5 flex">
              <article className="group w-full rounded-[24px] overflow-hidden border border-[#C7D6C9]/15 bg-[#163828] flex flex-col">
                <div
                  onClick={() => onNavigate('ethnoherba')}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && onNavigate('ethnoherba')}
                  data-cursor="botanical"
                  data-cursor-label={t.ethnoImgCursor}
                  className="relative aspect-[4/3] lg:aspect-auto lg:h-[290px] overflow-hidden cursor-pointer"
                >
                  <img
                    src={ethnoProject.image}
                    alt={ethnoProject.imageAlt}
                    className="w-full h-full object-cover specimen-img"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D14]/85 via-transparent to-transparent" />
                  <span className="absolute bottom-5 left-6 px-3.5 py-1 rounded-full bg-[#0A1D14]/80 border border-[#C7D6C9]/20 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C7D6C9]">
                    {ethnoProject.dateLabel}
                  </span>
                </div>
                <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="type-label text-[#8FA893] mb-2">
                      {ethnoProject.index} — {ethnoProject.location}
                    </p>
                    <h3 className="font-serif-editorial text-3xl sm:text-4xl text-[#EAF0EA]">
                      {ethnoProject.title}
                    </h3>
                    <p className="text-sm text-[#B2C3B5] leading-relaxed mt-3">
                      {ethnoProject.summary}
                    </p>
                  </div>
                  <div className="mt-7 pt-5 border-t border-[#C7D6C9]/12">
                    <button
                      type="button"
                      onClick={() => onNavigate('ethnoherba')}
                      data-cursor="botanical"
                      data-cursor-label={t.ethnoCursorOpen}
                      className="btn-fill-sweep rounded-full px-5 py-2.5 text-sm font-medium bg-[#0F2A1D] border border-[#C7D6C9]/25 text-[#EAF0EA] hover:text-[#0A1D14]"
                      style={{ ['--sweep-bg' as string]: 'var(--color-sage-soft)' }}
                    >
                      {t.ethnoCta}
                    </button>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 6. Parallax Manifesto Bölümü */}
      <ParallaxManifesto onNavigate={onNavigate} />

      {/* 7. Latest & Plan Özeti */}
      <section className="bg-[#0F2A1D] py-20 md:py-28 lg:py-32">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="type-label text-[#8FA893] mb-3">{t.latestEyebrow}</p>
              <h2 className="type-h2 text-[#EAF0EA]">
                {t.latestTitleMain}{' '}
                <span className="italic text-[#C7D6C9]">{t.latestTitleItalic}</span>{' '}
                {t.latestTitleEnd}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('latest')}
              data-cursor="link"
              className="self-start md:self-auto nav-link-underline text-sm font-medium text-[#C7D6C9] hover:text-[#EAF0EA] inline-flex items-center gap-1.5"
            >
              {t.viewAllLatest}
              <ArrowUpRight className="w-4 h-4 text-[#9E2A3C]" />
            </button>
          </RevealOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            <RevealOnScroll className="lg:col-span-5">
              <div className="h-full rounded-[20px] border border-[#C7D6C9]/15 bg-[#163828] p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="px-3 py-1 rounded-full bg-[#5A1621] text-[11px] font-semibold uppercase tracking-[0.06em] text-[#EAF0EA]">
                      {t.featuredTalkBadge}
                    </span>
                    <span className="text-xs text-[#8FA893]">{t.pastWorksLabel}</span>
                  </div>
                  <h3 className="font-serif-editorial text-3xl text-[#EAF0EA] leading-tight">
                    {erdemTalk.title}
                  </h3>
                  <p className="text-sm text-[#B2C3B5] leading-relaxed mt-4">{erdemTalk.summary}</p>
                  <div className="space-y-2 mt-6 text-xs text-[#C7D6C9]">
                    <p className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#9E2A3C]" />
                      {erdemTalk.dateLabel}
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#9E2A3C]" />
                      {erdemTalk.location}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('latest')}
                  data-cursor="link"
                  className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-[#EAF0EA] hover:text-[#C7D6C9] transition-colors self-start"
                >
                  {t.viewAllPastWorks}
                  <ArrowUpRight className="w-4 h-4 text-[#9E2A3C]" />
                </button>
              </div>
            </RevealOnScroll>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.planGroups.map((group, idx) => (
                <RevealOnScroll key={group.id} delayMs={idx * 60}>
                  <button
                    type="button"
                    onClick={() => onNavigate('latest')}
                    data-cursor="card"
                    data-cursor-label={t.openCursorLabel}
                    className="w-full h-full text-left rounded-[16px] border border-[#C7D6C9]/14 bg-[#0A1D14]/80 hover:bg-[#163828] p-6 transition-colors duration-300 flex flex-col justify-between gap-4 group"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#8FA893] mb-3">
                        <span className="font-semibold text-[#9E2A3C]">{group.index}</span>
                        <span>
                          {group.items.length} {t.activitiesCountSuffix}
                        </span>
                      </div>
                      <h3 className="font-serif-editorial text-2xl text-[#EAF0EA] group-hover:text-[#C7D6C9] transition-colors">
                        {group.category}
                      </h3>
                      <p className="text-xs text-[#B2C3B5] leading-relaxed mt-2 line-clamp-3">
                        {group.summary}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#C7D6C9]">
                      <Compass className="w-3.5 h-3.5 text-[#8FA893]" />
                      {data.meta.defaultLocation}
                    </span>
                  </button>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          <RevealOnScroll className="mt-12">
            <div className="rounded-[20px] border border-[#C7D6C9]/14 bg-[#0A1D14] px-7 py-8 sm:px-10 sm:py-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="type-label text-[#8FA893] mb-1.5">{t.followEyebrow}</p>
                <p className="font-serif-editorial text-2xl sm:text-3xl text-[#EAF0EA]">
                  {t.followTitleLead}{' '}
                  <span className="italic text-[#C7D6C9]">{SITE_META.instagramHandle}</span>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={SITE_META.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="external"
                  data-cursor-label="IG"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium bg-[#163828] border border-[#C7D6C9]/25 text-[#EAF0EA] hover:bg-[#1F4E38] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#9E2A3C]" />
                  {SITE_META.instagramHandle}
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  data-cursor="link"
                  className="rounded-full px-5 py-2.5 text-sm font-medium border border-[#C7D6C9]/22 text-[#C7D6C9] hover:text-[#EAF0EA] hover:border-[#C7D6C9]/50 transition-colors"
                >
                  {t.contactPageBtn}
                </button>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
