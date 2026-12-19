import { useEffect, useRef, useState } from 'react';
import { CursorMode } from '../types';

/**
 * Masaüstü özel imleç bileşeni.
 * prompt-hero.md & seerave.org etkileşim mantığından ilham alınmıştır:
 * - Dokunmatik cihazlarda devre dışıdır.
 * - RAF lerp yumuşatma ile imleç hareketini takip eder.
 * - Bağlantı, kart, bitki görseli, Zirve ve BiyoDedektif oyunu üzerinde boyut/renk/etiket değiştirir.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [label, setLabel] = useState('');
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    const checkEnabled = () => {
      const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isDesktop = window.innerWidth >= 1024;
      const ok = canHover && !reduced && isDesktop;
      setEnabled(ok);
      if (ok) {
        document.body.classList.add('has-custom-cursor');
      } else {
        document.body.classList.remove('has-custom-cursor');
      }
      return ok;
    };

    if (!checkEnabled()) {
      window.addEventListener('resize', checkEnabled);
      return () => window.removeEventListener('resize', checkEnabled);
    }

    window.addEventListener('resize', checkEnabled);

    const target = { x: -120, y: -120 };
    const dotPos = { x: -120, y: -120 };
    const ringPos = { x: -120, y: -120 };
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);

      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        '[data-cursor], a, button'
      );

      if (!el) {
        setMode('default');
        setLabel('');
        return;
      }

      const customMode = el.getAttribute('data-cursor') as CursorMode | null;
      const customLabel = el.getAttribute('data-cursor-label') || '';

      if (customMode) {
        setMode(customMode);
        setLabel(customLabel);
      } else if (el.tagName === 'A' || el.tagName === 'BUTTON') {
        setMode('link');
        setLabel('');
      } else {
        setMode('default');
        setLabel('');
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    const tick = () => {
      dotPos.x += (target.x - dotPos.x) * 0.42;
      dotPos.y += (target.y - dotPos.y) * 0.42;
      ringPos.x += (target.x - ringPos.x) * 0.14;
      ringPos.y += (target.y - ringPos.y) * 0.14;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('resize', checkEnabled);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const isExpanded =
    mode === 'card' || mode === 'botanical' || mode === 'zirve' || mode === 'game' || mode === 'external';

  const getRingStyle = (): React.CSSProperties => {
    const scale = isPressed ? 0.86 : 1;
    switch (mode) {
      case 'zirve':
        return {
          width: 92,
          height: 92,
          backgroundColor: 'rgba(90, 22, 33, 0.92)',
          borderColor: 'rgba(199, 214, 201, 0.55)',
          color: '#EAF0EA',
          transform: `scale(${scale})`,
        };
      case 'game':
        return {
          width: 102,
          height: 102,
          backgroundColor: 'rgba(158, 42, 60, 0.92)',
          borderColor: '#C7D6C9',
          color: '#EAF0EA',
          transform: `scale(${scale})`,
        };
      case 'botanical':
        return {
          width: 88,
          height: 88,
          backgroundColor: 'rgba(22, 56, 40, 0.78)',
          borderColor: '#8FA893',
          color: '#C7D6C9',
          backdropFilter: 'blur(6px)',
          transform: `scale(${scale})`,
        };
      case 'card':
      case 'external':
        return {
          width: 78,
          height: 78,
          backgroundColor: 'rgba(199, 214, 201, 0.94)',
          borderColor: 'transparent',
          color: '#0A1D14',
          transform: `scale(${scale})`,
        };
      case 'micro':
        return {
          width: 112,
          height: 112,
          backgroundColor: 'rgba(15, 42, 29, 0.14)',
          borderColor: 'rgba(199, 214, 201, 0.65)',
          color: '#EAF0EA',
          transform: `scale(${scale})`,
        };
      case 'link':
        return {
          width: 44,
          height: 44,
          backgroundColor: 'rgba(143, 168, 147, 0.16)',
          borderColor: '#9E2A3C',
          color: '#EAF0EA',
          transform: `scale(${scale})`,
        };
      default:
        return {
          width: 32,
          height: 32,
          backgroundColor: 'transparent',
          borderColor: 'rgba(199, 214, 201, 0.45)',
          color: '#EAF0EA',
          transform: `scale(${scale})`,
        };
    }
  };

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9998] will-change-transform"
        style={{ opacity: visible ? 1 : 0, transition: 'opacity 200ms ease' }}
      >
        <div
          className="rounded-full border flex items-center justify-center text-center px-2 select-none"
          style={{
            ...getRingStyle(),
            transition:
              'width 360ms cubic-bezier(0.16, 1, 0.3, 1), height 360ms cubic-bezier(0.16, 1, 0.3, 1), background-color 280ms ease, border-color 280ms ease, transform 200ms ease',
          }}
        >
          {(isExpanded || mode === 'micro') && label && (
            <span className="text-[10px] font-semibold tracking-[0.09em] uppercase leading-tight whitespace-nowrap">
              {label}
            </span>
          )}
        </div>
      </div>

      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9999] will-change-transform"
        style={{ opacity: visible && !isExpanded ? 1 : 0, transition: 'opacity 180ms ease' }}
      >
        <div
          className="rounded-full"
          style={{
            width: mode === 'link' ? 6 : 5,
            height: mode === 'link' ? 6 : 5,
            backgroundColor: mode === 'link' ? '#9E2A3C' : '#C7D6C9',
            transition: 'width 200ms ease, height 200ms ease, background-color 200ms ease',
          }}
        />
      </div>
    </>
  );
}
