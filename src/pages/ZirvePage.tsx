import { ArrowLeft, ArrowUpRight, FlaskConical, MapPin, MessageSquare } from 'lucide-react';
import { SITE_META } from '../data/biyokalData';
import { getLocalizedData } from '../data/translations';
import { useLanguage } from '../i18n/LanguageContext';
import { RouteId } from '../types';
import { RevealOnScroll } from '../components/RevealOnScroll';

interface ZirvePageProps {
  onNavigate: (route: RouteId) => void;
}

export function ZirvePage({ onNavigate }: ZirvePageProps) {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);
  const t = data.ui.zirve;
  const c = data.zirveContent;

  return (
    <div className="page-enter bg-[#0F2A1D]">
      <section className="relative min-h-[76vh] flex items-end overflow-hidden bg-[#0A1D14]">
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
              'linear-gradient(180deg, rgba(10, 29, 20, 0.52) 0%, rgba(90, 22, 33, 0.34) 48%, rgba(15, 42, 29, 0.98) 100%)',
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
              <span className="w-1.5 h-1.5 rounded-full bg-[#C7D6C9] animate-dot-pulse" />
              {c.status}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0A1D14]/70 border border-[#C7D6C9]/22 text-[#C7D6C9] text-xs">
              <MapPin className="w-3.5 h-3.5 text-[#9E2A3C]" />
              {c.location}
            </span>
          </div>

          <h1 className="type-hero text-[#EAF0EA] max-w-4xl">
            {t.titlePrefix} <span className="italic text-[#C7D6C9]">{c.title}</span>
          </h1>
          <p className="type-body-lg text-[#C7D6C9]/90 mt-6 max-w-[58ch]">{c.lead}</p>
          <button
            type="button"
            onClick={() => onNavigate('basvuru')}
            data-cursor="link"
            className="btn-fill-sweep mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold bg-[#5A1621] text-[#EAF0EA] border border-[#C7D6C9]/25"
            style={{ ['--sweep-bg' as string]: 'var(--color-cherry-soft)' }}
          >
            {data.ui.basvuru.cta}
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 md:py-28">
        <RevealOnScroll className="max-w-2xl mb-14">
          <p className="type-label text-[#9E2A3C] mb-3">{t.conceptEyebrow}</p>
          <h2 className="type-h2 text-[#EAF0EA]">
            {t.conceptTitleMain}{' '}
            <span className="italic text-[#C7D6C9]">{t.conceptTitleItalic}</span>{' '}
            {t.conceptTitleEnd}
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {c.pillars.map((pillar, idx) => (
            <RevealOnScroll key={pillar.index} delayMs={idx * 80}>
              <div className="h-full rounded-[20px] border border-[#C7D6C9]/15 bg-[#163828] p-8 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-xs font-semibold tracking-[0.1em] text-[#9E2A3C] mb-5">
                    {pillar.index}
                  </span>
                  <h3 className="font-serif-editorial text-3xl text-[#EAF0EA] leading-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#B2C3B5] leading-relaxed mt-4">{pillar.body}</p>
                </div>
                <div className="mt-8 pt-4 border-t border-[#C7D6C9]/12 flex items-center gap-2 text-xs text-[#8FA893]">
                  {idx === 1 ? (
                    <MessageSquare className="w-3.5 h-3.5 text-[#9E2A3C]" />
                  ) : (
                    <FlaskConical className="w-3.5 h-3.5 text-[#9E2A3C]" />
                  )}
                  <span>{c.location}</span>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <section className="bg-[#0A1D14] border-y border-[#C7D6C9]/12 py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <RevealOnScroll className="lg:col-span-5">
            <div className="rounded-[24px] overflow-hidden border border-[#C7D6C9]/15">
              <img
                src={c.secondaryImage}
                alt={t.secondaryImgAlt}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="mt-6 p-6 rounded-[16px] bg-[#163828]/70 border border-[#C7D6C9]/14">
              <p className="type-label text-[#9E2A3C] mb-2">{t.locationAndNoticeLabel}</p>
              <p className="text-sm text-[#C7D6C9] leading-relaxed">{c.note}</p>
            </div>
          </RevealOnScroll>

          <div className="lg:col-span-7">
            <RevealOnScroll>
              <p className="type-label text-[#8FA893] mb-3">{t.flowEyebrow}</p>
              <h2 className="type-h2 text-[#EAF0EA] mb-10">
                {t.flowTitleMain}{' '}
                <span className="italic text-[#C7D6C9]">{t.flowTitleItalic}</span>
              </h2>
            </RevealOnScroll>

            <div className="divide-y divide-[#C7D6C9]/14 border-t border-[#C7D6C9]/14">
              {c.flowSteps.map((step, idx) => (
                <RevealOnScroll key={step.phase} delayMs={idx * 65}>
                  <div className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6">
                    <div className="sm:col-span-3">
                      <span className="text-xs uppercase tracking-[0.09em] font-semibold text-[#9E2A3C]">
                        {step.phase}
                      </span>
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#EAF0EA]">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[#B2C3B5] leading-relaxed mt-2">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-20 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <p className="type-label text-[#8FA893] mb-1.5">{t.otherProjectsEyebrow}</p>
          <p className="font-serif-editorial text-2xl sm:text-3xl text-[#EAF0EA]">
            {t.otherProjectsTitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('japonya')}
            data-cursor="card"
            data-cursor-label={t.japonyaBtn}
            className="btn-fill-sweep rounded-full px-5 py-2.5 text-sm font-medium border border-[#C7D6C9]/28 text-[#EAF0EA] hover:text-[#0A1D14]"
            style={{ ['--sweep-bg' as string]: 'var(--color-sage-soft)' }}
          >
            {t.japonyaBtn}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('ethnoherba')}
            data-cursor="botanical"
            data-cursor-label={t.ethnoCursorLabel}
            className="btn-fill-sweep rounded-full px-5 py-2.5 text-sm font-medium border border-[#C7D6C9]/28 text-[#EAF0EA] hover:text-[#0A1D14]"
            style={{ ['--sweep-bg' as string]: 'var(--color-sage-soft)' }}
          >
            {t.ethnoBtn}
          </button>
          <a
            href={SITE_META.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="external"
            data-cursor-label="IG"
            className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium bg-[#5A1621] hover:bg-[#731D2B] text-[#EAF0EA] transition-colors"
          >
            {SITE_META.instagramHandle}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
