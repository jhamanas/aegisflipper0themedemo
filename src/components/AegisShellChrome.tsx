import { ArrowUpRight, LayoutGrid, Palette, Terminal, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HARDWARE_THEMES, type HardwareThemeId } from '../data/themes';
import { MAIN_MENU_MODULES } from '../data/toolkitConfig';
import { assetUrl } from '../utils/assetUrl';

interface AegisShellChromeProps {
  activeThemeId: HardwareThemeId;
  onSelectTheme: (id: HardwareThemeId) => void;
  onOpenTerminal: () => void;
}

const TOP_ROUTES = [
  { label: 'AEGIS.page', path: '/' },
  { label: 'Core.node', path: '/node/core-processor' },
  { label: 'Events.node', path: '/node/events' },
  { label: 'CTF.node', path: '/node/ctf-challenges' },
  { label: 'Members.node', path: '/node/members' },
  { label: 'Gallery.node', path: '/node/gallery' },
];

const DOCK_MAIN_LINKS = [
  { label: 'About', path: '/node/core-processor' },
  { label: 'Events', path: '/node/events' },
  { label: 'CTFs', path: '/node/ctf-challenges' },
  { label: 'Team', path: '/node/members' },
  { label: 'Gallery', path: '/node/gallery' },
];

export function AegisShellChrome({
  activeThemeId,
  onSelectTheme,
  onOpenTerminal,
}: AegisShellChromeProps) {
  const location = useLocation();
  const [popupState, setPopupState] = useState<{ panel: '' | 'menu' | 'theme'; path: string }>({
    panel: '',
    path: location.pathname,
  });
  const dockRef = useRef<HTMLElement>(null);
  const popup = popupState.path === location.pathname ? popupState.panel : '';

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setPopupState((prev) => ({ ...prev, panel: '' }));
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPopupState((prev) => ({ ...prev, panel: '' }));
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const closePopup = () => setPopupState((prev) => ({ ...prev, panel: '' }));

  const togglePopup = (panel: 'menu' | 'theme') => {
    setPopupState((prev) => ({
      panel: prev.path === location.pathname && prev.panel === panel ? '' : panel,
      path: location.pathname,
    }));
  };

  return (
    <>
      {/* Fixed 34px Top Status Bar */}
      <header className="aegis-header" aria-label="Primary route status bar">
        <nav className="aegis-header-nav" aria-label="Quick pages">
          {TOP_ROUTES.map((item) => {
            const isCurrent = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`aegis-header-link ${isCurrent ? 'current' : ''}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onOpenTerminal}
          className="aegis-console-btn"
          title="Open AEGIS Interactive Terminal (Ctrl+K or /)"
        >
          <Terminal className="h-3.5 w-3.5 shrink-0" />
          <span>Console.log</span>
        </button>
      </header>

      {/* Bottom Floating Glassmorphic Dock */}
      <nav ref={dockRef} className="aegis-dock" aria-label="Main navigation dock">
        {popup && (
          <div
            className="aegis-dock-popup"
            role="dialog"
            aria-label={popup === 'theme' ? 'Theme selector' : 'Multipage directory'}
          >
            <button
              type="button"
              aria-label="Close panel"
              onClick={closePopup}
              className="absolute top-3.5 right-3.5 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 text-[#92aaa5] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>

            {popup === 'theme' ? (
              <div>
                <div className="mb-3 font-mono text-[11px] tracking-[0.14em] text-[var(--primary)] uppercase">
                  Theme Studio
                </div>
                <div className="space-y-1">
                  {HARDWARE_THEMES.map((theme) => {
                    const isPressed = theme.id === activeThemeId;
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        aria-pressed={isPressed}
                        onClick={() => {
                          onSelectTheme(theme.id);
                          closePopup();
                        }}
                        className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                          isPressed
                            ? 'bg-white/10 text-[var(--primary)]'
                            : 'text-[#f1fff8] hover:bg-white/5 hover:text-[var(--primary)]'
                        }`}
                      >
                        <span
                          className="h-4 w-4 shrink-0 rounded-full border border-white/25"
                          style={{ background: theme.primary }}
                        />
                        <span className="min-w-0 flex-1 truncate font-medium">{theme.name}</span>
                        <span className="font-mono text-[11px] opacity-75">{theme.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-3 font-mono text-[11px] tracking-[0.14em] text-[var(--primary)] uppercase">
                  Multipage Directory ({MAIN_MENU_MODULES.length + 1})
                </div>
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  <Link
                    to="/"
                    onClick={closePopup}
                    className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium transition-colors ${
                      location.pathname === '/'
                        ? 'bg-white/10 text-[var(--primary)]'
                        : 'text-[#f1fff8] hover:bg-white/5 hover:text-[var(--primary)]'
                    }`}
                  >
                    <span>Home Workbench</span>
                    <span className="font-mono text-[11px] opacity-75">/</span>
                  </Link>
                  {MAIN_MENU_MODULES.map((mod) => {
                    const isCurrent = location.pathname === mod.destinationUrl;
                    return (
                      <Link
                        key={mod.id}
                        to={mod.destinationUrl}
                        onClick={closePopup}
                        className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium transition-colors ${
                          isCurrent
                            ? 'bg-white/10 text-[var(--primary)]'
                            : 'text-[#f1fff8] hover:bg-white/5 hover:text-[var(--primary)]'
                        }`}
                      >
                        <span className="truncate pr-2">{mod.title}</span>
                        <span className="shrink-0 font-mono text-[11px] opacity-75">
                          {mod.toolCode.split(' ')[0]}
                        </span>
                      </Link>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    closePopup();
                    onOpenTerminal();
                  }}
                  className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 font-mono text-[11px] text-[var(--primary)] transition-colors hover:border-[var(--primary)]"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  <span>Open Interactive Shell (`/` or Ctrl+K)</span>
                </button>
              </div>
            )}
          </div>
        )}

        <Link
          to="/"
          aria-label="AEGIS Home"
          className="aegis-dock-item aegis-dock-dark shrink-0"
          onClick={closePopup}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--primary)] p-0.5">
            <img
              src={assetUrl('/assets/club/aegis-emblem-lcd.svg')}
              alt=""
              draggable={false}
              className="h-full w-full object-contain"
            />
          </span>
          <span className="font-mono text-xs font-bold tracking-[0.14em] uppercase">AEGIS</span>
        </Link>

        <div className="aegis-dock-mainlinks">
          {DOCK_MAIN_LINKS.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={isActive ? 'aegis-dock-selected' : ''}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <button
          type="button"
          aria-label="Change theme"
          aria-expanded={popup === 'theme'}
          onClick={() => togglePopup('theme')}
          className={`aegis-dock-item ${popup === 'theme' ? 'aegis-dock-selected' : ''}`}
        >
          <Palette className="h-[18px] w-[18px]" />
        </button>

        <button
          type="button"
          aria-label="Open multipage directory"
          aria-expanded={popup === 'menu'}
          onClick={() => togglePopup('menu')}
          className={`aegis-dock-item ${popup === 'menu' ? 'aegis-dock-selected' : ''}`}
        >
          <LayoutGrid className="h-[18px] w-[18px]" />
        </button>

        <Link
          to="/node/contact?topic=join"
          className="aegis-dock-item aegis-dock-dark shrink-0 font-semibold"
          onClick={closePopup}
        >
          <span>Join</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </nav>
    </>
  );
}
