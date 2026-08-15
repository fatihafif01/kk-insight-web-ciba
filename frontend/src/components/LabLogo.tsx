type LabLogoProps = {
  name: string;
  color: string;
  size?: number;
  variant?: 'hex' | 'shield' | 'circle';
};

function getMonogram(name: string): string {
  const cleaned = name.replace(/[^a-zA-Z\s]/g, ' ').trim();
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function hashName(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = ((hash << 5) - hash + name.charCodeAt(i)) | 0;
  return Math.abs(hash);
}

function lighten(hex: string, amt: number): string {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, ((n >> 16) & 0xff) + amt);
  const g = Math.min(255, ((n >> 8) & 0xff) + amt);
  const b = Math.min(255, (n & 0xff) + amt);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

function darken(hex: string, amt: number): string {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = Math.max(0, ((n >> 16) & 0xff) - amt);
  const g = Math.max(0, ((n >> 8) & 0xff) - amt);
  const b = Math.max(0, (n & 0xff) - amt);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

export function LabLogo({ name, color, size = 48, variant = 'hex' }: LabLogoProps) {
  const monogram = getMonogram(name);
  const hash = hashName(name);
  const light = lighten(color, 40);
  const dark = darken(color, 30);
  const gid = `lg-${hash}`;
  const fontSize = monogram.length > 2 ? size * 0.28 : size * 0.36;

  const shapePath = (() => {
    const s = size;
    if (variant === 'shield') {
      return `M ${s * 0.5} ${s * 0.06} L ${s * 0.94} ${s * 0.22} L ${s * 0.94} ${s * 0.55} Q ${s * 0.94} ${s * 0.82} ${s * 0.5} ${s * 0.96} Q ${s * 0.06} ${s * 0.82} ${s * 0.06} ${s * 0.55} L ${s * 0.06} ${s * 0.22} Z`;
    }
    if (variant === 'circle') {
      return `M ${s * 0.5} ${s * 0.04} A ${s * 0.46} ${s * 0.46} 0 1 0 ${s * 0.501} ${s * 0.04} Z`;
    }
    // hex
    return `M ${s * 0.5} ${s * 0.04} L ${s * 0.93} ${s * 0.27} L ${s * 0.93} ${s * 0.73} L ${s * 0.5} ${s * 0.96} L ${s * 0.07} ${s * 0.73} L ${s * 0.07} ${s * 0.27} Z`;
  })();

  const accentRotation = (hash % 4) * 90;
  const accentOffset = (hash % 3) * 0.08;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={`Logo ${name}`}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2={size} y2={size} gradientUnits="userSpaceOnUse">
          <stop stopColor={light} />
          <stop offset="0.55" stopColor={color} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <linearGradient id={`${gid}-stroke`} x1="0" y1="0" x2={size} y2={size} gradientUnits="userSpaceOnUse">
          <stop stopColor={lighten(color, 60)} />
          <stop offset="1" stopColor={color} />
        </linearGradient>
      </defs>
      <path d={shapePath} fill={`url(#${gid})`} />
      <path d={shapePath} fill="none" stroke={`url(#${gid}-stroke)`} strokeWidth={size * 0.022} strokeLinejoin="round" />
      {/* Inner accent ring */}
      <g transform={`rotate(${accentRotation} ${size / 2} ${size / 2})`}>
        <path
          d={shapePath}
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth={size * 0.012}
          strokeLinejoin="round"
          transform={`scale(${0.82 + accentOffset}) translate(${size * 0.09} ${size * 0.09})`}
        />
      </g>
      {/* Monogram text */}
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="'Inter', system-ui, sans-serif"
        fontSize={fontSize}
        fontWeight="800"
        fill="rgba(255,255,255,0.96)"
        letterSpacing={monogram.length > 2 ? -1 : 0.5}
      >
        {monogram}
      </text>
    </svg>
  );
}
