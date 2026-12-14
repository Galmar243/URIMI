import { BRAND } from '../data/brand';

interface UrumiLogoProps {
  variant?: 'on-dark' | 'on-light' | 'square';
  size?: 'header' | 'footer' | 'hero' | 'card';
  className?: string;
}

export function UrumiLogo({
  variant = 'on-dark',
  size = 'header',
  className = '',
}: UrumiLogoProps) {
  const sizeClasses = {
    header: 'h-9 w-[132px] sm:h-11 sm:w-[164px]',
    footer: 'h-12 w-[178px] sm:h-14 sm:w-[204px]',
    hero: 'h-14 w-[210px] sm:h-16 sm:w-[238px]',
    card: 'h-20 w-20',
  }[size];

  if (variant === 'square') {
    return (
      <div
        className={`relative overflow-hidden rounded-sm bg-[#063F3A] shrink-0 ${sizeClasses} ${className}`}
      >
        <img
          src={BRAND.logoPath}
          alt="Logotipo original de URUMI Berango"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
      </div>
    );
  }

  if (variant === 'on-light') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-sm bg-[#063F3A] px-3 py-1.5 ring-1 ring-[#173D59]/25 shrink-0 ${className}`}
      >
        <div className={`relative overflow-hidden ${sizeClasses}`}>
          <img
            src={BRAND.logoPath}
            alt="Logotipo original de URUMI Berango"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center scale-[1.06]"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-sm bg-[#063F3A] shrink-0 ${sizeClasses} ${className}`}
    >
      <img
        src={BRAND.logoPath}
        alt="Logotipo original de URUMI Berango"
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover object-center scale-[1.06]"
      />
    </div>
  );
}
