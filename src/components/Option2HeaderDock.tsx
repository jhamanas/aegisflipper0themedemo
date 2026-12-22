import { ArrowUpRight, LayoutGrid, Palette, Terminal, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AEGIS_ABOUT, AEGIS_EVENTS, AEGIS_MEMBERS } from '../data/aegisClubData';
import {
  FONT_CHOICES,
  OPTION2_ROUTES,
  OPTION2_THEMES,
  type Option2ThemeId,
} from '../data/themes';
import { ShieldBadgeSvg } from './Option2Visuals';

export interface Option2ModalPayload {
  draft?: string;
  member?: (typeof AEGIS_MEMBERS)[number];
  event?: (typeof AEGIS_EVENTS)[number];
  award?: {
    id: string;
    title: string;
    subtitle: string;
    rank: string;
    date: string;
    description: string;
    members: string[];
    image: string;
  };
  list?: string[];
  i?: number;
}

interface Option2HeaderDockProps {
  themeId: Option2ThemeId;
  onSelectTheme: (id: Option2ThemeId) => void;
  typeface: string;
  onSelectTypeface: (key: string) => void;
  onOpenModal: (payload: Option2ModalPayload) => void;
}

const DOCK_MAIN_ROUTES = OPTION2_ROUTES.filter((r) =>
  ['about', 'events', 'projects', 'team', 'gallery', 'contact'].includes(r.id)
);

