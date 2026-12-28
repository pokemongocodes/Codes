import { useId } from 'react';
import { getPokeballById, type PokeballSpec } from '../data/pokeballs';

interface PokeballGraphicProps {
  size?: number;
  ballId?: string;
  isCharging?: boolean;
  className?: string;
}

function BallPatternOverlay({ ball }: { ball: PokeballSpec }) {
  switch (ball.id) {
    case 'great':
      return (
        <>
          <path d="M18 34 L39 46 L31 54 L11 43 Z" fill={ball.accentColor} />
          <path d="M102 34 L81 46 L89 54 L109 43 Z" fill={ball.accentColor} />
        </>
      );
    case 'ultra':
      return (
        <>
          <path d="M32 10 H44 V42 H32 Z" fill={ball.accentColor} />
          <path d="M76 10 H88 V42 H76 Z" fill={ball.accentColor} />
          <path d="M32 34 H88 V43 H32 Z" fill={ball.accentColor} />
        </>
      );
    case 'master':
      return (
        <>
          <ellipse cx="32" cy="24" rx="14" ry="11" fill={ball.accentColor} />
          <ellipse cx="88" cy="24" rx="14" ry="11" fill={ball.accentColor} />
          <path
            d="M47 41 V22 L60 34 L73 22 V41"
            stroke="#FFFFFF"
            strokeWidth="5.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
            fill="none"
          />
        </>
      );
    case 'safari':
      return (
        <>
          <circle cx="34" cy="26" r="10" fill={ball.accentColor} />
          <ellipse cx="78" cy="22" rx="12" ry="8" fill={ball.accentColor} />
          <circle cx="58" cy="40" r="8" fill={ball.secondaryAccent} />
          <circle cx="94" cy="42" r="9" fill={ball.accentColor} />
        </>
      );
    case 'level':
      return (
        <>
          <rect x="0" y="34" width="120" height="26" fill={ball.accentColor} />
          <path d="M44 16 L60 37 L76 16 L68 12 L60 25 L52 12 Z" fill={ball.secondaryAccent} />
        </>
      );
    case 'lure':
      return (
        <>
          <path d="M18 35 L36 16 L43 23 L25 42 Z" fill={ball.accentColor} />
          <path d="M102 35 L84 16 L77 23 L95 42 Z" fill={ball.accentColor} />
          <rect x="52" y="16" width="5" height="21" fill={ball.accentColor} />
          <rect x="63" y="16" width="5" height="21" fill={ball.accentColor} />
        </>
      );
    case 'moon':
      return (
        <>
          <path d="M68 8 C95 8 112 24 112 56 H68 Z" fill="#0E7490" />
          <path
            d="M44 16 A16 16 0 1 0 58 38 A12 12 0 1 1 44 16 Z"
            fill={ball.accentColor}
          />
        </>
      );
    case 'friend':
      return (
        <>
          <circle cx="60" cy="22" r="6.5" fill={ball.accentColor} />
          <circle cx="38" cy="34" r="6.5" fill={ball.accentColor} />
          <circle cx="82" cy="34" r="6.5" fill={ball.accentColor} />
          <circle cx="60" cy="42" r="4" fill={ball.secondaryAccent} />
        </>
      );
    case 'love':
      return (
        <path
          d="M60 41 C43 29 36 18 46 12 C52 9 57 12 60 17 C63 12 68 9 74 12 C84 18 77 29 60 41 Z"
          fill={ball.accentColor}
        />
      );
    case 'heavy':
      return (
        <>
          <circle cx="24" cy="33" r="9" fill={ball.accentColor} />
          <circle cx="96" cy="33" r="9" fill={ball.accentColor} />
          <circle cx="48" cy="22" r="4.5" fill="#1E293B" />
          <circle cx="72" cy="22" r="4.5" fill="#1E293B" />
          <circle cx="60" cy="38" r="4.5" fill="#1E293B" />
        </>
      );
    case 'fast':
      return (
        <>
          <rect x="0" y="34" width="120" height="26" fill={ball.accentColor} />
          <path d="M52 10 L40 35 H55 L48 48 L72 24 H56 Z" fill={ball.accentColor} />
          <path d="M18 14 L28 32 L12 36 Z" fill={ball.accentColor} />
          <path d="M102 14 L92 32 L108 36 Z" fill={ball.accentColor} />
        </>
      );
    case 'sport':
      return (
        <>
          <circle cx="60" cy="29" r="11" fill="none" stroke={ball.accentColor} strokeWidth="4" />
          <line x1="47" y1="29" x2="73" y2="29" stroke={ball.accentColor} strokeWidth="3.5" />
          <circle cx="60" cy="29" r="3.5" fill={ball.accentColor} />
        </>
      );
    case 'repeat':
      return (
        <>
          <circle cx="60" cy="31" r="19" fill="none" stroke={ball.secondaryAccent} strokeWidth="5" />
          <circle cx="60" cy="31" r="13" fill="none" stroke={ball.accentColor} strokeWidth="5" />
          <circle cx="60" cy="31" r="5" fill={ball.secondaryAccent} />
        </>
      );
    case 'timer':
      return (
        <>
          <path d="M50 8 H70 L66 42 H54 Z" fill={ball.accentColor} />
          <path d="M10 38 L34 26 L38 38 L10 52 Z" fill={ball.accentColor} />
          <path d="M110 38 L86 26 L82 38 L110 52 Z" fill={ball.accentColor} />
        </>
      );
    case 'nest':
      return (
        <>
          <rect x="0" y="24" width="120" height="9" fill={ball.accentColor} />
          <rect x="0" y="42" width="120" height="10" fill={ball.accentColor} />
        </>
      );
    case 'net':
      return (
        <g stroke={ball.accentColor} strokeWidth="4.5">
          <path d="M24 8 L46 58" />
          <path d="M60 6 V58" />
          <path d="M96 8 L74 58" />
          <path d="M14 28 H106" />
          <path d="M10 44 H110" />
        </g>
      );
    case 'dive':
      return (
        <>
          <path
            d="M8 46 Q24 28 40 42 T72 42 T112 36 V60 H8 Z"
            fill={ball.accentColor}
          />
          <rect x="0" y="50" width="120" height="10" fill={ball.secondaryAccent} />
        </>
      );
    case 'luxury':
      return (
        <>
          <rect x="0" y="18" width="120" height="7" fill={ball.accentColor} />
          <rect x="0" y="25" width="120" height="4" fill={ball.secondaryAccent} />
          <rect x="0" y="47" width="120" height="6" fill={ball.secondaryAccent} />
        </>
      );
    case 'heal':
      return (
        <>
          <path d="M40 8 Q60 36 80 8 Z" fill={ball.accentColor} />
          <rect x="0" y="48" width="120" height="6" fill={ball.accentColor} />
        </>
      );
    case 'quick':
      return (
        <>
          <path d="M12 12 L48 56 H62 L24 6 Z" fill={ball.accentColor} />
          <path d="M108 12 L72 56 H58 L96 6 Z" fill={ball.accentColor} />
          <rect x="0" y="42" width="120" height="8" fill={ball.accentColor} />
        </>
      );
    case 'dusk':
      return (
        <>
          <path d="M8 22 H40 L30 56 H8 Z" fill={ball.accentColor} />
          <path d="M112 22 H80 L90 56 H112 Z" fill={ball.accentColor} />
          <circle cx="60" cy="24" r="10" fill={ball.accentColor} />
        </>
      );
    case 'cherish':
      return (
        <>
          <path d="M16 48 Q26 48 30 60 Q26 72 16 72 Z" fill={ball.accentColor} />
          <path d="M104 48 Q94 48 90 60 Q94 72 104 72 Z" fill={ball.accentColor} />
        </>
      );
    case 'park':
      return <rect x="0" y="18" width="120" height="8" fill="#FFFFFF" />;
    case 'dream':
      return (
        <>
          <path d="M16 14 L52 46 H38 L10 24 Z" fill={ball.accentColor} />
          <path d="M104 14 L68 46 H82 L110 24 Z" fill={ball.accentColor} />
          <circle cx="60" cy="24" r="10" fill={ball.secondaryAccent} />
        </>
      );
    case 'beast':
      return (
        <>
          <g stroke={ball.secondaryAccent} strokeWidth="3">
            <line x1="20" y1="24" x2="100" y2="24" />
            <line x1="12" y1="40" x2="108" y2="40" />
            <line x1="12" y1="80" x2="108" y2="80" />
            <line x1="38" y1="8" x2="38" y2="112" />
            <line x1="60" y1="8" x2="60" y2="112" />
            <line x1="82" y1="8" x2="82" y2="112" />
          </g>
          <path d="M8 32 L26 24 L26 52 L8 46 Z" fill={ball.accentColor} />
          <path d="M112 32 L94 24 L94 52 L112 46 Z" fill={ball.accentColor} />
          <path d="M22 102 L40 94 L32 114 Z" fill={ball.accentColor} />
          <path d="M98 102 L80 94 L88 114 Z" fill={ball.accentColor} />
        </>
      );
    case 'strange':
      return (
        <path
          d="M8 46 H112 V54 H8 Z"
          fill={ball.accentColor}
        />
      );
    case 'premier':
    case 'poke':
    default:
      return null;
  }
}

export function PokeballGraphic({
  size = 128,
  ballId = 'poke',
  isCharging = false,
  className = '',
}: PokeballGraphicProps) {
  const uid = useId().replace(/:/g, '');
  const clipId = `pb-clip-${uid}`;
  const ball = getPokeballById(ballId);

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
        <clipPath id={clipId}>
          <circle cx="60" cy="60" r="52" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <rect x="0" y="0" width="120" height="60" fill={ball.topColor} />
        <rect x="0" y="60" width="120" height="60" fill={ball.bottomColor} />
        <BallPatternOverlay ball={ball} />
        <rect x="4" y="54" width="112" height="12" fill={ball.bandColor} />
      </g>

      <circle cx="60" cy="60" r="52" stroke="#111111" strokeWidth="6" />

      <circle cx="60" cy="60" r="18" fill="#FFFFFF" stroke={ball.bandColor} strokeWidth="6" />

      <circle
        cx="60"
        cy="60"
        r="9"
        fill={isCharging ? '#DC2626' : ball.buttonCore}
        stroke="#111111"
        strokeWidth="2.5"
        className={isCharging ? 'animate-pokeball-blink' : ''}
      />
    </svg>
  );
}