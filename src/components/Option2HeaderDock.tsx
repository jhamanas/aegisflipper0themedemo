import { ArrowUpRight, LayoutGrid, Palette, Terminal, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AEGIS_ACHIEVEMENTS,
  AEGIS_EVENTS,
  AEGIS_LOCATION,
  AEGIS_MEMBERS,
} from '../data/aegisClubData';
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

const CONSOLE_WELCOME =
  'New here? Tap a quick button above or type any command below (try "help", "events", or "join").';

const CONSOLE_SHORTCUTS = [
  { cmd: 'help', label: 'Help' },
  { cmd: 'info', label: 'What is AEGIS?' },
  { cmd: 'events', label: 'Events' },
  { cmd: 'projects', label: 'Projects' },
  { cmd: 'join', label: 'Join club' },
  { cmd: 'theme', label: 'Colors' },
] as const;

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
  const [terminalReply, setTerminalReply] = useState(CONSOLE_WELCOME);

  const openPanel = popupState.path === location.pathname ? popupState.panel : '';
  const currentRoute =
    OPTION2_ROUTES.find((r) => r.path === location.pathname) ?? OPTION2_ROUTES[0];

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

  const runConsoleCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    const matchedRoute = OPTION2_ROUTES.find(
      (r) => r.id === cmd || r.label.toLowerCase() === cmd || r.path === cmd
    );
    if (matchedRoute) {
      setTerminalReply(`Opened ${matchedRoute.label} (${matchedRoute.path}).`);
      closePopup();
      navigate(matchedRoute.path);
      return;
    }

    if (cmd === 'help' || cmd === '?' || cmd === 'commands') {
      setTerminalReply(
        [
          'How to use this console:',
          '• Go to any page: home, about, events, projects, achievements, gallery, team, contact',
          '• Quick actions:',
          '  info   — Plain-English overview of AEGIS',
          '  join   — Open the Join AEGIS form',
          '  map    — Open DSCE campus location in Maps',
          '  theme  — Change site colors',
          '  fonts  — Change typography',
          '  clear  — Reset this message area',
          '  exit   — Close this console',
        ].join('\n')
      );
      return;
    }
    if (cmd === 'info' || cmd === 'who' || cmd === 'whoami' || cmd === 'aegis') {
      setTerminalReply(
        [
          'AEGIS is the official student Cyber Security Club of the Department of CSE (Cyber Security) at DSCE, Bengaluru.',
          `Right now on this site: ${AEGIS_MEMBERS.length} club profiles, ${AEGIS_EVENTS.length} hosted events, and ${AEGIS_ACHIEVEMENTS.length} recorded achievements.`,
        ].join('\n')
      );
      return;
    }
    if (cmd === 'pages' || cmd === 'ls') {
      setTerminalReply(
        `Available pages:\n${OPTION2_ROUTES.map((r) => `  ${r.id.padEnd(13)} -> ${r.label} (${r.path})`).join('\n')}`
      );
      return;
    }
    if (cmd === 'map' || cmd === 'location') {
      window.open(AEGIS_LOCATION.mapUrl, '_blank', 'noreferrer');
      setTerminalReply(`Opened campus map for ${AEGIS_LOCATION.institution} in a new tab.`);
      return;
    }
    if (cmd === 'clear' || cmd === 'reset') {
      setTerminalReply(CONSOLE_WELCOME);
      return;
    }
    if (cmd === 'theme' || cmd === 'themes' || cmd === 'color' || cmd === 'colors') {
      togglePanel('theme');
      return;
    }
    if (cmd === 'font' || cmd === 'fonts') {
      togglePanel('fonts');
      return;
    }
    if (cmd === 'join' || cmd === 'apply' || cmd === 'register') {
      closePopup();
      onOpenModal({ draft: 'Join AEGIS' });
      return;
    }
    if (cmd === 'exit' || cmd === 'close' || cmd === 'quit') {
      closePopup();
      return;
    }

    setTerminalReply(
      `Couldn't find "${cmd}". Type "help" to see all commands and page names, or tap a button above.`
    );
  };

  const handleTerminalSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const inputEl = form.elements.namedItem('command') as HTMLInputElement | null;
    const cmd = inputEl?.value ?? '';
    if (inputEl) inputEl.value = '';
    runConsoleCommand(cmd);
  };

  return (
    <nav ref={dockRef} className="dock" aria-label="Main">
      {openPanel && (
        <div
          className={`popup ${openPanel === 'console' ? 'console-popup' : ''}`}
          role="dialog"
          aria-label={
            openPanel === 'menu'
              ? 'Page directory'
              : openPanel === 'theme'
                ? 'Theme selector'
                : openPanel === 'fonts'
                  ? 'Font selector'
                  : 'Quick Command Console'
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
              <small>Quick Console · Beginner Friendly</small>
              <div className="console-status">
                <div>
                  <strong>Current page:</strong> {currentRoute.label}{' '}
                  <span>({currentRoute.path})</span>
                </div>
                <div>
                  <strong>Active theme:</strong> {themeId}
                </div>
              </div>

              <div className="console-chips" aria-label="Quick console commands">
                {CONSOLE_SHORTCUTS.map((item) => (
                  <button
                    key={item.cmd}
                    type="button"
                    onClick={() => runConsoleCommand(item.cmd)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {terminalReply && <pre className="console-output">{terminalReply}</pre>}

              <form className="terminalLine" onSubmit={handleTerminalSubmit}>
                <span>&gt;</span>
                <input
                  name="command"
                  autoFocus
                  aria-label="Type a page or command"
                  autoComplete="off"
                  placeholder="Type help, events, join, map..."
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
      </button>

      <button
        type="button"
        aria-label="Change theme"
        aria-expanded={openPanel === 'theme'}
        onClick={() => togglePanel('theme')}
      >
        <i className="beacon" />
        <Palette size={15} />
      </button>

      <button
        type="button"
        className="fontKey"
        aria-label="Change font"
        aria-expanded={openPanel === 'fonts'}
        onClick={() => togglePanel('fonts')}
      >
        Aa
      </button>

      <button
        type="button"
        aria-label="Open navigation"
        aria-expanded={openPanel === 'menu'}
        onClick={() => togglePanel('menu')}
      >
        <LayoutGrid size={21} />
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
