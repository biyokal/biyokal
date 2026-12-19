import { ArrowUpRight, Instagram, MapPin } from 'lucide-react';
import { getLocalizedData } from '../data/translations';
import { useLanguage } from '../i18n/LanguageContext';
import { RouteId } from '../types';
import { RevealOnScroll } from '../components/RevealOnScroll';

interface ContactPageProps {
  onNavigate: (route: RouteId) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);
  const t = data.ui.contact;

  const quickNavIds: RouteId[] = ['zirve', 'japonya', 'ethnoherba', 'projects', 'latest', 'about'];
  const labelFor = (id: RouteId): string => {
    if (id === 'japonya') return data.japonyaContent.title;
    if (id === 'ethnoherba') return data.ethnoherbaContent.title;
    return data.navItems.find((n) => n.id === id)?.label || id;
  };

  return (
    <div className="page-enter bg-[#0F2A1D] pt-28 sm:pt-32 lg:pt-36 pb-20 md:pb-28">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <header className="max-w-3xl pb-14 border-b border-[#C7D6C9]/14">
          <p className="type-label text-[#8FA893] mb-4 inline-flex items-center gap-2.5">
            <span className="w-6 h-px bg-[#9E2A3C]" />
            {t.eyebrowPrefix} — {data.contactContent.eyebrow}
          </p>
          <h1 className="type-hero text-[#EAF0EA]">{data.contactContent.title}</h1>
          <p className="type-body-lg text-[#B2C3B5] mt-6">{data.contactContent.subtitle}</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-14 md:mt-18">
          <div className="lg:col-span-6 space-y-6">
            <RevealOnScroll>
              <a
                href={data.contactContent.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="external"
                data-cursor-label="IG"
                className="block group rounded-[24px] border border-[#9E2A3C]/45 bg-[#0A1D14] hover:bg-[#163828] p-8 sm:p-10 transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#5A1621] text-[#EAF0EA]">
                    <Instagram className="w-5 h-5" />
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-[#9E2A3C] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <p className="type-label text-[#8FA893] mb-2">{t.igLabel}</p>
                <p className="font-serif-editorial text-4xl sm:text-5xl text-[#EAF0EA]">
                  {data.contactContent.instagramHandle}
                </p>
                <p className="text-sm text-[#B2C3B5] leading-relaxed mt-4">{t.igDescription}</p>
              </a>
            </RevealOnScroll>

            <RevealOnScroll delayMs={80}>
              <div className="rounded-[24px] border border-[#C7D6C9]/15 bg-[#163828] p-8 sm:p-10">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#0F2A1D] border border-[#C7D6C9]/20 text-[#C7D6C9] mb-6">
                  <MapPin className="w-5 h-5 text-[#9E2A3C]" />
                </div>
                <p className="type-label text-[#8FA893] mb-2">
                  {data.contactContent.locationTitle}
                </p>
                <h2 className="font-serif-editorial text-3xl sm:text-4xl text-[#EAF0EA]">
                  {data.meta.defaultLocation}
                </h2>
                <p className="text-sm text-[#B2C3B5] leading-relaxed mt-4">
                  {data.contactContent.locationBody}
                </p>
                <p className="text-xs text-[#8FA893] mt-4 pt-4 border-t border-[#C7D6C9]/12">
                  {data.contactContent.locationNote}
                </p>
              </div>
            </RevealOnScroll>
          </div>

          <RevealOnScroll delayMs={100} className="lg:col-span-6">
            <div className="h-full rounded-[24px] overflow-hidden border border-[#C7D6C9]/15 bg-[#0A1D14] flex flex-col">
              <div className="relative flex-1 min-h-[280px] overflow-hidden">
                <img
                  src={data.contactContent.heroImage}
                  alt={t.imgAlt}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D14] via-[#0A1D14]/25 to-transparent" />
              </div>
              <div className="p-8 sm:p-10">
                <p className="type-label text-[#8FA893] mb-4">{t.quickNavLabel}</p>
                <div className="flex flex-wrap gap-3">
                  {quickNavIds.map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onNavigate(id)}
                      data-cursor={id === 'zirve' ? 'zirve' : 'link'}
                      data-cursor-label={id === 'zirve' ? data.ui.zirveCursorLabel : ''}
                      className={`rounded-full px-4 py-2 text-xs font-medium transition-colors border ${
                        id === 'zirve'
                          ? 'bg-[#5A1621] border-[#9E2A3C] text-[#EAF0EA] hover:bg-[#731D2B]'
                          : 'bg-[#163828] border-[#C7D6C9]/20 text-[#C7D6C9] hover:text-[#EAF0EA] hover:border-[#C7D6C9]/45'
                      }`}
                    >
                      {labelFor(id)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </div>
  );
}
