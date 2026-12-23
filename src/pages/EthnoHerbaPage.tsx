import { ArrowLeft, Calendar, MapPin, Microscope } from 'lucide-react';
import { getLocalizedData } from '../data/translations';
import { useLanguage } from '../i18n/LanguageContext';
import { RouteId } from '../types';
import { RevealOnScroll } from '../components/RevealOnScroll';

interface EthnoHerbaPageProps {
  onNavigate: (route: RouteId) => void;
}

export function EthnoHerbaPage({ onNavigate }: EthnoHerbaPageProps) {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);
  const t = data.ui.ethnoherba;
  const c = data.ethnoherbaContent;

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
              'linear-gradient(180deg, rgba(10, 29, 20, 0.48) 0%, rgba(15, 42, 29, 0.62) 52%, rgba(15, 42, 29, 0.98) 100%)',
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
              {t.exhibitionBadgePrefix} {c.exhibitionDate}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0A1D14]/75 border border-[#C7D6C9]/22 text-[#C7D6C9] text-xs">
              <MapPin className="w-3.5 h-3.5 text-[#9E2A3C]" />
              {c.location}
            </span>
          </div>

          <h1 className="type-hero text-[#EAF0EA]">{c.title}</h1>
          <p className="type-body-lg text-[#C7D6C9]/90 mt-6 max-w-[58ch]">{c.lead}</p>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 md:py-28">
        <RevealOnScroll className="max-w-2xl mb-14">
          <p className="type-label text-[#8FA893] mb-3 inline-flex items-center gap-2">
            <Microscope className="w-3.5 h-3.5 text-[#9E2A3C]" />
            {t.contentEyebrow}
          </p>
          <h2 className="type-h2 text-[#EAF0EA]">
            {t.contentTitleMain}{' '}
            <span className="italic text-[#C7D6C9]">{t.contentTitleItalic}</span>
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {c.focusAreas.map((area, idx) => (
            <RevealOnScroll key={area.index} delayMs={idx * 80}>
              <div className="h-full rounded-[20px] border border-[#C7D6C9]/15 bg-[#163828] p-8 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold tracking-[0.1em] text-[#9E2A3C]">
                    {area.index}
                  </span>
                  <h3 className="font-serif-editorial text-3xl text-[#EAF0EA] mt-4">
                    {area.title}
                  </h3>
                  <p className="text-sm text-[#B2C3B5] leading-relaxed mt-3">{area.body}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <section className="bg-[#0A1D14] border-y border-[#C7D6C9]/12 py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            <RevealOnScroll className="lg:col-span-6">
              <div
                data-cursor="botanical"
                data-cursor-label={t.img1Cursor}
                className="group relative h-full min-h-[280px] rounded-[24px] overflow-hidden border border-[#C7D6C9]/15"
              >
                <img
                  src={c.secondaryImage}
                  alt={t.img1Alt}
                  className="w-full h-full object-cover specimen-img"
                />
              </div>
            </RevealOnScroll>
            <RevealOnScroll delayMs={80} className="lg:col-span-6">
              <div
                data-cursor="botanical"
                data-cursor-label={t.img2Cursor}
                className="group relative h-full min-h-[280px] rounded-[24px] overflow-hidden border border-[#C7D6C9]/15"
              >
                <img
                  src={c.tertiaryImage}
                  alt={t.img2Alt}
                  className="w-full h-full object-cover specimen-img"
                />
              </div>
            </RevealOnScroll>
          </div>

          <RevealOnScroll className="mt-10">
            <div className="rounded-[24px] border border-[#9E2A3C]/45 bg-[#163828]/80 p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="type-label text-[#9E2A3C] mb-3">{t.dateLocationEyebrow}</p>
                <h3 className="font-serif-editorial text-4xl sm:text-5xl text-[#EAF0EA]">
                  {c.exhibitionDate} —{' '}
                  <span className="italic text-[#C7D6C9]">{data.meta.defaultLocation}</span>
                </h3>
                <p className="text-sm sm:text-base text-[#B2C3B5] leading-relaxed mt-4">
                  {c.exhibitionNote}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('latest')}
                  data-cursor="link"
                  className="btn-fill-sweep rounded-full px-6 py-3 text-sm font-medium border border-[#C7D6C9]/28 text-[#EAF0EA] hover:text-[#0A1D14]"
                  style={{ ['--sweep-bg' as string]: 'var(--color-sage-soft)' }}
                >
                  {t.goToLatest}
                </button>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
