import { assetUrl } from '../utils/assetUrl';

interface AegisBrandBadgeProps {
  compact?: boolean;
}

export function AegisBrandBadge({ compact = false }: AegisBrandBadgeProps) {
  return (
    <div className={`inline-flex items-center ${compact ? 'gap-2 sm:gap-3' : 'gap-3'}`}>
      <div
        className={`flex shrink-0 items-center justify-center rounded-lg border-2 border-signal/70 bg-[#F6F5F0] p-1 shadow-[0_0_16px_color-mix(in_srgb,var(--hw-signal)_24%,transparent)] ${
          compact ? 'h-8 w-8 sm:h-10 sm:w-10' : 'h-10 w-10'
        }`}
      >
        <img
          src={assetUrl('/assets/club/aegis-emblem.svg')}
          alt="AEGIS Cyber Security Club Emblem"
          draggable={false}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="min-w-0 leading-tight">
        <div
          className={`whitespace-nowrap font-display font-bold text-ink uppercase ${
            compact
              ? 'text-[11px] tracking-[0.08em] sm:text-sm sm:tracking-[0.2em]'
              : 'text-sm tracking-[0.2em]'
          }`}
        >
          AEGIS <span className="text-signal">//</span> TOOLKIT
        </div>
        {!compact && (
          <div className="font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
            CSE (Cyber Security) · DSCE Bengaluru
          </div>
        )}
      </div>
    </div>
  );
}
