import { motion } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  Radio,
  Search,
  ShieldCheck,
  Terminal,
  Wrench,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AEGIS_ABOUT, AEGIS_CONTACT } from '../data/aegisClubData';
import { CORE_FLIPPER_MODULE, TOOL_MODULES, type ToolModuleConfig } from '../data/toolkitConfig';
import { FlipperZeroHero } from './tools/FlipperZeroHero';
import { HardwareDeviceArtwork } from './tools/HardwareDeviceArtwork';

interface HomeWorkbenchProps {
  onOpenTerminal: () => void;
}

const GROUP_FILTERS = [
  { id: 'all', label: 'All Hardware (12)' },
  { id: 'core', label: 'Core & Roster' },
  { id: 'operations', label: 'Events, SANDBOX & CTFs' },
  { id: 'archive', label: 'Awards, Gallery & Mentors' },
  { id: 'comms', label: 'Campus HQ & Comms' },
] as const;

type GroupFilterId = (typeof GROUP_FILTERS)[number]['id'];

export function HomeWorkbench({ onOpenTerminal }: HomeWorkbenchProps) {
  const [activeGroup, setActiveGroup] = useState<GroupFilterId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleTools = useMemo(() => {
    const byGroup =
      activeGroup === 'all'
        ? TOOL_MODULES
        : TOOL_MODULES.filter((t) => t.group === activeGroup);

    const q = searchQuery.trim().toLowerCase();
    if (!q) return byGroup;
    return byGroup.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.toolName.toLowerCase().includes(q) ||
        t.protocol.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }, [activeGroup, searchQuery]);

  return (
    <main className="esd-mat-grid min-h-screen pb-16">
      {/* HERO SECTION: AEGIS Command Core + Interactive Flipper Zero */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 lg:pt-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Hero Copy & Telemetry */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-signal/45 bg-panel px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-signal uppercase">
              <Radio className="h-3.5 w-3.5 animate-pulse" />
              <span>{AEGIS_ABOUT.badge}</span>
            </div>

            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              BUILD. BREAK.
              <span className="block text-signal">DEFEND &amp; REPEAT.</span>
            </h1>

            <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-ink-muted sm:text-base">
              {AEGIS_ABOUT.lead}
            </p>

            {/* Quick Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to={CORE_FLIPPER_MODULE.destinationUrl}
                className="hw-keycap inline-flex items-center gap-2 rounded-lg border border-signal bg-signal px-4 py-2.5 font-mono text-xs font-bold tracking-[0.14em] text-chassis uppercase transition-transform hover:-translate-y-0.5"
              >
                <Cpu className="h-4 w-4" />
                <span>About AEGIS Core</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/node/events"
                className="hw-keycap inline-flex items-center gap-2 rounded-lg border border-white/20 bg-panel px-4 py-2.5 font-mono text-xs font-medium tracking-[0.14em] text-ink uppercase transition-colors hover:border-signal hover:text-signal"
              >
                <span>Events &amp; Hackathons</span>
              </Link>

              <button
                type="button"
                onClick={onOpenTerminal}
                className="hw-keycap inline-flex cursor-pointer items-center gap-2 rounded-lg border border-signal/40 bg-panel-elevated px-3.5 py-2.5 font-mono text-xs text-signal uppercase transition-colors hover:border-signal"
              >
                <Terminal className="h-4 w-4" />
                <span>Open CLI</span>
              </button>
            </div>

            {/* Live Hardware Stats Strip */}
            <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {AEGIS_ABOUT.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-white/10 bg-panel/90 p-3"
                >
                  <div className="font-mono text-[9px] tracking-[0.16em] text-ink-muted uppercase">
                    {stat.label}
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-signal sm:text-base">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Hero: Interactive Flipper Zero Multi-Tool */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <FlipperZeroHero />
          </motion.div>
        </div>
      </section>

      {/* HARDWARE TOOLKIT WORKBENCH GRID */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        {/* Workbench Header & Filter Bar */}
        <div className="rounded-xl border border-signal/30 bg-panel/90 p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-signal uppercase">
                <Wrench className="h-3.5 w-3.5" />
                <span>CYBERSECURITY HARDWARE BAY // 12 SPECIALIZED MODULES</span>
              </div>
              <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                Select a Tool Module to Inspect AEGIS Club Intel
              </h2>
            </div>

            {/* Search Input */}
            <label className="relative flex w-full items-center lg:w-72">
              <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-signal" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter tool, protocol, section..."
                className="w-full rounded-lg border border-white/15 bg-chassis py-2 pr-8 pl-9 font-mono text-xs text-ink placeholder:text-ink-muted/60 focus:border-signal focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear filter"
                  className="absolute right-2.5 cursor-pointer text-ink-muted hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </label>
          </div>

          {/* Group Filter Tabs */}
          <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-3">
            {GROUP_FILTERS.map((grp) => {
              const active = activeGroup === grp.id;
              return (
                <button
                  key={grp.id}
                  type="button"
                  onClick={() => setActiveGroup(grp.id)}
                  className={`cursor-pointer rounded-md border px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors ${
                    active
                      ? 'border-signal bg-signal text-chassis font-bold'
                      : 'border-white/15 bg-chassis/70 text-ink-muted hover:border-signal/60 hover:text-ink'
                  }`}
                >
                  {grp.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid of Hardware Tool Cards */}
        {visibleTools.length === 0 ? (
          <div className="mt-6 rounded-xl border border-white/15 bg-panel p-10 text-center font-mono text-xs text-ink-muted">
            No hardware modules match "{searchQuery}". Clear the filter to inspect all 12 tools.
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleTools.map((tool, index) => (
              <ToolModuleCard key={tool.id} tool={tool} index={index} />
            ))}
          </div>
        )}
      </section>

      {/* BOTTOM TACTICAL WORKBENCH FOOTER */}
      <footer className="mx-auto mt-14 max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-white/12 bg-panel/85 p-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-signal uppercase">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{AEGIS_ABOUT.founded}</span>
            </div>
            <p className="mt-1 font-sans text-xs text-ink-muted">
              Official Cyber Security Club · Dept. of CSE (Cyber Security) · {AEGIS_CONTACT.email}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {AEGIS_CONTACT.socials.map((soc) => (
              <a
                key={soc.label}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-white/15 bg-chassis px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase transition-colors hover:border-signal hover:text-signal"
              >
                {soc.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}

function ToolModuleCard({ tool, index }: { tool: ToolModuleConfig; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.3) }}
    >
      <Link
        to={tool.destinationUrl}
        className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-panel transition-all duration-200 hover:-translate-y-1 hover:border-signal hover:shadow-[0_14px_40px_rgba(0,0,0,0.65),0_0_24px_color-mix(in_srgb,var(--hw-signal)_20%,transparent)]"
      >
        <div>
          {/* Top Hardware Telemetry Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-panel-elevated/80 px-4 py-2.5 font-mono text-[9px] tracking-[0.16em] uppercase">
            <span className="inline-flex items-center gap-1.5 text-signal">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary shadow-[0_0_6px_var(--hw-secondary)]" />
              {tool.toolCode}
            </span>
            <span className="text-ink-muted">{tool.protocol}</span>
          </div>

          {/* Recessed ESD Hardware Schematic Bay */}
          <div className="relative flex items-center justify-center border-b border-white/10 bg-chassis/90 px-4 py-4">
            <HardwareDeviceArtwork
              type={tool.deviceType}
              className="h-24 w-full transition-transform duration-300 group-hover:scale-[1.04]"
            />
            <span className="absolute right-3 bottom-2 rounded border border-signal/35 bg-panel/90 px-1.5 py-0.5 font-mono text-[8px] tracking-wider text-signal uppercase">
              {tool.toolName}
            </span>
          </div>

          {/* Club Section Info */}
          <div className="p-4">
            <div className="flex items-center justify-between gap-2 font-mono text-[9px] tracking-[0.16em] text-ink-muted uppercase">
              <span>{tool.category}</span>
              <span className="text-signal">{tool.telemetryBadge}</span>
            </div>
            <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-ink transition-colors group-hover:text-signal">
              {tool.title}
            </h3>
            <p className="mt-1.5 font-sans text-xs leading-relaxed text-ink-muted">
              {tool.shortDescription}
            </p>
          </div>
        </div>

        {/* Bottom Spec Strip */}
        <div className="flex items-center justify-between border-t border-white/10 bg-chassis/60 px-4 py-2.5 font-mono text-[10px]">
          <span className="truncate text-ink-muted">{tool.specs.interface}</span>
          <span className="inline-flex shrink-0 items-center gap-1 font-bold tracking-[0.14em] text-signal uppercase">
            Inspect <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
