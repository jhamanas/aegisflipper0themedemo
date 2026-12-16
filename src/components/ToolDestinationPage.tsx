import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Cpu, Radio, ShieldAlert } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ALL_MODULES, getModuleBySlug } from '../data/toolkitConfig';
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
      <main className="esd-mat-grid min-h-screen px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl rounded-xl border border-signal/40 bg-panel p-8 text-center">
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

  const currentIdx = ALL_MODULES.findIndex((m) => m.slug === currentModule.slug);
  const prevModule = ALL_MODULES[(currentIdx - 1 + ALL_MODULES.length) % ALL_MODULES.length];
  const nextModule = ALL_MODULES[(currentIdx + 1) % ALL_MODULES.length];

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
                  <span className="inline-block rounded border border-signal/40 bg-chassis px-2 py-0.5 font-mono text-[9px] tracking-[0.18em] text-signal uppercase">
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
                <div className="mb-1 text-[10px] tracking-[0.18em] text-signal uppercase">
                  // SYSTEM TELEMETRY NOTES
                </div>
                {currentModule.pageContent.archiveNotes.map((note, idx) => (
                  <p key={idx}>{note}</p>
                ))}
              </div>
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
      className="esd-mat-grid min-h-screen pb-16"
    >
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        {/* Top Breadcrumb Navigation */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="hw-keycap inline-flex items-center gap-2 rounded-md border border-white/15 bg-panel px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-ink uppercase transition-colors hover:border-signal hover:text-signal"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-signal" />
            <span>Back to Workbench</span>
          </Link>

          <div className="font-mono text-[10px] tracking-[0.18em] text-ink-muted uppercase">
            {currentModule.toolCode} · {currentModule.pageContent.sector}
          </div>
        </div>

        {/* Device Inspector Header Card (skip redundant header if it's AboutClubView since About renders its own hero) */}
        {currentModule.sectionKind !== 'about' && (
          <div className="mb-8 overflow-hidden rounded-2xl border border-signal/40 bg-panel">
            <div className="grid grid-cols-1 items-center gap-6 p-5 sm:grid-cols-12 sm:p-6">
              {/* Left Device Schematic */}
              <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-chassis p-4 sm:col-span-4">
                <HardwareDeviceArtwork type={currentModule.deviceType} className="h-28 w-full" />
                <div className="mt-2 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-signal uppercase">
                  <Radio className="h-3 w-3 animate-pulse" />
                  <span>{currentModule.toolName}</span>
                </div>
              </div>

              {/* Right Module Intel */}
              <div className="sm:col-span-8">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-signal uppercase">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <Cpu className="h-3.5 w-3.5 shrink-0" />
                    <span>{currentModule.category}</span>
                  </span>
                  <span className="rounded border border-secondary/40 bg-secondary/10 px-2 py-0.5 text-[9px] whitespace-nowrap text-secondary">
                    {currentModule.specs.status}
                  </span>
                </div>

                <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  {currentModule.title}
                </h1>
                <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">
                  {currentModule.pageContent.lead}
                </p>

                {/* Mini Hardware Spec Strip */}
                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 font-mono text-[10px]">
                  <div>
                    <div className="text-ink-muted uppercase">Interface</div>
                    <div className="mt-0.5 text-ink">{currentModule.specs.interface}</div>
                  </div>
                  <div>
                    <div className="text-ink-muted uppercase">Band / Scope</div>
                    <div className="mt-0.5 text-ink">{currentModule.specs.band}</div>
                  </div>
                  <div>
                    <div className="text-ink-muted uppercase">Metric</div>
                    <div className="mt-0.5 text-signal">{currentModule.telemetryBadge}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Section Body */}
        {renderSectionContent()}

        {/* Bottom Prev / Next Hardware Module Stepper */}
        <div className="mt-12 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-2">
          <Link
            to={prevModule.destinationUrl}
            className="group flex items-center justify-between rounded-xl border border-white/12 bg-panel p-4 transition-colors hover:border-signal"
          >
            <div className="flex min-w-0 items-center gap-3">
              <ArrowLeft className="h-4 w-4 shrink-0 text-signal transition-transform group-hover:-translate-x-0.5" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-1.5 font-mono text-[9px] tracking-[0.16em] text-ink-muted uppercase">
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
            className="group flex items-center justify-between rounded-xl border border-white/12 bg-panel p-4 text-right transition-colors hover:border-signal"
          >
            <div className="ml-auto flex min-w-0 items-center gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-end gap-x-1.5 font-mono text-[9px] tracking-[0.16em] text-ink-muted uppercase">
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
      </div>
    </motion.main>
  );
}
