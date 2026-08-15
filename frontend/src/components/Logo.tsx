type LogoProps = {
  size?: number;
  variant?: 'full' | 'mark';
  className?: string;
};

export function KKInsightLogo({ size = 40, variant = 'mark', className = '' }: LogoProps) {
  const gid = 'kk';
  const g = (n: string) => 'url(#' + gid + '-' + n + ')';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      role="img"
      aria-label="Logo KK Insight - Integrated System Intelligence and Human Oriented Technologies"
    >
      <defs>
        <linearGradient id={gid + '-m'} x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E60012" />
          <stop offset="1" stopColor="#9a0d14" />
        </linearGradient>
        <linearGradient id={gid + '-gold'} x1="50" y1="8" x2="50" y2="92" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f0c042" />
          <stop offset="1" stopColor="#c89528" />
        </linearGradient>
      </defs>

      {/* Hexagon — Telkom University academic foundation */}
      <path d="M50 8 L86 28 L86 72 L50 92 L14 72 L14 28 Z" fill={g('m')} />
      <path d="M50 8 L86 28 L86 72 L50 92 L14 72 L14 28 Z" fill="none" stroke={g('gold')} strokeWidth="1.2" />

      {/* Inner hexagon boundary */}
      <path d="M50 18 L77 33 L77 67 L50 82 L23 67 L23 33 Z" fill="none" stroke="rgba(240,192,66,0.25)" strokeWidth="0.5" />

      {/* Human head — Human Oriented */}
      <circle cx="50" cy="42" r="14" fill="none" stroke={g('gold')} strokeWidth="1.5" />

      {/* Shoulders */}
      <path d="M40 52 C40 52 44 57 50 57 C56 57 60 52 60 52 L64 62 C64 62 58 66 50 66 C42 66 36 62 36 62 Z" fill="none" stroke={g('gold')} strokeWidth="1.5" strokeLinejoin="round" />

      {/* Neural network — Intelligence */}
      <g stroke={g('gold')} strokeWidth="0.7" strokeLinecap="round" opacity="0.9">
        <line x1="44" y1="39" x2="50" y2="36" />
        <line x1="50" y1="36" x2="56" y2="39" />
        <line x1="44" y1="39" x2="47" y2="44" />
        <line x1="56" y1="39" x2="53" y2="44" />
        <line x1="47" y1="44" x2="53" y2="44" />
      </g>
      <g fill={g('gold')}>
        <circle cx="44" cy="39" r="0.9" />
        <circle cx="50" cy="36" r="1.1" />
        <circle cx="56" cy="39" r="0.9" />
        <circle cx="47" cy="44" r="0.9" />
        <circle cx="53" cy="44" r="0.9" />
      </g>

      {/* Four traces — Integrated System */}
      <g stroke={g('gold')} strokeWidth="0.6" opacity="0.5" strokeLinecap="round">
        <line x1="38" y1="38" x2="30" y2="34" />
        <line x1="38" y1="46" x2="29" y2="47" />
        <line x1="62" y1="38" x2="70" y2="34" />
        <line x1="62" y1="46" x2="71" y2="47" />
      </g>
      <g fill={g('gold')} opacity="0.6">
        <circle cx="30" cy="34" r="0.8" />
        <circle cx="29" cy="47" r="0.8" />
        <circle cx="70" cy="34" r="0.8" />
        <circle cx="71" cy="47" r="0.8" />
      </g>

      {variant === 'full' && (
        <text x="50" y="105" textAnchor="middle" fill="#E60012" fontFamily="Manrope, sans-serif" fontSize="7" fontWeight="800" letterSpacing="1.5">
          KK INSIGHT
        </text>
      )}
    </svg>
  );
}
