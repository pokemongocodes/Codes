interface PokeballGraphicProps {
  size?: number;
  isCharging?: boolean;
  className?: string;
}

export function PokeballGraphic({
  size = 128,
  isCharging = false,
  className = '',
}: PokeballGraphicProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <clipPath id="pb-circle-clip">
          <circle cx="60" cy="60" r="52" />
        </clipPath>
        <linearGradient id="pb-top-red" x1="25" y1="10" x2="95" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F04438" />
          <stop offset="65%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#B91C1C" />
        </linearGradient>
        <linearGradient id="pb-bottom-white" x1="60" y1="58" x2="60" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="78%" stopColor="#EEF3F8" />
          <stop offset="100%" stopColor="#D7E2EC" />
        </linearGradient>
      </defs>

      {/* Main sphere clipped inside outer border */}
      <g clipPath="url(#pb-circle-clip)">
        <rect x="0" y="0" width="120" height="60" fill="url(#pb-top-red)" />
        <rect x="0" y="60" width="120" height="60" fill="url(#pb-bottom-white)" />
        {/* Glossy daylight highlight */}
        <ellipse cx="42" cy="30" rx="18" ry="9" transform="rotate(-24 42 30)" fill="#FFFFFF" fillOpacity="0.28" />
        {/* Center seam band */}
        <rect x="4" y="54" width="112" height="12" fill="#102438" />
      </g>

      {/* Outer crisp ring */}
      <circle cx="60" cy="60" r="52" stroke="#102438" strokeWidth="6" />

      {/* Center button bezel */}
      <circle cx="60" cy="60" r="18" fill="#FFFFFF" stroke="#102438" strokeWidth="6" />

      {/* Inner button core */}
      <circle
        cx="60"
        cy="60"
        r="9"
        fill={isCharging ? '#EF4438' : '#E2E8F0'}
        stroke="#102438"
        strokeWidth="2.5"
        className={isCharging ? 'animate-pokeball-blink' : ''}
      />
      {isCharging && (
        <circle cx="60" cy="60" r="5" fill="#FEE2E2" className="animate-pokeball-blink" />
      )}
    </svg>
  );
}
