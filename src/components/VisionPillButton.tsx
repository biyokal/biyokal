import { ArrowUpRight } from 'lucide-react';
import { CursorMode } from '../types';

interface VisionPillButtonProps {
  label: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  variant?: 'sage' | 'cherry' | 'light';
  cursorMode?: CursorMode;
  cursorLabel?: string;
  className?: string;
}

/**
 * vision-reveal.md'deki genişleyen hap (pill) + ok çemberi animasyon mekaniğinden
 * ilham alan BiyoKal CTA bileşeni.
 */
export function VisionPillButton({
  label,
  onClick,
  href,
  target,
  rel,
  variant = 'sage',
  cursorMode = 'link',
  cursorLabel = '',
  className = '',
}: VisionPillButtonProps) {
  const palette =
    variant === 'cherry'
      ? {
          bg: 'var(--color-cherry-accent)',
          circleBg: 'var(--color-cherry-soft)',
          text: '#EAF0EA',
          iconColor: '#EAF0EA',
          border: 'rgba(199, 214, 201, 0.25)',
        }
      : variant === 'light'
        ? {
            bg: 'var(--color-sage-soft)',
            circleBg: 'var(--color-cherry-accent)',
            text: 'var(--color-forest-deep)',
            iconColor: '#EAF0EA',
            border: 'transparent',
          }
        : {
            bg: 'var(--color-forest-light)',
            circleBg: 'var(--color-cherry-soft)',
            text: '#EAF0EA',
            iconColor: '#EAF0EA',
            border: 'rgba(199, 214, 201, 0.22)',
          };

  const inner = (
    <>
      <span
        className="vision-pill-cta-bg"
        style={{
          backgroundColor: palette.bg,
          border: `1px solid ${palette.border}`,
        }}
      />
      <span
        className="relative z-10 font-medium text-sm tracking-[-0.01em] pl-6 pr-5 py-2.5 whitespace-nowrap"
        style={{ color: palette.text }}
      >
        {label}
      </span>
      <span
        className="vision-pill-cta-circle"
        style={{ backgroundColor: palette.circleBg, color: palette.iconColor }}
      >
        <ArrowUpRight className="w-4 h-4" />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        data-cursor={cursorMode}
        data-cursor-label={cursorLabel}
        className={`vision-pill-cta bg-[#0A1D14]/60 border border-[#C7D6C9]/20 backdrop-blur-sm ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      data-cursor={cursorMode}
      data-cursor-label={cursorLabel}
      className={`vision-pill-cta bg-[#0A1D14]/60 border border-[#C7D6C9]/20 backdrop-blur-sm cursor-pointer ${className}`}
    >
      {inner}
    </button>
  );
}
