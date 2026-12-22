import { useEffect, useState, type ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Option2Footer } from './components/Option2Footer';
import { Option2HeaderDock, type Option2ModalPayload } from './components/Option2HeaderDock';
import { Option2HomePage } from './components/Option2HomePage';
import { Option2ModalDialog } from './components/Option2ModalDialog';
import {
  Option2AboutPage,
  Option2AchievementsPage,
  Option2ContactPage,
  Option2EventsPage,
  Option2GalleryPage,
  Option2ProjectsPage,
  Option2TeamPage,
} from './components/Option2Pages';
import {
  applyOption2Theme,
  applyOption2Typeface,
  getThemeById,
  loadSavedThemeId,
  loadSavedTypeface,
  type Option2ThemeId,
} from './data/themes';

const ROUTER_BASENAME =
  import.meta.env.BASE_URL === '/' ? '/' : import.meta.env.BASE_URL.replace(/\/+$/, '');

function SubpageLayout({
  children,
  onOpenModal,
}: {
  children: ReactNode;
  onOpenModal: (payload: Option2ModalPayload) => void;
}) {
  return (
    <main className="page-shell">
      <div className="flex-1">{children}</div>
      <Option2Footer onOpenModal={onOpenModal} />
    </main>
  );
}

function AppShell() {
  const location = useLocation();
  const [themeId, setThemeId] = useState<Option2ThemeId>(() => loadSavedThemeId());
  const [typeface, setTypeface] = useState<string>(() => loadSavedTypeface());
  const [modalValue, setModalValue] = useState<Option2ModalPayload | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  useEffect(() => {
    document.title = 'AEGIS · Cyber Security Club';
    applyOption2Theme(getThemeById(themeId));
  }, [themeId]);

  useEffect(() => {
    applyOption2Typeface(typeface);
  }, [typeface]);

  // Option 2 RGB glitch micro-interaction + selection/drag protections
  useEffect(() => {
    let lastTarget: HTMLElement | null = null;
    let lastTime = 0;
    let timerId: number | undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const onInteract = (e: Event) => {
      if (reduced.matches) return;
      const target = (e.target as HTMLElement | null)?.closest(
        '.dock a, .dock button, h1, h2, h3, .subtitle, .actions > *, .cta, .domain strong, .signalWord, .footerLogo, .filters button'
      ) as HTMLElement | null;
      if (!target) return;

      if (e.type === 'pointermove') {
        const pe = e as PointerEvent;
        if (pe.pointerType === 'touch') return;
        if (lastTarget === target && performance.now() - lastTime < 355) return;
        target.style.setProperty('--shift', pe.movementX < 0 ? '-2px' : '2px');
      } else {
        target.style.setProperty('--shift', '2px');
      }

      if (lastTarget && lastTarget !== target) {
        lastTarget.classList.remove('glitch');
      }
      lastTarget = target;
      lastTime = performance.now();
      target.classList.remove('glitch');
      void target.offsetWidth;
      target.classList.add('glitch');
      window.clearTimeout(timerId);
      timerId = window.setTimeout(() => target.classList.remove('glitch'), 285);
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
      if (target.closest('a[href]')) return;
      e.preventDefault();
    };

    document.addEventListener('pointermove', onInteract);
    document.addEventListener('pointerdown', onInteract);
    document.addEventListener('focusin', onInteract);
    document.addEventListener('selectstart', onSelectStart);
    document.addEventListener('dragstart', onDragStart);
    return () => {
      window.clearTimeout(timerId);
      document.removeEventListener('pointermove', onInteract);
      document.removeEventListener('pointerdown', onInteract);
      document.removeEventListener('focusin', onInteract);
      document.removeEventListener('selectstart', onSelectStart);
      document.removeEventListener('dragstart', onDragStart);
    };
  }, []);

  return (
    <div className="site" data-theme={themeId}>
      <Option2HeaderDock
        themeId={themeId}
        onSelectTheme={setThemeId}
        typeface={typeface}
        onSelectTypeface={setTypeface}
        onOpenModal={setModalValue}
      />

      <Routes>
        <Route path="/" element={<Option2HomePage onOpenModal={setModalValue} />} />
        <Route
          path="/about"
          element={
            <SubpageLayout onOpenModal={setModalValue}>
              <Option2AboutPage />
            </SubpageLayout>
          }
        />
        <Route
          path="/events"
          element={
            <SubpageLayout onOpenModal={setModalValue}>
              <Option2EventsPage onOpenModal={setModalValue} />
            </SubpageLayout>
          }
        />
        <Route
          path="/projects"
          element={
            <SubpageLayout onOpenModal={setModalValue}>
              <Option2ProjectsPage />
            </SubpageLayout>
          }
        />
        <Route
          path="/achievements"
          element={
            <SubpageLayout onOpenModal={setModalValue}>
              <Option2AchievementsPage onOpenModal={setModalValue} />
            </SubpageLayout>
          }
        />
        <Route
          path="/gallery"
          element={
            <SubpageLayout onOpenModal={setModalValue}>
              <Option2GalleryPage onOpenModal={setModalValue} />
            </SubpageLayout>
          }
        />
        <Route
          path="/team"
          element={
            <SubpageLayout onOpenModal={setModalValue}>
              <Option2TeamPage onOpenModal={setModalValue} />
            </SubpageLayout>
          }
        />
        <Route
          path="/contact"
          element={
            <SubpageLayout onOpenModal={setModalValue}>
              <Option2ContactPage />
            </SubpageLayout>
          }
        />

        {/* Backwards-compatible redirects from previous routes */}
        <Route path="/node/core-processor" element={<Navigate to="/about" replace />} />
        <Route path="/node/members" element={<Navigate to="/team" replace />} />
        <Route path="/node/teams" element={<Navigate to="/about" replace />} />
        <Route path="/node/events" element={<Navigate to="/events" replace />} />
        <Route path="/node/sandbox" element={<Navigate to="/projects" replace />} />
        <Route path="/node/events/hackathon/sandbox" element={<Navigate to="/projects" replace />} />
        <Route path="/node/glitchcraft" element={<Navigate to="/projects" replace />} />
        <Route path="/node/ctf/glitchcraft" element={<Navigate to="/projects" replace />} />
        <Route path="/node/ctf-challenges" element={<Navigate to="/projects" replace />} />
        <Route path="/node/achievements" element={<Navigate to="/achievements" replace />} />
        <Route path="/node/gallery" element={<Navigate to="/gallery" replace />} />
        <Route path="/node/faculty" element={<Navigate to="/team" replace />} />
        <Route path="/node/founders" element={<Navigate to="/team" replace />} />
        <Route path="/node/location" element={<Navigate to="/contact" replace />} />
        <Route path="/node/contact" element={<Navigate to="/contact" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {modalValue && (
        <Option2ModalDialog
          value={modalValue}
          onClose={() => setModalValue(null)}
          onChange={setModalValue}
        />
      )}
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
