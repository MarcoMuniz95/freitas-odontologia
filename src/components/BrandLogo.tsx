interface BrandLogoProps {
  variant?: 'light' | 'dark';
  showSubtitle?: boolean;
  className?: string;
}

/**
 * Vector reproduction of the official Freitas Odontologia monogram:
 * Geometric bold "A" with detached lower-right diagonal leg in metallic copper-gold (#C88A3E),
 * paired with wide-tracked uppercase "FREITAS" and "ODONTOLOGIA".
 */
export function BrandLogo({
  variant = 'light',
  showSubtitle = true,
  className = '',
}: BrandLogoProps) {
  const primaryFill = variant === 'light' ? '#F5F3EE' : '#141414';
  const secondaryText = variant === 'light' ? 'text-[#F5F3EE]' : 'text-[#141414]';
  const subText = variant === 'light' ? 'text-[#C9C3B8]' : 'text-[#4A4A4A]';

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 64 56"
        className="h-8 sm:h-9 w-auto shrink-0"
        aria-hidden="true"
      >
        {/* Main geometric A body (left leg, apex, crossbar) */}
        <path
          d="M27.5 4H36.5L47.2 31.2L37.8 31.2L32 14.8L18.4 52H8.2L27.5 4Z"
          fill={primaryFill}
        />
        <path
          d="M21 34H37.5L40.5 41.5H18.2L21 34Z"
          fill={primaryFill}
        />
        {/* Detached copper-gold right diagonal leg */}
        <path
          d="M39.2 31.5L48.6 31.5L56.8 52H47L39.2 31.5Z"
          fill="#C88A3E"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-sans text-lg sm:text-xl font-semibold tracking-[0.22em] uppercase ${secondaryText}`}
        >
          FREITAS
        </span>
        {showSubtitle && (
          <span
            className={`font-sans text-[9px] sm:text-[10px] font-medium tracking-[0.34em] uppercase mt-1 ${subText}`}
          >
            ODONTOLOGIA
          </span>
        )}
      </div>
    </div>
  );
}
