import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Cpu, Radio, ShieldAlert } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MAIN_MENU_MODULES, getModuleBySlug } from '../data/toolkitConfig';
import {
  AboutClubView,
  AchievementsSectionView,
  ContactSectionView,
  EventsSectionView,
  FacultySectionView,
  GallerySectionView,
  GlitchcraftSectionView,
  LocationSectionView,
  MembersSectionView,
  SandboxSectionView,
} from './ClubSectionViews';
import { HardwareDeviceArtwork } from './tools/HardwareDeviceArtwork';

export function ToolDestinationPage() {
  const { slug } = useParams<{ slug: string }>();
  const currentModule = getModuleBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!currentModule) {
    return (
      <main className="esd-mat-grid min-h-screen px-4 pt-16 pb-28 sm:px-6">
        <div className="mx-auto max-w-2xl rounded-[22px] border border-[var(--line)] bg-[var(--card)] p-8 text-center">
          <ShieldAlert className="mx-auto h-10 w-10 text-signal" />
          <h1 className="mt-4 font-display text-2xl font-bold text-ink">
            MODULE NOT MOUNTED // 404
          </h1>
          <p className="mt-2 font-sans text-sm text-ink-muted">
            No hardware device or club node matches route "{slug ?? 'unknown'}".
          </p>
          <Link
            to="/"
            className="hw-keycap mt-6 inline-flex items-center gap-2 rounded-lg border border-signal bg-signal px-4 py-2 font-mono text-xs font-bold tracking-[0.14em] text-chassis uppercase"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Workbench</span>
          </Link>
        </div>
      </main>
    );
  }

  const parentModule = currentModule.slug === 'sandbox'
    ? getModuleBySlug('events')
    : currentModule.slug === 'glitchcraft'
      ? getModuleBySlug('ctf-challenges')
      : undefined;
  const navigationModule = parentModule ?? currentModule;
  const currentIdx = MAIN_MENU_MODULES.findIndex((m) => m.slug === navigationModule.slug);
  const prevModule = MAIN_MENU_MODULES[(currentIdx - 1 + MAIN_MENU_MODULES.length) % MAIN_MENU_MODULES.length];
  const nextModule = MAIN_MENU_MODULES[(currentIdx + 1) % MAIN_MENU_MODULES.length];

  const renderSectionContent = () => {
    switch (currentModule.sectionKind) {
      case 'about':
        return <AboutClubView />;
      case 'members':
        return <MembersSectionView />;
      case 'faculty':
        return <FacultySectionView />;
      case 'events':
        return <EventsSectionView />;
      case 'sandbox':
        return <SandboxSectionView />;
      case 'glitchcraft':
        return <GlitchcraftSectionView />;
      case 'achievements':
        return <AchievementsSectionView />;
      case 'gallery':
        return <GallerySectionView />;
      case 'location':
        return <LocationSectionView />;
      case 'contact':
        return <ContactSectionView />;
      case 'standard':
      default:
        return (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {currentModule.pageContent.sections.map((sec) => (
                <div
                  key={sec.heading}
                  className="rounded-xl border border-white/12 border-l-4 border-l-signal bg-panel p-5"
                >
                  <span className="inline-block rounded border border-signal/40 bg-chassis px-2.5 py-0.5 font-mono text-[11px] tracking-[0.14em] text-signal uppercase">
                    {sec.metric}
                  </span>
                  <h2 className="mt-2.5 font-display text-lg font-bold text-ink">
                    {sec.heading}
                  </h2>
                  <p className="mt-1.5 font-sans text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>

            {currentModule.pageContent.archiveNotes.length > 0 && (
              <div className="rounded-xl border border-signal/30 bg-chassis p-4 font-mono text-xs text-ink-muted">
                <div className="mb-1 text-xs tracking-[0.14em] text-signal uppercase">
                  // SYSTEM TELEMETRY NOTES
                </div>
                {currentModule.pageContent.archiveNotes.map((note, idx) => (
                  <p key={idx}>{note}</p>
                ))}
              </div>
            )}

            {currentModule.slug === 'ctf-challenges' && (
              <Link
                to="/node/ctf/glitchcraft"
                className="group flex items-center justify-between gap-4 rounded-xl border border-signal/35 bg-panel p-4 transition-colors hover:border-signal"
              >
                <span>
                  <span className="block font-mono text-[11px] tracking-[0.14em] text-signal uppercase">CTF branch // GlitchCraft</span>
                  <span className="mt-1 block font-display text-base font-bold text-ink">Explore GlitchCraft missions</span>
                  <span className="mt-1 block font-sans text-xs text-ink-muted">Festival challenges, puzzle rounds, and event archive.</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-signal transition-transform group-hover:translate-x-1" />
              </Link>
            )}
          </div>
        );
    }
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="esd-mat-grid min-h-screen pt-[46px] pb-28"
    >
      <div className="mx-auto w-[min(92%,1320px)] pt-4">
        {/* Top Breadcrumb Navigation */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Link
            to={parentModule?.destinationUrl ?? '/'}
            className="hw-keycap inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--card)] px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] text-[var(--text)] uppercase transition-colors hover:border-[var(--primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-signal" />
            <span>{parentModule ? `Back to ${parentModule.title}` : 'Back to Workbench'}</span>
          </Link>

          <div className="font-mono text-[11px] tracking-[0.14em] opacity-75 uppercase">
            {currentModule.toolCode} · {currentModule.pageContent.sector}
          </div>
        </div>

        {/* Device Inspector Header Card */}
        {currentModule.sectionKind !== 'about' && (
          <div className="aegis-mint mb-8 overflow-hidden rounded-[24px] p-6 shadow-xl sm:p-8">
            <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
              {/* Left Device Schematic */}
              <div className="flex flex-col items-center justify-center rounded-[18px] bg-[var(--ink)] p-5 text-[var(--primary)] sm:col-span-4">
                <HardwareDeviceArtwork type={currentModule.deviceType} className="h-28 w-full" />
                <div className="mt-2.5 flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] uppercase">
                  <Radio className="h-3 w-3 animate-pulse" />
                  <span>{currentModule.toolName}</span>
                </div>
              </div>

              {/* Right Module Intel */}
              <div className="text-[var(--ink)] sm:col-span-8">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase">
                  <span className="inline-flex items-center gap-1.5 font-semibold whitespace-nowrap">
                    <Cpu className="h-3.5 w-3.5 shrink-0" />
                    <span>{currentModule.category}</span>
                  </span>
                  <span className="rounded-full bg-[var(--ink)] px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap text-[var(--primary)]">
                    {currentModule.specs.status}
                  </span>
                </div>

                <h1 className="aegis-heading mt-2.5 text-3xl font-bold tracking-tight sm:text-5xl">
                  {currentModule.title}
                </h1>
                <p className="mt-2.5 text-sm leading-relaxed opacity-85 sm:text-base">
                  {currentModule.pageContent.lead}
                </p>

                {/* Mini Hardware Spec Strip */}
                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[var(--line)] pt-3.5 font-mono text-[11px]">
                  <div>
                    <div className="opacity-65 uppercase">Interface</div>
                    <div className="mt-0.5 font-semibold">{currentModule.specs.interface}</div>
                  </div>
                  <div>
                    <div className="opacity-65 uppercase">Band / Scope</div>
                    <div className="mt-0.5 font-semibold">{currentModule.specs.band}</div>
                  </div>
                  <div>
                    <div className="opacity-65 uppercase">Metric</div>
                    <div className="mt-0.5 font-bold">{currentModule.telemetryBadge}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Section Body */}
        {renderSectionContent()}

        {/* Bottom Prev / Next Hardware Module Stepper */}
        {!parentModule && (
        <div className="mt-12 grid grid-cols-1 gap-3 border-t border-[var(--line)] pt-6 sm:grid-cols-2">
          <Link
            to={prevModule.destinationUrl}
            className="group flex items-center justify-between rounded-[18px] border border-[var(--line)] bg-[var(--card)] p-4 transition-colors hover:border-[var(--primary)]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <ArrowLeft className="h-4 w-4 shrink-0 text-signal transition-transform group-hover:-translate-x-0.5" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-1.5 font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                  <span className="whitespace-nowrap">Previous</span>
                  <span className="text-signal whitespace-nowrap">{prevModule.toolName}</span>
                </div>
                <div className="truncate font-display text-sm font-bold text-ink group-hover:text-signal">
                  {prevModule.title}
                </div>
              </div>
            </div>
          </Link>

          <Link
            to={nextModule.destinationUrl}
            className="group flex items-center justify-between rounded-[18px] border border-[var(--line)] bg-[var(--card)] p-4 text-right transition-colors hover:border-[var(--primary)]"
          >
            <div className="ml-auto flex min-w-0 items-center gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-end gap-x-1.5 font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                  <span className="whitespace-nowrap">Next</span>
                  <span className="text-signal whitespace-nowrap">{nextModule.toolName}</span>
                </div>
                <div className="truncate font-display text-sm font-bold text-ink group-hover:text-signal">
                  {nextModule.title}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-signal transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        </div>
        )}
      </div>
    </motion.main>
  );
}
