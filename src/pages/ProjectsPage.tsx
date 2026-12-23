import { ArrowUpRight, Calendar, Gamepad2, MapPin } from 'lucide-react';
import { getLocalizedData } from '../data/translations';
import { useLanguage } from '../i18n/LanguageContext';
import { RouteId } from '../types';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { VisionPillButton } from '../components/VisionPillButton';

interface ProjectsPageProps {
  onNavigate: (route: RouteId) => void;
}

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);
  const t = data.ui.projects;

  return (
    <div className="page-enter bg-[#0F2A1D] pt-28 sm:pt-32 lg:pt-36 pb-20 md:pb-28">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <header className="max-w-3xl pb-14 md:pb-18 border-b border-[#C7D6C9]/14">
          <p className="type-label text-[#8FA893] mb-4 inline-flex items-center gap-2.5">
            <span className="w-6 h-px bg-[#9E2A3C]" />
            {t.eyebrow}
          </p>
          <h1 className="type-hero text-[#EAF0EA]">
            {t.titleMain} <span className="italic text-[#C7D6C9]">{t.titleItalic}</span>{' '}
            {t.titleEnd}
          </h1>
          <p className="type-body-lg text-[#B2C3B5] mt-6">{t.subtitle}</p>
        </header>

        <div className="space-y-14 md:space-y-20 py-14 md:py-20">
          {data.flagshipProjects.map((project, idx) => {
            const reversed = idx % 2 === 1;
            const isJapan = project.id === 'japonya';

            return (
              <RevealOnScroll key={project.id}>
                <article
                  className={`rounded-[24px] overflow-hidden border ${
                    project.id === 'zirve'
                      ? 'border-[#9E2A3C]/40 bg-[#0A1D14]'
                      : 'border-[#C7D6C9]/15 bg-[#163828]'
                  } grid grid-cols-1 lg:grid-cols-12`}
                >
                  <div
                    onClick={() => onNavigate(project.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && onNavigate(project.id)}
                    data-cursor={project.cursorMode}
                    data-cursor-label={project.cursorLabel}
                    className={`lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] overflow-hidden group cursor-pointer ${
                      reversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="absolute inset-0 w-full h-full object-cover specimen-img"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0A1D14]/80 via-[#0A1D14]/15 to-transparent"
                    />
                    <div className="absolute top-5 left-5 flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#0A1D14]/80 border border-[#C7D6C9]/20 text-[11px] font-semibold tracking-[0.06em] uppercase text-[#C7D6C9]">
                        {project.index} / {project.status}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between ${
                      reversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#8FA893] mb-4">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#9E2A3C]" />
                          {project.dateLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#9E2A3C]" />
                          {project.location}
                        </span>
                      </div>

                      <h2 className="type-h2 text-[#EAF0EA]">{project.title}</h2>
                      <p className="text-sm font-medium text-[#C7D6C9] mt-2">{project.subtitle}</p>
                      <p className="text-sm sm:text-[0.975rem] text-[#B2C3B5] leading-relaxed mt-5">
                        {project.summary}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-6">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-full text-[11px] font-medium border border-[#C7D6C9]/20 text-[#C7D6C9] bg-[#0F2A1D]/60"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {isJapan && project.externalGameUrl && (
                        <div className="mt-7 p-5 rounded-[16px] bg-[#0A1D14]/85 border border-[#9E2A3C]/45">
                          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#C7D6C9] mb-2">
                            <Gamepad2 className="w-4 h-4 text-[#9E2A3C]" />
                            {t.gameBoxTitle}
                          </div>
                          <p className="text-xs sm:text-sm text-[#B2C3B5] leading-relaxed mb-4">
                            {project.externalGameNote}
                          </p>
                          <a
                            href={project.externalGameUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="game"
                            data-cursor-label={t.playCursorLabel}
                            className="btn-fill-sweep inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold bg-[#5A1621] text-[#EAF0EA] border border-[#C7D6C9]/25 hover:border-[#C7D6C9]/60"
                            style={{ ['--sweep-bg' as string]: 'var(--color-cherry-soft)' }}
                          >
                            {project.externalGameLabel}
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        </div>
                      )}
                    </div>

                    <div className="mt-8 pt-6 border-t border-[#C7D6C9]/12 flex flex-wrap items-center gap-4">
                      <VisionPillButton
                        label={
                          lang === 'ja'
                            ? `${project.title}${t.openPageSuffix}`
                            : `${project.title} ${t.openPageSuffix}`
                        }
                        variant={project.id === 'zirve' ? 'cherry' : 'light'}
                        cursorMode={project.cursorMode}
                        cursorLabel={project.cursorLabel}
                        onClick={() => onNavigate(project.id)}
                      />
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>

        <section className="pt-14 border-t border-[#C7D6C9]/14">
          <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="type-label text-[#8FA893] mb-2">{t.otherHeadingEyebrow}</p>
              <h2 className="type-h2 text-[#EAF0EA]">
                {t.otherHeadingMain}{' '}
                <span className="italic text-[#C7D6C9]">{t.otherHeadingItalic}</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('latest')}
              data-cursor="link"
              className="nav-link-underline text-sm font-medium text-[#C7D6C9] hover:text-[#EAF0EA] inline-flex items-center gap-1.5 self-start md:self-auto"
            >
              {t.seeDetailsInLatest}
              <ArrowUpRight className="w-4 h-4 text-[#9E2A3C]" />
            </button>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {data.planGroups.map((group, idx) => (
              <RevealOnScroll key={group.id} delayMs={idx * 60}>
                <button
                  type="button"
                  onClick={() => onNavigate('latest')}
                  data-cursor="card"
                  data-cursor-label={data.navItems.find((n) => n.id === 'latest')?.label || ''}
                  className="w-full h-full text-left rounded-[16px] border border-[#C7D6C9]/14 bg-[#0A1D14]/70 hover:bg-[#163828] p-6 transition-colors flex flex-col justify-between gap-5"
                >
                  <div>
                    <span className="text-xs font-semibold text-[#9E2A3C]">{group.index}</span>
                    <h3 className="font-serif-editorial text-2xl text-[#EAF0EA] mt-2">
                      {group.category}
                    </h3>
                    <p className="text-xs text-[#B2C3B5] leading-relaxed mt-2.5">
                      {group.items.length} {t.subActivitiesSuffix} • {data.meta.defaultLocation}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#C7D6C9]">
                    {t.seeDetailsBtn} <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </RevealOnScroll>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
