import { useEffect, useRef } from 'react';
import { getLocalizedData } from '../data/translations';
import { useLanguage } from '../i18n/LanguageContext';
import { RouteId } from '../types';

interface ParallaxManifestoProps {
  onNavigate: (route: RouteId) => void;
}

export function ParallaxManifesto({ onNavigate }: ParallaxManifestoProps) {
  const { lang } = useLanguage();
  const m = getLocalizedData(lang).ui.manifesto;
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const text = textRef.current;
    if (!section || !bg || !text) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let currentBgY = 0;
    let currentTextY = 0;
    let rafId = 0;

    const loop = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const raw = (vh - rect.top) / (vh + rect.height);
      const progress = Math.max(0, Math.min(1, raw));

      const targetBgY = (progress - 0.5) * 90;
      const targetTextY = (0.5 - progress) * 42;

      currentBgY += (targetBgY - currentBgY) * 0.06;
      currentTextY += (targetTextY - currentTextY) * 0.06;

      bg.style.transform = `translate3d(0, ${currentBgY}px, 0) scale(1.12)`;
      text.style.transform = `translate3d(0, ${currentTextY}px, 0)`;

      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[72vh] flex items-center justify-center overflow-hidden bg-[#0A1D14] border-y border-[#C7D6C9]/12"
    >
      <div
        ref={bgRef}
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center will-change-transform opacity-32"
        style={{ backgroundImage: `url('./images/botanic-garden.jpg')` }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 80%, rgba(90, 22, 33, 0.32) 0%, transparent 48%), linear-gradient(180deg, rgba(10, 29, 20, 0.78) 0%, rgba(15, 42, 29, 0.62) 50%, rgba(10, 29, 20, 0.86) 100%)',
        }}
      />

      <div
        ref={textRef}
        className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 py-24 md:py-32 text-center will-change-transform"
      >
        <p className="type-label text-[#8FA893] mb-6 inline-flex items-center gap-2.5">
          <span className="w-6 h-px bg-[#9E2A3C]" />
          {m.eyebrow}
          <span className="w-6 h-px bg-[#9E2A3C]" />
        </p>

        <blockquote className="font-serif-editorial text-[clamp(1.85rem,3.8vw,3.15rem)] leading-[1.22] tracking-[-0.015em] text-[#EAF0EA]">
          {m.quoteLead}
          <span className="italic text-[#C7D6C9]">{m.quoteItalic}</span>
          {lang === 'ja' ? '」' : '”'}
        </blockquote>

        <p className="text-sm sm:text-base text-[#B2C3B5] mt-7 max-w-2xl mx-auto">
          {m.description}
        </p>

        <div className="mt-9">
          <button
            type="button"
            onClick={() => onNavigate('about')}
            data-cursor="link"
            className="btn-fill-sweep rounded-full px-7 py-3 text-sm font-medium border border-[#C7D6C9]/30 text-[#EAF0EA] hover:text-[#0A1D14] hover:border-[#C7D6C9]"
            style={{ ['--sweep-bg' as string]: 'var(--color-sage-soft)' }}
          >
            {m.cta}
          </button>
        </div>
      </div>
    </section>
  );
}
