import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CornerDownLeft,
  Radio,
  Shield,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MAIN_MENU_MODULES, type ToolModuleConfig } from '../../data/toolkitConfig';
import { assetUrl } from '../../utils/assetUrl';

const RADIO_MODES = [
  { id: 'SUBGHZ', label: 'Sub-GHz 433.92', badge: 'AEGIS-TX' },
  { id: 'NFC', label: 'NFC 13.56 MHz', badge: 'ID-LAB' },
  { id: 'BADUSB', label: 'BadUSB HID', badge: 'SANDBOX' },
  { id: 'GPIO', label: 'GPIO / UART', badge: 'CTF-BUS' },
] as const;

interface FlipperZeroHeroProps {
  onSelectModule?: (mod: ToolModuleConfig) => void;
}

/**
 * Interactive Flipper Zero-styled "AEGIS-ZERO" Handheld Multi-Tool.
 * Users can navigate club modules right on the backlit pixel LCD using the tactile D-Pad,
 * click OK to launch the module, or click directly on any LCD list row.
 */
export function FlipperZeroHero({ onSelectModule }: FlipperZeroHeroProps) {
  const navigate = useNavigate();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [modeIndex, setModeIndex] = useState(0);

  const activeModule = MAIN_MENU_MODULES[selectedIndex];
  const activeMode = RADIO_MODES[modeIndex];

  const moveUp = () => {
    setSelectedIndex((prev) => (prev - 1 + MAIN_MENU_MODULES.length) % MAIN_MENU_MODULES.length);
  };

  const moveDown = () => {
    setSelectedIndex((prev) => (prev + 1) % MAIN_MENU_MODULES.length);
  };

  const prevMode = () => {
    setModeIndex((prev) => (prev - 1 + RADIO_MODES.length) % RADIO_MODES.length);
  };

  const nextMode = () => {
    setModeIndex((prev) => (prev + 1) % RADIO_MODES.length);
  };

  const launchActive = () => {
    if (onSelectModule) {
      onSelectModule(activeModule);
    }
    navigate(activeModule.destinationUrl);
  };

  const visibleSlice = [0, 1, 2, 3].map((offset) => {
    const idx = (selectedIndex + offset) % MAIN_MENU_MODULES.length;
    return { mod: MAIN_MENU_MODULES[idx], idx, isFocused: offset === 0 };
  });

  return (
    <div className="relative mx-auto w-full max-w-[640px] select-none">
      {/* Outer Rugged Flipper Chassis */}
      <div className="relative rounded-[28px] border-2 border-[var(--primary)]/50 bg-gradient-to-b from-[#1a222b] via-[#131922] to-[#0c1017] p-3.5 text-[#f2f6f9] shadow-[0_24px_65px_rgba(0,0,0,0.65),0_0_32px_color-mix(in_srgb,var(--primary)_20%,transparent)] sm:rounded-[34px] sm:p-5">
        {/* Top Hardware Bumper Details */}
        <div className="mb-2.5 flex items-center justify-between px-1.5">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[var(--primary)] shadow-[0_0_10px_var(--primary)]" />
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#e7eef5] uppercase">
              AEGIS-ZERO // FW v2.6
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--primary)]">
            <Radio className="h-3.5 w-3.5 shrink-0" />
            <span>{activeMode.label}</span>
          </div>
        </div>

        {/* Main Device Faceplate: LCD Left + Tactile D-Pad Right */}
        <div className="grid grid-cols-1 items-center gap-3 rounded-[20px] border border-white/12 bg-[#0e141b] p-3 sm:grid-cols-12 sm:gap-4 sm:p-4">
          {/* Backlit Monochrome LCD Display */}
          <div className="sm:col-span-7">
            <div className="relative overflow-hidden rounded-xl border-4 border-[#050709] bg-lcd-bg p-2.5 text-lcd-ink shadow-[inset_0_2px_12px_rgba(0,0,0,0.45),0_0_25px_color-mix(in_srgb,var(--hw-lcd-bg)_32%,transparent)] sm:p-3">
              <div className="lcd-pixel-grid pointer-events-none absolute inset-0" />

              {/* LCD Top Status Bar */}
              <div className="relative z-10 flex items-center justify-between border-b border-lcd-ink/30 pb-1.5 font-mono text-[11px] font-bold tracking-wider uppercase">
                <span className="inline-flex items-center gap-1">
                  <Shield className="h-3.5 w-3.5" />
                  AEGIS // DSCE
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span>{activeMode.badge}</span>
                  <span className="border border-lcd-ink px-1.5 text-[11px]">100%</span>
                </span>
              </div>

              {/* Active Club Graphic + Menu List */}
              <div className="relative z-10 mt-2 grid grid-cols-12 items-center gap-2">
                {/* Left AEGIS Shield Emblem */}
                <div className="col-span-4 flex flex-col items-center justify-center border-r border-lcd-ink/25 pr-2">
                  <img
                    src={assetUrl('/assets/club/aegis-emblem-lcd.svg')}
                    alt="AEGIS Emblem"
                    draggable={false}
                    className="h-14 w-14 object-contain sm:h-18 sm:w-18"
                  />
                  <div className="mt-1 text-center font-mono text-[11px] leading-tight font-bold tracking-wider uppercase">
                    {activeModule.toolCode.split(' // ')[0]}
                  </div>
                </div>

                {/* Right Scrollable Menu */}
                <div className="col-span-8 space-y-1 font-mono text-[11px] sm:text-xs">
                  {visibleSlice.map(({ mod, idx, isFocused }) => (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => {
                        if (isFocused) {
                          launchActive();
                        } else {
                          setSelectedIndex(idx);
                        }
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between rounded px-1.5 py-0.5 text-left transition-colors ${
                        isFocused
                          ? 'bg-lcd-ink font-bold text-lcd-bg'
                          : 'font-semibold text-lcd-ink/90 hover:bg-lcd-ink/15'
                      }`}
                    >
                      <span className="truncate">
                        {isFocused ? '> ' : '  '}
                        {mod.title}
                      </span>
                      <span className="ml-1 shrink-0 text-[11px] opacity-85">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* LCD Bottom Action Hint */}
              <div className="relative z-10 mt-2 flex items-center justify-between border-t border-lcd-ink/30 pt-1.5 font-mono text-[11px] font-bold uppercase">
                <span className="truncate pr-2">{activeModule.toolName}</span>
                <span className="shrink-0">[OK] OPEN</span>
              </div>
            </div>
          </div>

          {/* Right Side: Tactile D-Pad + Actions */}
          <div className="flex flex-row items-center justify-around gap-3 sm:col-span-5 sm:flex-col">
            {/* 5-Way D-Pad */}
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/12 bg-[#161c25] shadow-inner sm:h-32 sm:w-32">
              <button
                type="button"
                onClick={moveUp}
                aria-label="Previous tool module"
                className="hw-keycap absolute top-1 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-[#2c3440] text-white transition-colors hover:bg-[var(--primary)] hover:text-[var(--ink)] sm:h-8 sm:w-8"
              >
                <ChevronUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={moveDown}
                aria-label="Next tool module"
                className="hw-keycap absolute bottom-1 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-[#2c3440] text-white transition-colors hover:bg-[var(--primary)] hover:text-[var(--ink)] sm:h-8 sm:w-8"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={prevMode}
                aria-label="Previous radio mode"
                className="hw-keycap absolute left-1 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-[#2c3440] text-white transition-colors hover:bg-[var(--primary)] hover:text-[var(--ink)] sm:h-8 sm:w-8"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextMode}
                aria-label="Next radio mode"
                className="hw-keycap absolute right-1 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-[#2c3440] text-white transition-colors hover:bg-[var(--primary)] hover:text-[var(--ink)] sm:h-8 sm:w-8"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              {/* Center OK Action Button */}
              <button
                type="button"
                onClick={launchActive}
                aria-label={`Open ${activeModule.title}`}
                className="hw-keycap flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-white/25 bg-[var(--primary)] font-mono text-xs font-bold tracking-wider text-[var(--ink)] transition-transform hover:scale-105 sm:h-11 sm:w-11"
              >
                OK
              </button>
            </div>

            {/* Bottom Controls: Launch & Reset */}
            <div className="flex flex-col gap-2 sm:w-full">
              <button
                type="button"
                onClick={launchActive}
                className="hw-keycap inline-flex min-w-[130px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[var(--primary)]/60 bg-[var(--primary)]/15 px-3 py-2 font-mono text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap text-[var(--primary)] uppercase transition-colors hover:bg-[var(--primary)] hover:text-[var(--ink)]"
              >
                <Zap className="h-3.5 w-3.5 shrink-0" />
                <span>Open Module</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedIndex(0)}
                className="hw-keycap inline-flex min-w-[130px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-[#1b222c] px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] whitespace-nowrap text-[#dbe4ec] uppercase hover:border-[var(--primary)] hover:text-white"
              >
                <CornerDownLeft className="h-3.5 w-3.5 shrink-0" />
                <span>Home Menu</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Hardware Pinout / GPIO Strip */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1.5 font-mono text-[11px] tracking-[0.12em] text-[#b4c3cf] uppercase">
          <div className="flex items-center gap-1.5">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className={`inline-block h-2 w-2 rounded-full border ${
                  i < 3
                    ? 'border-[var(--primary)] bg-[var(--primary)]/80'
                    : 'border-white/25 bg-[#090B0E]'
                }`}
              />
            ))}
            <span className="ml-1">GPIO 18-PIN</span>
          </div>
          <span>USE D-PAD OR CLICK TO OPEN PAGE</span>
        </div>
      </div>
    </div>
  );
}
