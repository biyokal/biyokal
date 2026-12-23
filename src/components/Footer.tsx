import { ArrowUpRight, Instagram, MapPin } from 'lucide-react';
import { SITE_META } from '../data/biyokalData';
import { getLocalizedData } from '../data/translations';
import { useLanguage } from '../i18n/LanguageContext';
import { RouteId } from '../types';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (route: RouteId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);
  const f = data.ui.footer;

  return (
    <footer className="relative bg-[#0A1D14] border-t border-[#C7D6C9]/14 text-[#C7D6C9] overflow-hidden">
      {/* Hafif organik üst vurgu */}
      <div
        aria-hidden="true"
        className="absolute -top-40 right-[-10%] w-[520px] h-[520px] rounded-full pointer-events-none opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(90, 22, 33, 0.55) 0%, transparent 68%)',
        }}
      />

      <div className="relative max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-22">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-[#C7D6C9]/12">
          {/* Sol: Marka özeti */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              data-cursor="link"
              className="flex items-center gap-3 mb-5 group"
            >
              <BrandMark className="w-10 h-10 transition-transform duration-500 group-hover:scale-105" />
              <div className="text-left">
                <p className="font-serif-editorial text-3xl text-[#EAF0EA] leading-none">
                  {SITE_META.clubName}
                </p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#8FA893] mt-1">
                  {data.meta.fullName}
                </p>
              </div>
            </button>
            <p className="text-sm text-[#B2C3B5] leading-relaxed max-w-md">{f.description}</p>
            <div className="flex flex-wrap items-center gap-4 mt-6 text-xs text-[#8FA893]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#9E2A3C]" />
                {data.meta.defaultLocation}
              </span>
              <a
                href={SITE_META.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="external"
                data-cursor-label="IG"
                className="inline-flex items-center gap-1.5 text-[#C7D6C9] hover:text-[#EAF0EA] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#9E2A3C]" />
                {SITE_META.instagramHandle}
              </a>
            </div>
          </div>

          {/* Orta: Üst Menü Bağlantıları */}
          <div className="md:col-span-3">
            <p className="type-label text-[#8FA893] mb-4">{f.menuHeading}</p>
            <ul className="space-y-2.5">
              {data.navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    data-cursor={item.isFeatured ? 'zirve' : 'link'}
                    data-cursor-label={item.isFeatured ? data.ui.zirveCursorLabel : ''}
                    className="nav-link-underline text-sm text-[#C7D6C9]/85 hover:text-[#EAF0EA] inline-flex items-center gap-1.5"
                  >
                    {item.isFeatured && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9E2A3C]" />
                    )}
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Sağ: Özel Proje Sayfaları ve Oyun */}
          <div className="md:col-span-4">
            <p className="type-label text-[#8FA893] mb-4">{f.specialProjectsHeading}</p>
            <ul className="space-y-3">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('zirve')}
                  data-cursor="zirve"
                  data-cursor-label={data.ui.zirveCursorLabel}
                  className="text-sm text-[#EAF0EA] hover:text-[#C7D6C9] inline-flex items-center gap-1.5 group"
                >
                  <span>{f.zirveLink}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#9E2A3C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('japonya')}
                  data-cursor="card"
                  data-cursor-label={f.japonyaCursorLabel}
                  className="text-sm text-[#EAF0EA] hover:text-[#C7D6C9] inline-flex items-center gap-1.5 group"
                >
                  <span>{f.japonyaLink}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#8FA893] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('ethnoherba')}
                  data-cursor="botanical"
                  data-cursor-label={f.ethnoCursorLabel}
                  className="text-sm text-[#EAF0EA] hover:text-[#C7D6C9] inline-flex items-center gap-1.5 group"
                >
                  <span>{f.ethnoherbaLink}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#8FA893] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </li>
              <li className="pt-2 border-t border-[#C7D6C9]/10">
                <a
                  href={SITE_META.bioDedektifUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="game"
                  data-cursor-label={f.playCursorLabel}
                  className="text-sm text-[#C7D6C9] hover:text-[#EAF0EA] inline-flex items-center gap-1.5 group"
                >
                  <span className="px-2 py-0.5 rounded-full text-[10px] uppercase tracking-[0.06em] bg-[#5A1621] text-[#EAF0EA]">
                    {f.gameBadge}
                  </span>
                  <span>{f.gameLink}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#9E2A3C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Alt şerit */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#8FA893]">
          <p>
            © {data.meta.academicYear} {SITE_META.clubName} — {f.copyrightSuffix}.
          </p>
          <p>{f.locationFooter}</p>
        </div>
      </div>
    </footer>
  );
}
