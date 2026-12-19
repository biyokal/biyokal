import { ArrowLeft, ArrowUpRight, Calendar, CheckCircle2, Gamepad2, Globe2, Microscope } from 'lucide-react';
import { getLocalizedData } from '../data/translations';
import { useLanguage } from '../i18n/LanguageContext';
import { RouteId } from '../types';
import { RevealOnScroll } from '../components/RevealOnScroll';

interface JaponyaPageProps {
  onNavigate: (route: RouteId) => void;
}

export function JaponyaPage({ onNavigate }: JaponyaPageProps) {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);
  const t = data.ui.japonya;
  const c = data.japonyaContent;

  return (
    <div className="page-enter bg-[#0F2A1D]">
      <section className="relative min-h-[78vh] flex items-end overflow-hidden bg-[#0A1D14]">
        <img
          src={c.heroImage}
          alt={t.heroImgAlt}
          className="absolute inset-0 w-full h-full object-cover hero-bg-enter"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10, 29, 20, 0.42) 0%, rgba(15, 42, 29, 0.56) 50%, rgba(15, 42, 29, 0.98) 100%)',
          }}
        />

        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-32 pb-16 md:pb-20">
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            data-cursor="link"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.08em] text-[#C7D6C9] hover:text-[#EAF0EA] mb-8 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {t.backToProjects}
          </button>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5A1621] text-[#EAF0EA] text-[11px] font-semibold uppercase tracking-[0.08em]">
              <Calendar className="w-3.5 h-3.5" />
              {c.dateRange}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0A1D14]/75 border border-[#C7D6C9]/22 text-[#C7D6C9] text-xs">
              <Globe2 className="w-3.5 h-3.5 text-[#8FA893]" />
              {c.partnerSchool}
            </span>
          </div>

          <h1 className="type-hero text-[#EAF0EA]">
            {c.title}
            <span className="italic text-[#C7D6C9] block text-[clamp(1.6rem,3vw,2.6rem)] mt-3 leading-tight">
              {c.subtitle}
            </span>
          </h1>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <RevealOnScroll>
            <div className="h-full rounded-[20px] border border-[#C7D6C9]/15 bg-[#163828] p-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#8FA893] mb-4">
                <CheckCircle2 className="w-4 h-4 text-[#C7D6C9]" />
                {t.completedBadge}
              </div>
              <h2 className="font-serif-editorial text-3xl text-[#EAF0EA]">
                {c.phaseSummary.completedTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#B2C3B5] leading-relaxed mt-4">
                {c.phaseSummary.completedBody}
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={80}>
            <div className="h-full rounded-[20px] border border-[#9E2A3C]/45 bg-[#0A1D14] p-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#9E2A3C] mb-4">
                <span className="w-2 h-2 rounded-full bg-[#9E2A3C] animate-dot-pulse" />
                {t.nextPhaseBadge}
              </div>
              <h2 className="font-serif-editorial text-3xl text-[#EAF0EA]">
                {c.phaseSummary.upcomingTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#B2C3B5] leading-relaxed mt-4">
                {c.phaseSummary.upcomingBody}
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-[#0A1D14] border-y border-[#C7D6C9]/12 py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
            <div>
              <p className="type-label text-[#8FA893] mb-3">{t.routeEyebrow}</p>
              <h2 className="type-h2 text-[#EAF0EA]">
                {c.dateRange} <span className="italic text-[#C7D6C9]">{t.routeTitleItalic}</span>
              </h2>
            </div>
            <p className="text-xs uppercase tracking-[0.1em] text-[#8FA893]">
              {data.japanStops.map((s) => s.city).join(' • ')}
            </p>
          </RevealOnScroll>

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {data.japanStops.map((stop, idx) => (
              <RevealOnScroll key={stop.id} delayMs={idx * 70}>
                <article
                  data-cursor="card"
                  data-cursor-label={stop.city}
                  className={`h-full rounded-[20px] p-7 border flex flex-col justify-between transition-colors ${
                    stop.id === 'sapporo'
                      ? 'bg-[#163828] border-[#9E2A3C]/50'
                      : 'bg-[#0F2A1D] border-[#C7D6C9]/14'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-5">
                      <span className="font-serif-editorial text-2xl text-[#8FA893]">
                        {stop.jpLabel}
                      </span>
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-[0.06em] px-2.5 py-1 rounded-full ${
                          stop.id === 'sapporo'
                            ? 'bg-[#5A1621] text-[#EAF0EA]'
                            : 'bg-[#163828] text-[#C7D6C9]'
                        }`}
                      >
                        {stop.nights}
                      </span>
                    </div>
                    <h3 className="font-serif-editorial text-4xl text-[#EAF0EA] leading-none">
                      {stop.city}
                    </h3>
                    <p className="text-sm font-medium text-[#C7D6C9] mt-2">{stop.dates}</p>
                    <p className="text-xs sm:text-sm text-[#B2C3B5] leading-relaxed mt-4">
                      {stop.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#C7D6C9]/12 text-[11px] uppercase tracking-[0.09em] text-[#8FA893]">
                    {t.stopLabel} 0{idx + 1}
                    {stop.id === 'sapporo' && t.scientificCenterBadge}
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <RevealOnScroll className="lg:col-span-7">
            <div className="h-full rounded-[24px] border border-[#C7D6C9]/15 bg-[#163828] p-8 sm:p-10">
              <div className="inline-flex items-center gap-2 type-label text-[#9E2A3C] mb-4">
                <Microscope className="w-4 h-4" />
                {t.scientificProgramEyebrow}
              </div>
              <h2 className="type-h2 text-[#EAF0EA]">{c.scientificProgram.title}</h2>
              <p className="text-sm sm:text-base text-[#B2C3B5] leading-relaxed mt-5">
                {c.scientificProgram.description}
              </p>

              <ul className="mt-7 space-y-3 border-t border-[#C7D6C9]/14 pt-6">
                {c.scientificProgram.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#C7D6C9]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9E2A3C] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealOnScroll>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <RevealOnScroll delayMs={70}>
              <div className="rounded-[24px] border border-[#C7D6C9]/15 bg-[#0A1D14] p-8">
                <p className="type-label text-[#8FA893] mb-3">{c.culturalProgram.title}</p>
                <p className="font-serif-editorial text-2xl sm:text-3xl text-[#EAF0EA] leading-snug">
                  {t.culturalQuote}
                </p>
                <p className="text-sm text-[#B2C3B5] leading-relaxed mt-4">
                  {c.culturalProgram.description}
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={120}>
              <div className="rounded-[24px] border border-[#9E2A3C]/50 bg-[#0A1D14] p-8">
                <div className="inline-flex items-center gap-2 type-label text-[#9E2A3C] mb-3">
                  <Gamepad2 className="w-4 h-4" />
                  {t.gameEyebrow}
                </div>
                <h3 className="font-serif-editorial text-3xl text-[#EAF0EA] leading-tight">
                  {c.gameInfo.title}
                </h3>
                <p className="text-sm text-[#B2C3B5] leading-relaxed mt-3">{c.gameInfo.body}</p>
                <a
                  href={c.gameInfo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="game"
                  data-cursor-label={t.playCursorLabel}
                  className="btn-fill-sweep mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold bg-[#5A1621] text-[#EAF0EA] border border-[#C7D6C9]/25"
                  style={{ ['--sweep-bg' as string]: 'var(--color-cherry-soft)' }}
                >
                  {c.gameInfo.ctaLabel}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </div>
  );
}
