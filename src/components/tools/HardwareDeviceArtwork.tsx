import type { HardwareDeviceType } from '../../data/toolkitConfig';

interface HardwareDeviceArtworkProps {
  type: HardwareDeviceType;
  className?: string;
}

/** All toolkit modules are presented through the club's Flipper Zero concept. */
export function HardwareDeviceArtwork({ type, className = 'h-24 w-full' }: HardwareDeviceArtworkProps) {
  const mode = type.replaceAll('-', ' ').toUpperCase();

  return (
    <svg viewBox="0 0 180 180" className={className} fill="none" aria-hidden="true">
      {/* Antenna and rugged Flipper Zero shell */}
      <path d="M83 18V9h14v9" stroke="#AAB4C2" strokeWidth="4" strokeLinecap="round" />
      <rect x="44" y="17" width="92" height="151" rx="25" fill="#f4f1e9" stroke="#c7c0b5" strokeWidth="2.5" />
      <path d="M53 37c0-9 7-16 16-16h42c9 0 16 7 16 16v105c0 9-7 16-16 16H69c-9 0-16-7-16-16V37Z" fill="#fffdf6" />

      {/* LCD with a section-specific Flipper menu */}
      <rect x="59" y="34" width="62" height="49" rx="7" fill="var(--hw-lcd-bg)" stroke="#090C10" strokeWidth="3" />
      <path d="M65 46h49M65 58h40M65 70h31" stroke="var(--hw-lcd-ink)" strokeWidth="3" strokeLinecap="round" opacity=".85" />
      <text x="90" y="42" textAnchor="middle" fill="var(--hw-lcd-ink)" fontSize="5.5" fontFamily="monospace" fontWeight="700">AEGIS // {mode.slice(0, 10)}</text>
      <path d="M64 76h52" stroke="var(--hw-lcd-ink)" strokeWidth="1" opacity=".55" />

      {/* Five-way navigation pad and side buttons */}
      <circle cx="90" cy="119" r="25" fill="#10141A" stroke="#394351" strokeWidth="2" />
      <path d="M90 100v38M71 119h38" stroke="#414B59" strokeWidth="8" strokeLinecap="round" />
      <circle cx="90" cy="119" r="7" fill="var(--hw-signal)" />
      <circle cx="126" cy="102" r="4" fill="#7B8796" />
      <circle cx="126" cy="116" r="4" fill="#7B8796" />
      <rect x="80" y="151" width="20" height="4" rx="2" fill="#677383" />
      <circle cx="90" cy="28" r="2.5" fill="#ff8c1a" />
      <path d="M61 164h58" stroke="#a84b00" strokeWidth="1" opacity=".45" />
    </svg>
  );
}
