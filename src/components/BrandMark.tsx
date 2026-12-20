interface BrandMarkProps {
  className?: string;
}

/**
 * BiyoKal yuvarlak logosu — ekteki orijinal BiyoKal logosu dairesel biçimde
 * mevcut tema kenarlığıyla uyumlu olarak sunulur.
 */
export function BrandMark({ className = 'w-9 h-9' }: BrandMarkProps) {
  return (
    <img
      src="./images/biyokal-logo.png"
      alt="BiyoKal"
      className={`${className} rounded-full object-cover bg-black ring-1 ring-[#8FA893]/45 shrink-0`}
    />
  );
}