export function Option2HeaderDock({
  themeId,
  onSelectTheme,
  typeface,
  onSelectTypeface,
  onOpenModal,
}: Option2HeaderDockProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const dockRef = useRef<HTMLElement>(null);

  const [popupState, setPopupState] = useState<{
    panel: '' | 'menu' | 'theme' | 'fonts' | 'console';
    path: string;
  }>({
    panel: '',
    path: location.pathname,
  });
  const [terminalReply, setTerminalReply] = useState('Type help for commands.');

  const openPanel = popupState.path === location.pathname ? popupState.panel : '';

  const closePopup = () => setPopupState((prev) => ({ ...prev, panel: '' }));

  const togglePanel = (panel: 'menu' | 'theme' | 'fonts' | 'console') => {
    setPopupState((prev) => ({
      panel: prev.path === location.pathname && prev.panel === panel ? '' : panel,
      path: location.pathname,
    }));
  };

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

  const handleTerminalSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const inputEl = form.elements.namedItem('command') as HTMLInputElement | null;
    const cmd = (inputEl?.value ?? '').trim().toLowerCase();
    if (inputEl) inputEl.value = '';
    if (!cmd) return;

    const matchedRoute = OPTION2_ROUTES.find(
      (r) => r.id === cmd || r.label.toLowerCase() === cmd || r.path === cmd
    );
    if (matchedRoute) {
      closePopup();
      navigate(matchedRoute.path);
      return;
    }

    if (cmd === 'help') {
      setTerminalReply(
        `Pages: ${OPTION2_ROUTES.map((r) => r.id).join(', ')}\nCommands: theme, fonts, join, clear, exit`
      );
      return;
    }
    if (cmd === 'clear') {
      setTerminalReply('');
      return;
    }
    if (cmd === 'theme') {
      togglePanel('theme');
      return;
    }
    if (cmd === 'fonts') {
      togglePanel('fonts');
      return;
    }
    if (cmd === 'join') {
      closePopup();
      onOpenModal({ draft: 'Join AEGIS' });
      return;
    }
    if (cmd === 'exit') {
      closePopup();
      return;
    }

    setTerminalReply(`Unknown command "${cmd}". Type help.`);
  };

  return (
    <nav ref={dockRef} className="dock" aria-label="Main">
      {openPanel && (
        <div
          className="popup"
          role="dialog"
          aria-label={
            openPanel === 'menu'
              ? 'Page directory'
              : openPanel === 'theme'
                ? 'Theme selector'
                : openPanel === 'fonts'
                  ? 'Font selector'
                  : 'Console.log terminal'
          }
        >
          <button
            type="button"
            className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] hover:border-[var(--primary)]"
            aria-label="Close panel"
            onClick={closePopup}
          >
            <X className="h-4 w-4" />
          </button>

          {openPanel === 'menu' && (
            <>
              <small>Pages</small>
              <div className="grid grid-cols-2 gap-2">
                {OPTION2_ROUTES.map((route) => (
                  <Link
                    key={route.id}
                    to={route.path}
                    aria-pressed={location.pathname === route.path ? 'true' : undefined}
                    onClick={closePopup}
                  >
                    {route.label}
                  </Link>
                ))}
              </div>
            </>
          )}

          {openPanel === 'theme' && (
            <>
              <small>Theme</small>
              {OPTION2_THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={themeId === t.id}
                  onClick={() => {
                    onSelectTheme(t.id);
                    closePopup();
                  }}
                >
                  <i style={{ background: t.primary }} />
                  <span>{t.id}</span>
                </button>
              ))}
            </>
          )}

          {openPanel === 'fonts' && (
            <>
              <small>Font style</small>
              {Object.entries(FONT_CHOICES).map(([label, family]) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={typeface === label}
                  className="typeChoice"
                  onClick={() => {
                    onSelectTypeface(label);
                    closePopup();
                  }}
                >
                  <span style={{ fontFamily: family }}>Aa</span>
                  <span style={{ fontFamily: family }}>{label}</span>
                </button>
              ))}
              <button
                type="button"
                className="typeReset"
                aria-pressed={!typeface}
                onClick={() => {
                  onSelectTypeface('');
                  closePopup();
                }}
              >
                Default font pairing
              </button>
            </>
          )}

          {openPanel === 'console' && (
            <>
              <small>Console.log</small>
              <pre>
                {[
                  '$ aegis --status',
                  ...AEGIS_ABOUT.stats.map((s) => `> ${s.label}  ${s.value}`),
                  `> route  ${location.pathname} █`,
                ].join('\n')}
              </pre>
              {terminalReply && <pre className="mt-2 opacity-90">{terminalReply}</pre>}
              <form className="terminalLine" onSubmit={handleTerminalSubmit}>
                <span>&gt;</span>
                <input
                  name="command"
                  autoFocus
                  aria-label="Terminal command"
                  autoComplete="off"
                  placeholder="help | events | team | theme"
                />
              </form>
            </>
          )}
        </div>
      )}

      <Link
        to="/"
        aria-label="Home"
        className="badge"
        onClick={closePopup}
      >
        <ShieldBadgeSvg />
        <span>AEGIS</span>
      </Link>

      <div className="mainlinks">
        {DOCK_MAIN_ROUTES.map((route) => (
          <Link
            key={route.id}
            to={route.path}
            aria-current={location.pathname === route.path ? 'page' : undefined}
            className={location.pathname === route.path ? 'selected' : ''}
            onClick={closePopup}
          >
            {route.label}
          </Link>
        ))}
      </div>

      <button
        type="button"
        className="consoleButton"
        aria-label="Open terminal"
        aria-expanded={openPanel === 'console'}
        onClick={() => togglePanel('console')}
      >
        <Terminal size={20} />
        <span className="nav-control-label">Terminal</span>
      </button>

      <button
        type="button"
        aria-label="Change theme"
        aria-expanded={openPanel === 'theme'}
        onClick={() => togglePanel('theme')}
      >
        <i className="beacon" />
        <Palette size={15} />
        <span className="nav-control-label">Theme</span>
      </button>

      <button
        type="button"
        className="fontKey"
        aria-label="Change font"
        aria-expanded={openPanel === 'fonts'}
        onClick={() => togglePanel('fonts')}
      >
        Aa <span className="nav-control-label">Font</span>
      </button>

      <button
        type="button"
        aria-label="Open navigation"
        aria-expanded={openPanel === 'menu'}
        onClick={() => togglePanel('menu')}
      >
        <LayoutGrid size={21} />
        <span className="nav-control-label">Menu</span>
      </button>

      <button
        type="button"
        className="joinButton"
        onClick={() => {
          closePopup();
          onOpenModal({ draft: 'Join AEGIS' });
        }}
      >
        Join<span> AEGIS</span>
        <ArrowUpRight size={17} />
      </button>
    </nav>
  );
}
