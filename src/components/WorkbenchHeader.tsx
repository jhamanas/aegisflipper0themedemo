import { ChevronDown, Cpu, Palette, Terminal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { HARDWARE_THEMES, type HardwareThemeId } from '../data/themes';
import { MAIN_MENU_MODULES } from '../data/toolkitConfig';
import { AegisBrandBadge } from './AegisBrandBadge';

interface WorkbenchHeaderProps {
  activeThemeId: HardwareThemeId;
  onSelectTheme: (id: HardwareThemeId) => void;
  onOpenTerminal: () => void;
}

export function WorkbenchHeader({
  activeThemeId,
  onSelectTheme,
  onOpenTerminal,
}: WorkbenchHeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [modulesOpen, setModulesOpen] = useState(false);
  const [themesOpen, setThemesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setModulesOpen(false);
      }
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) {
        setThemesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentTheme = HARDWARE_THEMES.find((t) => t.id === activeThemeId) ?? HARDWARE_THEMES[0];

  return (
    <header className="sticky top-0 z-40 border-b border-signal/30 bg-chassis/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3">
        {/* Left: Brand Badge */}
        <Link to="/" className="group min-w-0 shrink transition-opacity hover:opacity-90">
          <AegisBrandBadge compact />
        </Link>

        {/* Right: Quick Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {/* Quick Module Jump Menu */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setModulesOpen((prev) => !prev)}
              className="hw-keycap inline-flex cursor-pointer items-center gap-1 rounded-md border border-white/15 bg-panel px-2 py-1.5 font-mono text-[10px] tracking-[0.12em] text-ink uppercase transition-colors hover:border-signal/70 sm:gap-1.5 sm:px-2.5 sm:tracking-[0.14em]"
            >
              <Cpu className="h-3.5 w-3.5 text-signal" />
              <span className="hidden sm:inline">Modules ({MAIN_MENU_MODULES.length})</span>
              <span className="sm:hidden">Tools</span>
              <ChevronDown className="h-3 w-3 text-ink-muted" />
            </button>

            {modulesOpen && (
              <div className="fixed inset-x-3 top-[64px] z-50 max-h-[72vh] overflow-y-auto rounded-lg border border-signal/45 bg-panel p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.85)] sm:absolute sm:inset-x-auto sm:top-auto sm:right-0 sm:mt-2 sm:w-72">
                <div className="border-b border-white/10 px-2.5 py-1.5 font-mono text-[9px] tracking-[0.18em] text-signal uppercase">
                  Select Hardware Module
                </div>
                {MAIN_MENU_MODULES.map((mod) => {
                  const isActive = location.pathname === mod.destinationUrl;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => {
                        setModulesOpen(false);
                        navigate(mod.destinationUrl);
                      }}
                      className={`mt-0.5 flex w-full cursor-pointer items-center justify-between rounded px-2.5 py-2 text-left transition-colors ${
                        isActive
                          ? 'bg-signal/15 text-signal'
                          : 'text-ink hover:bg-panel-elevated'
                      }`}
                    >
                      <div className="min-w-0 pr-2">
                        <div className="truncate font-sans text-xs font-medium">
                          {mod.title}
                        </div>
                        <div className="truncate font-mono text-[9px] text-ink-muted">
                          {mod.toolName}
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-[9px] text-signal">
                        {mod.toolCode.split(' // ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Interactive CLI Trigger */}
          <button
            type="button"
            onClick={onOpenTerminal}
            className="hw-keycap inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-signal/50 bg-panel px-2 py-1.5 font-mono text-[10px] tracking-[0.14em] text-signal uppercase transition-colors hover:bg-signal hover:text-chassis sm:px-2.5"
            title="Open AEGIS Cyber Terminal (Ctrl+K or /)"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span className="hidden md:inline">CLI</span>
            <kbd className="hidden rounded border border-current/30 px-1 text-[8px] lg:inline">
              /
            </kbd>
          </button>

          {/* Hardware Backlight Switcher */}
          <div className="relative" ref={themeRef}>
            <button
              type="button"
              onClick={() => setThemesOpen((prev) => !prev)}
              className="hw-keycap inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/15 bg-panel px-2 py-1.5 font-mono text-[10px] tracking-[0.14em] text-ink uppercase transition-colors hover:border-signal/70 sm:px-2.5"
              title="Switch Hardware Backlight Color"
            >
              <Palette className="h-3.5 w-3.5 text-signal" />
              <span className="hidden sm:inline">{currentTheme.shortLabel}</span>
            </button>

            {themesOpen && (
              <div className="fixed inset-x-3 top-[64px] z-50 rounded-lg border border-signal/45 bg-panel p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.85)] sm:absolute sm:inset-x-auto sm:top-auto sm:right-0 sm:mt-2 sm:w-60">
                <div className="border-b border-white/10 px-2.5 py-1.5 font-mono text-[9px] tracking-[0.18em] text-signal uppercase">
                  LCD Backlight Mode
                </div>
                {HARDWARE_THEMES.map((theme) => {
                  const selected = theme.id === activeThemeId;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => {
                        onSelectTheme(theme.id);
                        setThemesOpen(false);
                      }}
                      className={`mt-1 flex w-full cursor-pointer items-center justify-between rounded px-2.5 py-2 text-left transition-colors ${
                        selected ? 'bg-panel-elevated text-ink' : 'text-ink-muted hover:bg-panel-elevated hover:text-ink'
                      }`}
                    >
                      <div>
                        <div className="font-sans text-xs font-medium text-ink">
                          {theme.name}
                        </div>
                        <div className="font-mono text-[9px] text-ink-muted">
                          {theme.hardwareRef}
                        </div>
                      </div>
                      <span
                        className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/30"
                        style={{ backgroundColor: theme.signal }}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
