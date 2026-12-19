import { useEffect, useState } from 'react';

/**
 * vision-reveal.md açılış perdesinden ilham alan kısa, zarif 5 şeritli açılış geçişi.
 * Oturum başına bir kez çalışır.
 */
export function CurtainSplash() {
  const [active, setActive] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActive(false);
    }, 1350);
    return () => window.clearTimeout(timer);
  }, []);

  if (!active) return null;

  return (
    <div className="curtain-splash" aria-hidden="true">
      <div className="curtain-row curtain-row-top">
        <div className="curtain-box" />
        <div className="curtain-box" />
        <div className="curtain-box" />
        <div className="curtain-box" />
        <div className="curtain-box" />
      </div>
      <div className="curtain-row curtain-row-bottom">
        <div className="curtain-box" />
        <div className="curtain-box" />
        <div className="curtain-box" />
        <div className="curtain-box" />
        <div className="curtain-box" />
      </div>
    </div>
  );
}
