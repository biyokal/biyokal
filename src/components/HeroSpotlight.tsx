import { useEffect, useRef, useState } from 'react';
import { getLocalizedData } from '../data/translations';
import { useLanguage } from '../i18n/LanguageContext';
import { RouteId } from '../types';
import { VisionPillButton } from './VisionPillButton';

interface HeroSpotlightProps {
  onNavigate: (route: RouteId) => void;
}

export function HeroSpotlight({ onNavigate }: HeroSpotlightProps) {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const revealLayerRef = useRef<HTMLDivElement>(null);

  const activeSpecimen = data.heroSpecimens[activeIndex];

  useEffect(() => {
    const section = sectionRef.current;
    const layer = revealLayerRef.current;
    if (!section || !layer) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (prefersReduced || !canHover) {
      layer.style.setProperty('--spot-x', '72%');
      layer.style.setProperty('--spot-y', '58%');
      layer.style.setProperty('--spot-r', '210px');
      layer.style.setProperty('--spot-opacity', '0.52');
      return;
    }

    const target = { x: window.innerWidth * 0.72, y: window.innerHeight * 0.56, r: 185, o: 0.55 };
    const current = { ...target };
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      target.x = e.clientX - rect.left;
      target.y = e.clientY - rect.top;
      target.r = 250;
      target.o = 1;
    };

    const handleLeave = () => {
      const rect = section.getBoundingClientRect();
      target.x = rect.width * 0.72;
      target.y = rect.height * 0.58;
      target.r = 175;
      target.o = 0.45;
    };

    section.addEventListener('mousemove', handleMove, { passive: true });
    section.addEventListener('mouseleave', handleLeave);

    const loop = () => {
      current.x += (target.x - current.x) * 0.1;
      current.y += (target.y - current.y) * 0.1;
      current.r += (target.r - current.r) * 0.08;
      current.o += (target.o - current.o) * 0.08;

      layer.style.setProperty('--spot-x', `${current.x}px`);
      layer.style.setProperty('--spot-y', `${current.y}px`);
      layer.style.setProperty('--spot-r', `${current.r}px`);
      layer.style.setProperty('--spot-opacity', `${current.o}`);

      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    return () => {
      section.removeEventListener('mousemove', handleMove);
      section.removeEventListener('mouseleave', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const { titleWords, italicWordIndices } = data.ui.hero;

  return (
    <section
      ref={sectionRef}
      data-cursor="micro"
      data-cursor-label={data.ui.hero.cursorLabel}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#0F2A1D] flex flex-col justify-between"
    >
      {/* Katman 1: Gerçekçi makro bitki görselleri */}
      <div aria-hidden="true" className="absolute inset-0 hero-bg-enter">
        {data.heroSpecimens.map((item, idx) => (
          <div
            key={`base-${item.id}`}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              idx === activeIndex ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'
            }`}
            style={{
              backgroundImage: `url('${item.baseImage}')`,
              backgroundPosition: idx === 0 ? '62% 56%' : 'center',
            }}
          />
        ))}
      </div>

      {/* Katman 2: İmleçle ortaya çıkan mikroskobik/derin katman */}
      <div
        ref={revealLayerRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{
          opacity: 'var(--spot-opacity, 0.55)',
          WebkitMaskImage:
            'radial-gradient(circle var(--spot-r, 230px) at var(--spot-x, 72%) var(--spot-y, 58%), rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 45%, rgba(0,0,0,0.35) 75%, rgba(0,0,0,0) 100%)',
          maskImage:
            'radial-gradient(circle var(--spot-r, 230px) at var(--spot-x, 72%) var(--spot-y, 58%), rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 45%, rgba(0,0,0,0.35) 75%, rgba(0,0,0,0) 100%)',
        }}
      >
        {data.heroSpecimens.map((item, idx) => (
          <div
            key={`reveal-${item.id}`}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              idx === activeIndex ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `url('${item.revealImage}')`,
              backgroundPosition: idx === 0 ? '62% 56%' : 'center',
            }}
          />
        ))}
      </div>

      {/* Katman 3: Okunabilirlik ve 60-30-10 atmosfer degrade örtüsü */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[3] pointer-events-none"
        style={{
          background:
            'linear-gradient(108deg, rgba(10, 29, 20, 0.88) 0%, rgba(15, 42, 29, 0.64) 44%, rgba(15, 42, 29, 0.14) 76%, rgba(10, 29, 20, 0.38) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 z-[3] pointer-events-none"
        style={{
          background: 'linear-gradient(to top, #0F2A1D 0%, rgba(15, 42, 29, 0) 100%)',
        }}
      />

      {/* İçerik */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-32 sm:pt-36 lg:pt-40 pb-10 flex-1 flex flex-col justify-between gap-12">
        {/* Üst bilgi + başlık */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 rounded-full px-3.5 sm:px-4 py-1.5 bg-[#0A1D14]/72 border border-[#C7D6C9]/22 backdrop-blur-md mb-7 max-w-full">
            <span className="w-2 h-2 rounded-full bg-[#9E2A3C] animate-dot-pulse shrink-0" />
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.08em] leading-snug text-[#C7D6C9]">
              {data.meta.fullName} • {data.meta.academicYear}
            </span>
          </div>

          <h1 className="type-hero text-[#EAF0EA] font-normal">
            {titleWords.map((word, i) => (
              <span
                key={`${lang}-${word}-${i}`}
                className={`word-reveal ${lang === 'ja' ? '' : 'mr-[0.22em]'} ${
                  italicWordIndices.includes(i) ? 'italic text-[#C7D6C9]' : ''
                }`}
                style={{ animationDelay: `${0.12 + i * 0.05}s` }}
              >
                {word}
              </span>
            ))}
          </h1>

          <p className="type-body-lg text-[#C7D6C9]/90 mt-6 sm:mt-7 max-w-[54ch]">
            {data.ui.hero.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-8 sm:mt-10">
            <VisionPillButton
              label={data.ui.hero.zirveCta}
              variant="cherry"
              cursorMode="zirve"
              cursorLabel={data.ui.zirveCursorLabel}
              onClick={() => onNavigate('zirve')}
            />
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              data-cursor="link"
              className="btn-fill-sweep rounded-full px-6 py-3.5 text-sm font-medium text-[#EAF0EA] border border-[#C7D6C9]/30 hover:border-[#C7D6C9]/65 hover:text-[#0A1D14]"
              style={{ ['--sweep-bg' as string]: 'var(--color-sage-soft)' }}
            >
              {data.ui.hero.projectsCta}
            </button>
          </div>
        </div>

        {/* Alt kontrol şeridi */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-6 border-t border-[#C7D6C9]/15">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
            {data.heroSpecimens.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  data-cursor="botanical"
                  data-cursor-label={item.index}
                  className={`group flex items-center gap-2 text-xs tracking-[0.06em] uppercase transition-all duration-300 ${
                    isActive
                      ? 'text-[#EAF0EA] translate-x-0.5'
                      : 'text-[#8FA893]/80 hover:text-[#C7D6C9] hover:translate-x-1'
                  }`}
                >
                  <span
                    className={`font-semibold ${
                      isActive ? 'text-[#9E2A3C]' : 'text-[#8FA893]/60 group-hover:text-[#9E2A3C]'
                    }`}
                  >
                    {item.index} /
                  </span>
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 text-xs text-[#B2C3B5] max-w-md md:text-right">
            <span>{activeSpecimen.caption}</span>
            <span className="hidden sm:inline-block w-px h-4 bg-[#C7D6C9]/20" />
            <span className="text-[#C7D6C9] font-medium whitespace-nowrap">
              {activeSpecimen.metaRight}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
