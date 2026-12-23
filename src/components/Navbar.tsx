import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SITE_META } from '../data/biyokalData';
import { getLocalizedData } from '../data/translations';
import { useLanguage } from '../i18n/LanguageContext';
import { Language, RouteId } from '../types';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  currentRoute: RouteId;
  onNavigate: (route: RouteId) => void;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'tr', label: 'TR' },
  { code: 'en', label: 'EN' },
  { code: 'ja', label: 'JA' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const { lang, setLang } = useLanguage();
  const data = getLocalizedData(lang);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  const handleNav = (id: RouteId) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  const standardItems = data.navItems.filter((item) => !item.isFeatured);
  const zirveItem = data.navItems.find((item) => item.isFeatured);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10 pt-3.5 sm:pt-4 pointer-events-none">
      <div className="max-w-[1360px] mx-auto pointer-events-auto">
        <div
          className={`flex items-center justify-between rounded-full px-4 sm:px-6 h-16 transition-all duration-500 ${
            scrolled
              ? 'liquid-glass'
              : 'bg-[#0A1D14]/45 backdrop-blur-md border border-[#C7D6C9]/15'
          }`}
          style={{ transitionTimingFunction: 'var(--ease-spring)' }}
        >
          {/* Sol: BiyoKal Yuvarlak Logo */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 text-left group shrink-0"
            data-cursor="link"
            aria-label={data.ui.homeAriaLabel}
          >
            <BrandMark className="w-9 h-9 transition-transform duration-500 group-hover:scale-105" />
            <div className="flex flex-col leading-none">
              <span className="font-serif-editorial text-[1.45rem] tracking-[-0.02em] text-[#EAF0EA]">
                {SITE_META.clubName}
              </span>
              <span className="hidden sm:block lg:hidden xl:block text-[10px] tracking-[0.12em] uppercase text-[#8FA893] mt-0.5">
                {data.meta.school}
              </span>
            </div>
          </button>

          {/* Orta: Masaüstü Navigasyon (Ana Sayfa, Projeler, Hakkımızda, Güncel, İletişim) */}
          <nav
            aria-label={data.ui.navAriaLabel}
            className="hidden lg:flex items-center gap-4 xl:gap-7"
          >
            {standardItems.map((item) => {
              const isActive =
                currentRoute === item.id ||
                (item.id === 'projects' &&
                  (currentRoute === 'japonya' || currentRoute === 'ethnoherba'));
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  data-cursor="link"
                  className={`nav-link-underline text-[0.875rem] font-medium tracking-[-0.01em] py-1 whitespace-nowrap ${
                    isActive
                      ? 'is-active text-[#EAF0EA]'
                      : 'text-[#C7D6C9]/80 hover:text-[#EAF0EA]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Sağ: Dil Seçici + Zirve + Mobil Menü Toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <div
              role="group"
              aria-label={data.ui.langSwitcherAria}
              className="hidden sm:inline-flex items-center rounded-full p-0.5 bg-[#0A1D14]/70 border border-[#C7D6C9]/18"
            >
              {LANGUAGES.map((l) => {
                const active = lang === l.code;
                return (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => setLang(l.code)}
                    data-cursor="link"
                    aria-pressed={active}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-[0.06em] transition-colors ${
                      active
                        ? 'bg-[#5A1621] text-[#EAF0EA]'
                        : 'text-[#8FA893] hover:text-[#EAF0EA]'
                    }`}
                  >
                    {l.label}
                  </button>
                );
              })}
            </div>

            {zirveItem && (
              <button
                type="button"
                onClick={() => handleNav(zirveItem.id)}
                data-cursor="zirve"
                data-cursor-label={data.ui.zirveCursorLabel}
                className={`hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[0.84rem] font-semibold tracking-[0.02em] btn-fill-sweep border transition-colors whitespace-nowrap ${
                  currentRoute === 'zirve'
                    ? 'bg-[#731D2B] text-[#EAF0EA] border-[#C7D6C9]/35'
                    : 'bg-[#5A1621] text-[#EAF0EA] border-[#C7D6C9]/20 hover:border-[#C7D6C9]/45'
                }`}
                style={{ ['--sweep-bg' as string]: 'var(--color-cherry-soft)' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#C7D6C9] animate-dot-pulse" />
                {zirveItem.label}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? data.ui.menuCloseAria : data.ui.menuOpenAria}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C7D6C9]/25 bg-[#163828]/80 text-[#EAF0EA] transition-colors hover:bg-[#1F4E38]"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobil Açılır Menü */}
        <div className={`lg:hidden mobile-menu-grid mt-2.5 ${mobileOpen ? 'is-open' : ''}`}>
          <div className="mobile-menu-inner">
            <nav
              aria-label={data.ui.mobileNavAriaLabel}
              className="rounded-[22px] bg-[#0A1D14]/96 backdrop-blur-xl border border-[#C7D6C9]/18 p-5 shadow-2xl"
            >
              <div className="flex flex-col divide-y divide-[#C7D6C9]/12">
                {data.navItems.map((item) => {
                  const isActive = currentRoute === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className={`flex items-center justify-between py-3.5 text-left transition-colors ${
                        item.isFeatured
                          ? 'text-[#EAF0EA]'
                          : isActive
                            ? 'text-[#C7D6C9]'
                            : 'text-[#8FA893] hover:text-[#EAF0EA]'
                      }`}
                    >
                      <span className="font-serif-editorial text-2xl tracking-[-0.02em] flex items-center gap-2.5">
                        {item.isFeatured && (
                          <span className="w-2 h-2 rounded-full bg-[#9E2A3C] animate-dot-pulse" />
                        )}
                        {item.label}
                      </span>
                      {item.isFeatured ? (
                        <span className="text-[11px] uppercase tracking-[0.08em] px-3 py-1 rounded-full bg-[#5A1621] text-[#EAF0EA]">
                          {data.ui.specialPageBadge}
                        </span>
                      ) : (
                        <ArrowUpRight className="w-4 h-4 opacity-60" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 pt-4 border-t border-[#C7D6C9]/12 flex items-center justify-between gap-3">
                <div
                  role="group"
                  aria-label={data.ui.langSwitcherAria}
                  className="inline-flex items-center rounded-full p-0.5 bg-[#163828]/80 border border-[#C7D6C9]/20"
                >
                  {LANGUAGES.map((l) => {
                    const active = lang === l.code;
                    return (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => setLang(l.code)}
                        aria-pressed={active}
                        className={`px-3 py-1 rounded-full text-xs font-semibold tracking-[0.06em] transition-colors ${
                          active
                            ? 'bg-[#5A1621] text-[#EAF0EA]'
                            : 'text-[#8FA893] hover:text-[#EAF0EA]'
                        }`}
                      >
                        {l.label}
                      </button>
                    );
                  })}
                </div>

                <a
                  href={SITE_META.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#C7D6C9] underline underline-offset-4"
                >
                  {SITE_META.instagramHandle}
                </a>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
