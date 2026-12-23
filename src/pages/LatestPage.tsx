import { useState } from 'react';
import { ArrowUpRight, Calendar, CheckCircle2, Info, MapPin } from 'lucide-react';
import { getLocalizedData } from '../data/translations';
import { useLanguage } from '../i18n/LanguageContext';
import { RouteId } from '../types';
import { RevealOnScroll } from '../components/RevealOnScroll';

interface LatestPageProps {
  onNavigate: (route: RouteId) => void;
}

type FilterTab = 'all' | 'upcoming' | 'past';

export function LatestPage({ onNavigate }: LatestPageProps) {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);
  const t = data.ui.latest;
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const showUpcoming = activeTab === 'all' || activeTab === 'upcoming';
  const showPast = activeTab === 'all' || activeTab === 'past';

  return (
    <div className="page-enter bg-[#0F2A1D] pt-28 sm:pt-32 lg:pt-36 pb-20 md:pb-28">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <header className="max-w-3xl pb-12 border-b border-[#C7D6C9]/14">
          <p className="type-label text-[#8FA893] mb-4 inline-flex items-center gap-2.5">
            <span className="w-6 h-px bg-[#9E2A3C]" />
            {t.eyebrow}
          </p>
          <h1 className="type-hero text-[#EAF0EA]">
            {t.titleMain} <span className="italic text-[#C7D6C9]">{t.titleItalic}</span>{' '}
            {t.titleEnd}
          </h1>
          <p className="type-body-lg text-[#B2C3B5] mt-6">
            {t.subtitlePrefix}{' '}
            {lang === 'ja' ? data.meta.defaultLocation : `${data.meta.defaultLocation}${t.subtitleSuffix}`}
            {lang === 'ja' ? t.subtitleSuffix : ''}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 mt-8">
            {(
              [
                { id: 'all', label: t.filterAll },
                { id: 'upcoming', label: t.filterUpcoming },
                { id: 'past', label: t.filterPast },
              ] as const
            ).map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  data-cursor="link"
                  className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.07em] transition-all duration-300 border ${
                    selected
                      ? 'bg-[#5A1621] text-[#EAF0EA] border-[#9E2A3C]'
                      : 'bg-[#0A1D14]/60 text-[#C7D6C9] border-[#C7D6C9]/18 hover:border-[#C7D6C9]/45'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </header>

        {showUpcoming && (
          <section className="py-16 md:py-22 border-b border-[#C7D6C9]/14">
            <RevealOnScroll className="mb-12">
              <p className="type-label text-[#9E2A3C] mb-2.5">{t.upcomingEyebrow}</p>
              <h2 className="type-h2 text-[#EAF0EA]">
                {t.upcomingTitleMain}{' '}
                <span className="italic text-[#C7D6C9]">{t.upcomingTitleItalic}</span>
              </h2>
            </RevealOnScroll>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-18">
              {data.flagshipProjects.map((project, idx) => (
                <RevealOnScroll key={project.id} delayMs={idx * 70}>
                  <article className="h-full rounded-[20px] border border-[#C7D6C9]/15 bg-[#163828] overflow-hidden flex flex-col justify-between">
                    <div>
                      <div
                        onClick={() => onNavigate(project.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => e.key === 'Enter' && onNavigate(project.id)}
                        data-cursor={project.cursorMode}
                        data-cursor-label={project.cursorLabel}
                        className="relative aspect-[16/10] overflow-hidden group cursor-pointer"
                      >
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          className="w-full h-full object-cover specimen-img"
                        />
                        <span className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-[#0A1D14]/82 border border-[#C7D6C9]/20 text-[11px] font-semibold text-[#C7D6C9]">
                          {project.dateLabel}
                        </span>
                      </div>
                      <div className="p-6 sm:p-7">
                        <p className="text-xs text-[#8FA893] inline-flex items-center gap-1.5 mb-2">
                          <MapPin className="w-3.5 h-3.5 text-[#9E2A3C]" />
                          {project.location}
                        </p>
                        <h3 className="font-serif-editorial text-3xl text-[#EAF0EA]">
                          {project.title}
                        </h3>
                        <p className="text-sm text-[#B2C3B5] leading-relaxed mt-3">
                          {project.summary}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[#C7D6C9]/12 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => onNavigate(project.id)}
                        data-cursor={project.cursorMode}
                        data-cursor-label={project.cursorLabel}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#EAF0EA] hover:text-[#C7D6C9]"
                      >
                        {t.openSeparatePage}
                        <ArrowUpRight className="w-4 h-4 text-[#9E2A3C]" />
                      </button>
                      <span className="text-[11px] uppercase tracking-[0.06em] text-[#8FA893]">
                        {project.index}
                      </span>
                    </div>
                  </article>
                </RevealOnScroll>
              ))}
            </div>

            <RevealOnScroll className="mb-10 mt-8">
              <p className="type-label text-[#8FA893] mb-2.5">{t.programEyebrow}</p>
              <h2 className="type-h2 text-[#EAF0EA]">
                {t.programTitleMain}{' '}
                <span className="italic text-[#C7D6C9]">{t.programTitleItalic}</span>
              </h2>
            </RevealOnScroll>

            <div className="space-y-8">
              {data.planGroups.map((group, groupIdx) => (
                <RevealOnScroll key={group.id} delayMs={groupIdx * 60}>
                  <article className="rounded-[24px] border border-[#C7D6C9]/15 bg-[#0A1D14]/85 overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#C7D6C9]/12 flex flex-col">
                        <div className="relative h-52 lg:h-56 overflow-hidden">
                          <img
                            src={group.image}
                            alt={group.imageAlt}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D14] via-transparent to-transparent" />
                          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#5A1621]/92 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#EAF0EA]">
                            {t.groupLabel} {group.index}
                          </span>
                        </div>
                        <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="font-serif-editorial text-3xl text-[#EAF0EA]">
                              {group.category}
                            </h3>
                            <p className="text-sm text-[#B2C3B5] leading-relaxed mt-3">
                              {group.summary}
                            </p>
                          </div>
                          <p className="mt-5 pt-4 border-t border-[#C7D6C9]/12 text-xs text-[#8FA893] flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#9E2A3C] shrink-0" />
                            <span>{group.location}</span>
                          </p>
                        </div>
                      </div>

                      <div className="lg:col-span-8 p-6 sm:p-8">
                        <div className="flex items-center justify-between text-xs uppercase tracking-[0.08em] text-[#8FA893] pb-4 border-b border-[#C7D6C9]/12 mb-2">
                          <span>{t.subActivityHeader}</span>
                          <span>
                            {group.items.length} {t.itemsCountSuffix}
                          </span>
                        </div>
                        <ul className="divide-y divide-[#C7D6C9]/10">
                          {group.items.map((item, idx) => (
                            <li
                              key={item.id}
                              className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
                            >
                              <div className="sm:col-span-5 flex items-baseline gap-2.5">
                                <span className="text-[11px] font-semibold text-[#9E2A3C] tabular-nums">
                                  {String(idx + 1).padStart(2, '0')}
                                </span>
                                <span className="text-sm font-semibold text-[#EAF0EA]">
                                  {item.title}
                                </span>
                              </div>
                              <div className="sm:col-span-7">
                                <p className="text-sm text-[#B2C3B5] leading-relaxed">
                                  {item.description}
                                </p>
                                {item.note && (
                                  <p className="mt-2 inline-flex items-start gap-1.5 rounded-lg bg-[#5A1621]/30 border border-[#9E2A3C]/40 px-3 py-1.5 text-xs text-[#EAF0EA]">
                                    <Info className="w-3.5 h-3.5 text-[#9E2A3C] shrink-0 mt-0.5" />
                                    <span>
                                      {t.notePrefix} {item.note}
                                    </span>
                                  </p>
                                )}
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </RevealOnScroll>
              ))}
            </div>
          </section>
        )}

        {showPast && (
          <section className="pt-16 md:pt-22">
            <RevealOnScroll className="mb-12">
              <p className="type-label text-[#8FA893] mb-2.5">{t.pastEyebrow}</p>
              <h2 className="type-h2 text-[#EAF0EA]">
                {t.pastTitleMain}{' '}
                <span className="italic text-[#C7D6C9]">{t.pastTitleItalic}</span>
              </h2>
            </RevealOnScroll>

            <div className="space-y-6">
              {data.pastWorks.map((item, idx) => (
                <RevealOnScroll key={item.id} delayMs={idx * 65}>
                  <article
                    className={`rounded-[22px] overflow-hidden border grid grid-cols-1 lg:grid-cols-12 ${
                      item.highlight
                        ? 'border-[#9E2A3C]/50 bg-[#163828]'
                        : 'border-[#C7D6C9]/14 bg-[#0A1D14]/75'
                    }`}
                  >
                    <div className="lg:col-span-4 relative min-h-[220px] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D14]/80 via-transparent to-transparent" />
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0A1D14]/85 border border-[#C7D6C9]/20 text-[11px] font-semibold uppercase tracking-[0.07em] text-[#C7D6C9]">
                        {item.index} / {item.category}
                      </span>
                    </div>

                    <div className="lg:col-span-8 p-7 sm:p-9 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#8FA893] mb-3">
                          {item.dateLabel && (
                            <span className="inline-flex items-center gap-1.5 text-[#C7D6C9]">
                              <Calendar className="w-3.5 h-3.5 text-[#9E2A3C]" />
                              {item.dateLabel}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#9E2A3C]" />
                            {item.location}
                          </span>
                        </div>

                        <h3 className="font-serif-editorial text-3xl sm:text-[2.15rem] text-[#EAF0EA] leading-tight">
                          {item.title}
                        </h3>
                        <p className="text-sm sm:text-[0.975rem] text-[#B2C3B5] leading-relaxed mt-3 max-w-[62ch]">
                          {item.summary}
                        </p>

                        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {item.details.map((detail) => (
                            <li
                              key={detail}
                              className="flex items-start gap-2 text-xs sm:text-sm text-[#C7D6C9]"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#8FA893] shrink-0 mt-0.5" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {item.externalUrl && (
                        <div className="mt-6 pt-5 border-t border-[#C7D6C9]/12">
                          <a
                            href={item.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="game"
                            data-cursor-label={t.playCursorLabel}
                            className="btn-fill-sweep inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold bg-[#5A1621] text-[#EAF0EA] border border-[#C7D6C9]/25"
                            style={{ ['--sweep-bg' as string]: 'var(--color-cherry-soft)' }}
                          >
                            {item.externalLabel || t.openLinkFallback}
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        </div>
                      )}
                    </div>
                  </article>
                </RevealOnScroll>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
