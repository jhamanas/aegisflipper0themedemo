import { Terminal, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AEGIS_ABOUT, AEGIS_CONTACT, AEGIS_EVENTS, AEGIS_MEMBERS } from '../data/aegisClubData';
import type { HardwareThemeId } from '../data/themes';
import { MAIN_MENU_MODULES } from '../data/toolkitConfig';

interface CyberTerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTheme: (id: HardwareThemeId) => void;
}

interface LogLine {
  id: number;
  kind: 'input' | 'output' | 'accent' | 'error';
  text: string;
}

const INITIAL_LOGS: LogLine[] = [
  { id: 1, kind: 'accent', text: 'AEGIS-ZERO INTERACTIVE SHELL v2.6 // DSCE CSE (CYBER SECURITY)' },
  { id: 2, kind: 'output', text: 'Type "help" for commands, "ls" for pages, or "open events".' },
];

export function CyberTerminalModal({
  isOpen,
  onClose,
  onSelectTheme,
}: CyberTerminalModalProps) {
  const navigate = useNavigate();
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<LogLine[]>(INITIAL_LOGS);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(10);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  if (!isOpen) return null;

  const pushLines = (entries: Array<{ kind: LogLine['kind']; text: string }>) => {
    setLogs((prev) => [
      ...prev,
      ...entries.map((e) => ({ id: nextId.current++, kind: e.kind, text: e.text })),
    ]);
  };

  const handleCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    pushLines([{ kind: 'input', text: `aegis@dsce:~$ ${trimmed}` }]);

    const parts = trimmed.toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const arg = parts.slice(1).join(' ');

    if (cmd === 'help') {
      pushLines([
        { kind: 'accent', text: 'AVAILABLE COMMANDS:' },
        { kind: 'output', text: `  ls                     List all ${MAIN_MENU_MODULES.length} main pages` },
        { kind: 'output', text: '  open <slug|keyword>    Launch a main page (e.g. open events, open members)' },
        { kind: 'output', text: '  whoami                 Display AEGIS club overview & location' },
        { kind: 'output', text: '  stats                  Print live roster, events & achievement metrics' },
        { kind: 'output', text: '  events                 List flagship AEGIS hackathons & CTFs' },
        { kind: 'output', text: '  theme <mode>           Switch theme: futuristic | flipper | dark | light | minimal' },
        { kind: 'output', text: '  clear                  Clear terminal output' },
        { kind: 'output', text: '  exit                   Close terminal' },
      ]);
      return;
    }

    if (cmd === 'ls') {
      pushLines([
        { kind: 'accent', text: 'MOUNTED HARDWARE MODULES (/node/*):' },
        ...MAIN_MENU_MODULES.map((m) => ({
          kind: 'output' as const,
          text: `  ${m.slug.padEnd(16)} [${m.toolName.padEnd(20)}] -> ${m.title}`,
        })),
      ]);
      return;
    }

    if (cmd === 'whoami') {
      pushLines([
        { kind: 'accent', text: AEGIS_ABOUT.title },
        { kind: 'output', text: AEGIS_ABOUT.lead },
        { kind: 'output', text: `Contact: ${AEGIS_CONTACT.email}` },
      ]);
      return;
    }

    if (cmd === 'stats') {
      pushLines([
        { kind: 'accent', text: 'AEGIS TELEMETRY:' },
        ...AEGIS_ABOUT.stats.map((s) => ({
          kind: 'output' as const,
          text: `  ${s.label.padEnd(18)}: ${s.value}`,
        })),
        { kind: 'output', text: `  Directory Profiles : ${AEGIS_MEMBERS.length} Members & Faculty` },
      ]);
      return;
    }

    if (cmd === 'events') {
      pushLines([
        { kind: 'accent', text: 'FLAGSHIP MISSIONS:' },
        ...AEGIS_EVENTS.map((ev) => ({
          kind: 'output' as const,
          text: `  [${ev.missionId}] ${ev.title} (${ev.date}) — ${ev.type}`,
        })),
      ]);
      return;
    }

    if (cmd === 'theme') {
      const map: Record<string, HardwareThemeId> = {
        futuristic: 'futuristic',
        mint: 'futuristic',
        green: 'futuristic',
        flipper: 'flipper',
        amber: 'flipper',
        orange: 'flipper',
        dark: 'dark',
        cyan: 'dark',
        light: 'light',
        minimal: 'minimal',
      };
      const target = map[arg];
      if (!target) {
        pushLines([{ kind: 'error', text: 'Usage: theme <futuristic|flipper|dark|light|minimal>' }]);
        return;
      }
      onSelectTheme(target);
      pushLines([{ kind: 'accent', text: `Switched workbench theme to: ${target}` }]);
      return;
    }

    if (cmd === 'open' || cmd === 'cd') {
      if (!arg) {
        pushLines([{ kind: 'error', text: 'Specify a main page slug, e.g. "open events" or "ls".' }]);
        return;
      }
      const match = MAIN_MENU_MODULES.find(
        (m) =>
          m.slug.toLowerCase() === arg ||
          m.slug.toLowerCase().includes(arg) ||
          m.title.toLowerCase().includes(arg) ||
          m.toolName.toLowerCase().includes(arg)
      );
      if (!match) {
        pushLines([{ kind: 'error', text: `Module "${arg}" not found. Run "ls" to see valid slugs.` }]);
        return;
      }
      pushLines([{ kind: 'accent', text: `Booting ${match.toolName} (${match.title})...` }]);
      setTimeout(() => {
        onClose();
        navigate(match.destinationUrl);
      }, 220);
      return;
    }

    if (cmd === 'clear') {
      setLogs([]);
      return;
    }

    if (cmd === 'exit' || cmd === 'quit') {
      onClose();
      return;
    }

    pushLines([{ kind: 'error', text: `Command not found: ${cmd}. Type "help".` }]);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleCommand(input);
    setInput('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="AEGIS Cyber Terminal"
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-xl border border-signal/60 bg-chassis shadow-[0_25px_75px_rgba(0,0,0,0.9)]">
        {/* Title bar */}
        <div className="flex items-center justify-between border-b border-signal/30 bg-panel px-4 py-2.5">
          <div className="flex items-center gap-2 font-mono text-xs text-signal">
            <Terminal className="h-4 w-4" />
            <span>AEGIS-ZERO // UART SERIAL TERMINAL</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            className="cursor-pointer rounded p-1 text-ink-muted hover:bg-panel-elevated hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Output */}
        <div className="crt-scanlines h-80 overflow-y-auto p-4 font-mono text-xs leading-relaxed">
          {logs.map((line) => (
            <div
              key={line.id}
              className={`whitespace-pre-wrap ${
                line.kind === 'input'
                  ? 'mt-1.5 font-semibold text-ink'
                  : line.kind === 'accent'
                    ? 'text-signal'
                    : line.kind === 'error'
                      ? 'text-rose-400'
                      : 'text-ink-muted'
              }`}
            >
              {line.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Prompt */}
        <form
          onSubmit={onSubmit}
          className="flex items-center gap-2 border-t border-signal/30 bg-panel px-4 py-2.5 font-mono text-xs"
        >
          <span className="shrink-0 text-signal">aegis@dsce:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="help | ls | open events"
            className="w-full bg-transparent text-ink placeholder:text-ink-muted/45 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
