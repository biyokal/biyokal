import { ArrowUpRight } from 'lucide-react';
import { getLocalizedData } from '../data/translations';
import { useLanguage } from '../i18n/LanguageContext';
import { RouteId } from '../types';
import { RevealOnScroll } from '../components/RevealOnScroll';

interface AboutPageProps {
  onNavigate: (route: RouteId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);
  const t = data.ui.about;

  return (
    <div className="page-enter bg-[#0F2A1D] pt-28 sm:pt-32 lg:pt-36 pb-20 md:pb-28">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <header className="max-w-4xl pb-14 md:pb-18 border-b border-[#C7D6C9]/14">
          <p className="type-label text-[#8FA893] mb-4 inline-flex items-center gap-2.5">
            <span className="w-6 h-px bg-[#9E2A3C]" />
            {t.eyebrowPrefix} — {data.aboutContent.eyebrow}
          </p>
          <h1 className="type-hero text-[#EAF0EA]">{data.aboutContent.title}</h1>
        </header>

        <RevealOnScroll className="mt-12 md:mt-16">
          <div
            data-cursor="botanical"
            data-cursor-label="BiyoKal"
            className="group relative aspect-[16/9] md:aspect-[21/9] rounded-[24px] overflow-hidden border border-[#C7D6C9]/15"
          >
            <img
              src={data.aboutContent.heroImage}
              alt={t.imgAlt}
              className="w-full h-full object-cover specimen-img"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0A1D14]/70 via-transparent to-transparent"
            />
            <span className="absolute bottom-5 left-6 px-3.5 py-1.5 rounded-full bg-[#0A1D14]/80 border border-[#C7D6C9]/22 text-xs text-[#C7D6C9]">
              {data.meta.fullName}
            </span>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 mt-16 md:mt-22">
          <div className="lg:col-span-4">
            <p className="type-label text-[#9E2A3C] mb-3">{t.whoWeAre}</p>
            <h2 className="type-h2 text-[#EAF0EA]">
              {t.sideTitleMain}{' '}
              <span className="italic text-[#C7D6C9]">{t.sideTitleItalic}</span> {t.sideTitleEnd}
            </h2>
            <p className="text-xs text-[#8FA893] mt-5 leading-relaxed">
              {t.sideNotePrefix} {data.meta.defaultLocation} {t.sideNoteSuffix}
            </p>
          </div>

          <div className="lg:col-span-8 space-y-6">
            {data.aboutContent.paragraphs.map((para, idx) => (
              <RevealOnScroll key={idx} delayMs={idx * 65}>
                <p className="text-base sm:text-[1.06rem] leading-[1.78] text-[#C7D6C9]/92 max-w-[66ch]">
                  {para}
                </p>
              </RevealOnScroll>
            ))}
          </div>
        </div>

        <section className="mt-20 md:mt-28 pt-16 border-t border-[#C7D6C9]/14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.aboutContent.principles.map((item, idx) => (
              <RevealOnScroll key={item.index} delayMs={idx * 75}>
                <div className="h-full rounded-[20px] border border-[#C7D6C9]/14 bg-[#163828] p-8">
                  <span className="text-xs font-semibold tracking-[0.1em] text-[#9E2A3C]">
                    {item.index}
                  </span>
                  <h3 className="font-serif-editorial text-3xl text-[#EAF0EA] mt-4">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#B2C3B5] leading-relaxed mt-3">{item.body}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </section>

        <RevealOnScroll className="mt-16">
          <div className="rounded-[20px] border border-[#C7D6C9]/15 bg-[#0A1D14] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="type-label text-[#8FA893] mb-1.5">{t.ctaEyebrow}</p>
              <p className="font-serif-editorial text-2xl sm:text-3xl text-[#EAF0EA]">
                {t.ctaTitle}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                data-cursor="link"
                className="btn-fill-sweep rounded-full px-5 py-2.5 text-sm font-medium bg-[#163828] border border-[#C7D6C9]/25 text-[#EAF0EA] hover:text-[#0A1D14]"
                style={{ ['--sweep-bg' as string]: 'var(--color-sage-soft)' }}
              >
                {t.projectsBtn}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('latest')}
                data-cursor="link"
                className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium bg-[#5A1621] hover:bg-[#731D2B] text-[#EAF0EA] transition-colors"
              >
                {t.latestBtn}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}
