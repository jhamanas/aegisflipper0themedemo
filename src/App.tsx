import { AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CyberTerminalModal } from './components/CyberTerminalModal';
import { HomeWorkbench } from './components/HomeWorkbench';
import { ToolDestinationPage } from './components/ToolDestinationPage';
import { WorkbenchHeader } from './components/WorkbenchHeader';
import {
  applyHardwareTheme,
  getThemeById,
  loadSavedThemeId,
  type HardwareThemeId,
} from './data/themes';

function WorkbenchRoutes() {
  const location = useLocation();
  const [themeId, setThemeId] = useState<HardwareThemeId>(() => loadSavedThemeId());
  const [terminalOpen, setTerminalOpen] = useState(false);

  const handleSelectTheme = (id: HardwareThemeId) => {
    setThemeId(id);
    applyHardwareTheme(getThemeById(id));
  };

  useEffect(() => {
    applyHardwareTheme(getThemeById(themeId));
  }, [themeId]);

  useEffect(() => {
    const handleSelectStart = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT'
      ) {
        return;
      }
      e.preventDefault();
    };

    const handleDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) {
        e.preventDefault();
        return;
      }
      const anchor = target.closest('a[href]');
      if (anchor && target.tagName !== 'IMG') {
        return;
      }
      e.preventDefault();
    };

    document.addEventListener('selectstart', handleSelectStart);
    document.addEventListener('dragstart', handleDragStart);
    return () => {
      document.removeEventListener('selectstart', handleSelectStart);
      document.removeEventListener('dragstart', handleDragStart);
    };
  }, []);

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
        return;
      }

      if (!isTyping && e.key === '/') {
        e.preventDefault();
        setTerminalOpen(true);
      }

      if (e.key === 'Escape' && terminalOpen) {
        setTerminalOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [terminalOpen]);

  return (
    <div className="min-h-screen bg-chassis text-ink">
      <WorkbenchHeader
        activeThemeId={themeId}
        onSelectTheme={handleSelectTheme}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={<HomeWorkbench onOpenTerminal={() => setTerminalOpen(true)} />}
          />
          <Route path="/node/:slug" element={<ToolDestinationPage />} />
          <Route path="*" element={<ToolDestinationPage />} />
        </Routes>
      </AnimatePresence>

      <CyberTerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onSelectTheme={handleSelectTheme}
      />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <WorkbenchRoutes />
    </BrowserRouter>
  );
}

export default App;
