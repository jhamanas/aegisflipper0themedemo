import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AegisShellChrome } from './components/AegisShellChrome';
import { CyberTerminalModal } from './components/CyberTerminalModal';
import { HomeWorkbench } from './components/HomeWorkbench';
import { ToolDestinationPage } from './components/ToolDestinationPage';
import {
  applyHardwareTheme,
  getThemeById,
  loadSavedThemeId,
  type HardwareThemeId,
} from './data/themes';

const ROUTER_BASENAME =
  import.meta.env.BASE_URL === '/' ? '/' : import.meta.env.BASE_URL.replace(/\/+$/, '');

function AppShell() {
  const [themeId, setThemeId] = useState<HardwareThemeId>(() => loadSavedThemeId());
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    applyHardwareTheme(getThemeById(themeId));
  }, [themeId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (e.key === '/' && !isTyping && !terminalOpen) {
        e.preventDefault();
        setTerminalOpen(true);
      } else if (e.key === 'Escape' && terminalOpen) {
        setTerminalOpen(false);
      }
    };

    const onSelectStart = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const tag = target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable) {
        return;
      }
      e.preventDefault();
    };

    const onDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      // Preserve native dragging for <a href> links so users can drag links to open in another tab
      const link = target.closest('a[href]');
      if (link) return;
      e.preventDefault();
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('selectstart', onSelectStart);
    document.addEventListener('dragstart', onDragStart);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('selectstart', onSelectStart);
      document.removeEventListener('dragstart', onDragStart);
    };
  }, [terminalOpen]);

  return (
    <div className="aegis-site" data-theme={themeId}>
      <AegisShellChrome
        activeThemeId={themeId}
        onSelectTheme={setThemeId}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <Routes>
        <Route path="/" element={<HomeWorkbench />} />
        <Route path="/node/events/hackathon/:slug" element={<ToolDestinationPage />} />
        <Route path="/node/ctf/:slug" element={<ToolDestinationPage />} />
        <Route path="/node/sandbox" element={<Navigate to="/node/events/hackathon/sandbox" replace />} />
        <Route path="/node/glitchcraft" element={<Navigate to="/node/ctf/glitchcraft" replace />} />
        <Route path="/node/:slug" element={<ToolDestinationPage />} />
        <Route path="*" element={<ToolDestinationPage />} />
      </Routes>

      <CyberTerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onSelectTheme={setThemeId}
      />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter basename={ROUTER_BASENAME}>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
