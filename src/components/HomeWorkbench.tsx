import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Cpu,
  Instagram,
  Linkedin,
  MapPin,
  Plus,
  Search,
  Terminal,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AEGIS_ABOUT,
  AEGIS_ACHIEVEMENTS,
  AEGIS_CONTACT,
  AEGIS_LOCATION,
} from '../data/aegisClubData';
import {
  ALL_MODULES,
  CORE_FLIPPER_MODULE,
  TOOL_MODULES,
  type ToolModuleConfig,
} from '../data/toolkitConfig';
import { FlipperZeroHero } from './tools/FlipperZeroHero';
import { HardwareDeviceArtwork } from './tools/HardwareDeviceArtwork';

interface HomeWorkbenchProps {
  onOpenTerminal: () => void;
}

type ToolGroupFilter = 'all' | ToolModuleConfig['group'];

const COPYRIGHT_YEAR = 2026;

const FILTER_TABS: Array<{ id: ToolGroupFilter; label: string }> = [
  { id: 'all', label: 'All Tools' },
  { id: 'core', label: 'Core Roster' },
  { id: 'operations', label: 'Events & Ops' },
  { id: 'archive', label: 'Archives' },
  { id: 'comms', label: 'Campus & Comms' },
];

const SQUAD_PREVIEWS = [
  {
    code: '.01',
    name: 'Tech Squad',
    summary:
      'Develop CTF challenges, build defensive/offensive security tools, and lead peer technical workshops.',
    hardware: 'Bus Pirate v5 + HackRF One',
    deviceType: 'bus-pirate' as const,
  },
  {
    code: '.02',
    name: 'Operations Squad',
    summary:
      'Plan auditoriums, coordinate 24-hour hackathon schedules, and keep campus missions running overnight.',
    hardware: 'Ubertooth Vault + Command Node',
    deviceType: 'ubertooth-vault' as const,
  },
  {
    code: '.03',
    name: 'Media Squad',
    summary:
      'Photograph flagship builds, produce visual stories, and document every lab & competition moment.',
    hardware: 'ESP32-CAM Recon Rig',
    deviceType: 'esp32-cam' as const,
  },
  {
    code: '.04',
    name: 'Cultural Squad',
    summary:
      'Host interactive campus games and GlitchCraft quests that welcome new students into cyber security.',
    hardware: 'Meshtastic T-Beam LoRa',
    deviceType: 'meshtastic-lora' as const,
  },
];

function OrbitVisual({ variant = 0 }: { variant?: 0 | 1 }) {
  return (
    <svg viewBox="0 0 400 230" fill="none" aria-hidden="true" className="aegis-orbit">
      {Array.from({ length: 16 }, (_, idx) => (
        <g key={idx} style={{ ['--n' as string]: idx }}>
          <ellipse
            cx="200"
            cy="115"
            rx={variant === 0 ? 12 + idx * 11 : 164}
            ry={variant === 0 ? 94 : 40}
            transform={variant === 0 ? undefined : `rotate(${idx * 10} 200 115)`}
            stroke="currentColor"
            strokeOpacity="0.28"
          />
          <circle
            cx={variant === 0 ? 26 + idx * 22 : 200 + 164 * Math.cos(idx * 0.39)}
            cy={variant === 0 ? 115 : 115 + 86 * Math.sin(idx * 0.39)}
            r="3.2"
            fill="var(--accent)"
          />
        </g>
      ))}
    </svg>
  );
}

export function HomeWorkbench({ onOpenTerminal }: HomeWorkbenchProps) {
  const navigate = useNavigate();
  const [activeGroup, setActiveGroup] = useState<ToolGroupFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSquadIdx, setActiveSquadIdx] = useState(0);

  const groupCounts = useMemo(() => {
    const counts: Record<string, number> = { all: TOOL_MODULES.length };
    for (const mod of TOOL_MODULES) {
      counts[mod.group] = (counts[mod.group] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TOOL_MODULES.filter((mod) => {
      const catMatch = activeGroup === 'all' || mod.group === activeGroup;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        mod.title.toLowerCase().includes(q) ||
        mod.toolName.toLowerCase().includes(q) ||
        mod.protocol.toLowerCase().includes(q) ||
        mod.shortDescription.toLowerCase().includes(q)
      );
    });
  }, [activeGroup, searchQuery]);

  const handleSelectModule = (mod: ToolModuleConfig) => {
    navigate(mod.destinationUrl);
  };

  return (
    <main>
      {/* 1. 5x5 Bento Tile Hero with Interactive Flipper Zero Centerpiece */}
      <section className="aegis-hero" aria-label="AEGIS Hero Showcase">
        <div className="aegis-tiles" aria-hidden="true">
          {Array.from({ length: 25 }, (_, i) => (
            <div className="aegis-tile" key={i} />
          ))}
        </div>
        <div className="aegis-hero-glow" aria-hidden="true" />

        {/* Giant Pixel Display Wordmark behind Flipper Zero */}
        <h1 className="aegis-hero-wordmark" aria-label="AEGIS">
          {['A', 'E', 'G', 'I', 'S'].map((letter, idx) => (
            <span className="aegis-hero-letter" aria-hidden="true" key={idx}>
              {letter}
            </span>
          ))}
        </h1>

        {/* Corner 1: Greeting + Campus */}
        <div className="aegis-hero-corner aegis-hero-hello">
          <div>
            HELLO,
            <br />
            WE ARE
            <br />
            AEGIS.
          </div>
          <span className="mt-2 block text-[10px] opacity-80 sm:text-[11px]">
            DSCE · Bengaluru
          </span>
        </div>

        {/* Corner 2: Hardware Icon */}
        <div className="aegis-hero-corner aegis-hero-planet" aria-hidden="true">
          <Compass className="h-9 w-9 sm:h-14 sm:w-14" strokeWidth={1.15} />
        </div>

        {/* Corner 3: Identity Label */}
        <div className="aegis-hero-corner aegis-hero-identity">
          Cyber
          <br />
          Security
          <br />
          Toolkit.
        </div>

        {/* Centerpiece: Original Flipper Zero AEGIS-ZERO with Solid Black-Shield LCD Emblem */}
        <div className="aegis-hero-centerpiece">
          <div className="w-full max-w-[490px]">
            <FlipperZeroHero onSelectModule={handleSelectModule} />
          </div>
        </div>

        {/* Corner 4: Direct Multipage CTA */}
        <Link to="/node/events" className="aegis-hero-corner aegis-hero-explore">
          <ArrowRight className="h-5 w-5" />
          <span>Explore events</span>
        </Link>

        {/* Corner 5: Barcode Telemetry */}
        <div className="aegis-hero-corner aegis-hero-barcode" aria-hidden="true">
          <i className="aegis-barcode-bars" />
          <span>AEGIS_CSCY</span>
        </div>
      </section>

      {/* 2. Mint Gradient About + Story + Bento Metrics */}
      <div className="aegis-mint">
        <section className="aegis-wrap pb-10">
          <div className="aegis-center">
            <span className="aegis-eyebrow">{AEGIS_ABOUT.badge}</span>
            <h2 className="aegis-heading-xl">Where Curiosity Meets Action</h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed opacity-85 sm:text-lg">
              {AEGIS_ABOUT.lead}
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left: Interactive Hardware Bench Card */}
            <div className="rounded-[22px] bg-[var(--ink)] p-6 text-[var(--primary)] shadow-2xl sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
                <div className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase">
                  <Cpu className="h-4 w-4" />
                  <span>AEGIS-ZERO // CORE BENCH</span>
                </div>
                <span className="rounded-full bg-[var(--primary)] px-3 py-0.5 font-mono text-[10px] font-bold text-[var(--ink)] uppercase">
                  {ALL_MODULES.length} Mounted Pages
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <div className="mx-auto flex h-44 w-full max-w-[220px] items-center justify-center rounded-2xl border border-white/15 bg-black/30 p-4">
                    <HardwareDeviceArtwork
                      type={CORE_FLIPPER_MODULE.deviceType}
                      className="h-full w-full"
                    />
                  </div>
                </div>
                <div className="space-y-3 sm:col-span-7">
                  <div className="font-mono text-xs tracking-[0.14em] text-white/70 uppercase">
                    {CORE_FLIPPER_MODULE.toolCode}
                  </div>
                  <h3 className="aegis-heading text-2xl font-semibold text-white sm:text-3xl">
                    {CORE_FLIPPER_MODULE.toolName}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/80">
                    {CORE_FLIPPER_MODULE.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <Link
                      to={CORE_FLIPPER_MODULE.destinationUrl}
                      className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 font-mono text-xs font-bold tracking-[0.12em] text-[var(--ink)] uppercase transition-transform hover:-translate-y-0.5"
                    >
                      <span>Open About Page</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={onOpenTerminal}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/25 px-4 py-2.5 font-mono text-xs tracking-[0.12em] text-white uppercase transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                    >
                      <Terminal className="h-3.5 w-3.5" />
                      <span>CLI Shell</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Club Mission & Culture */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <h3 className="aegis-heading text-2xl font-semibold sm:text-3xl">
                  Execution First
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed opacity-85 sm:text-base">
                  {AEGIS_ABOUT.missionParagraphs[1]}
                </p>
              </div>
              <div className="border-t border-[var(--line)] pt-5">
                <h3 className="aegis-heading text-2xl font-semibold sm:text-3xl">
                  Curiosity Into Results
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed opacity-85 sm:text-base">
                  {AEGIS_ABOUT.missionParagraphs[2]}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Metrics Bento Grid (Each Card Links to a Dedicated Subpage) */}
        <section className="aegis-wrap pt-4" id="journey">
          <div className="aegis-center">
            <span className="aegis-eyebrow">Our journey</span>
            <h2 className="aegis-heading-xl">The club in numbers</h2>
          </div>

          <div className="aegis-metrics">
            <Link to="/node/members" className="aegis-metric m-dark m0">
              <span className="font-mono text-xs tracking-[0.12em] uppercase">Active members</span>
              <b>50+</b>
              <div className="aegis-bars" aria-hidden="true">
                {Array.from({ length: 24 }, (_, idx) => (
                  <i
                    key={idx}
                    style={{
                      ['--n' as string]: idx,
                      height: `${24 + 62 * Math.abs(Math.sin(idx * 0.31))}%`,
                    }}
                  />
                ))}
              </div>
            </Link>

            <Link to="/node/events" className="aegis-metric m1">
              <span className="font-mono text-xs tracking-[0.12em] uppercase">Major events</span>
              <b>6+</b>
              <OrbitVisual variant={1} />
            </Link>

            <Link to="/node/sandbox" className="aegis-metric m-dark m2">
              <span className="font-mono text-xs tracking-[0.12em] uppercase">Sandbox hackers</span>
              <b>240+</b>
              <div className="aegis-bars" aria-hidden="true">
                {Array.from({ length: 24 }, (_, idx) => (
                  <i
                    key={idx}
                    style={{
                      ['--n' as string]: idx,
                      height: `${24 + 62 * Math.abs(Math.sin(idx * 0.27 + 2))}%`,
                    }}
                  />
                ))}
              </div>
            </Link>

            <Link to="/node/achievements" className="aegis-metric m3">
              <span className="font-mono text-xs tracking-[0.12em] uppercase">National honors</span>
              <b>7+</b>
              <OrbitVisual variant={0} />
            </Link>

            <Link to="/node/glitchcraft" className="aegis-metric m-dark m4">
              <span className="font-mono text-xs tracking-[0.12em] uppercase">Tool pages</span>
              <b>{ALL_MODULES.length}</b>
              <div className="aegis-bars" aria-hidden="true">
                {Array.from({ length: 24 }, (_, idx) => (
                  <i
                    key={idx}
                    style={{
                      ['--n' as string]: idx,
                      height: `${22 + 64 * Math.abs(Math.sin(idx * 0.34 + 4))}%`,
                    }}
                  />
                ))}
              </div>
            </Link>
          </div>
        </section>
      </div>

      {/* 3. Marquee Ticker Strip */}
      <div className="aegis-marquee" aria-hidden="true">
        <div className="aegis-marquee-track">
          {[0, 1, 2, 3].map((idx) => (
            <span key={idx} className="px-4">
              WHERE CURIOSITY MEETS ACTION ✳ AEGIS DSCE ✳ BUILD · BREAK · DEFEND ✳
            </span>
          ))}
        </div>
      </div>

      {/* 4. Original Hardware & Circuit Tool Bay (.aegis-projects Grid) */}
      <section className="aegis-wrap" id="hardware-bay">
        <div className="aegis-center">
          <span className="aegis-eyebrow">Hardware &amp; Circuit Bay // 12 Dedicated Pages</span>
          <h2 className="aegis-heading-xl">Cybersecurity Tool Objects</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm opacity-80 sm:text-base">
            Every circuit and cybersecurity device below opens its own dedicated page with authentic
            AEGIS club rosters, CTF missions, SANDBOX winners, photos, and live tools.
          </p>
        </div>

        {/* Filters + Search Bar */}
        <div className="mb-8 flex flex-col items-center gap-4">
          <div className="flex flex-wrap justify-center gap-2">
            {FILTER_TABS.map((tab) => {
              const count = groupCounts[tab.id] ?? 0;
              const isPressed = activeGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isPressed}
                  onClick={() => setActiveGroup(tab.id)}
                  className="aegis-filter-btn"
                >
                  {tab.label} [{count}]
                </button>
              );
            })}
          </div>

          <label className="flex w-full max-w-xs items-center gap-2.5 border-b border-[var(--line)] px-2 py-2">
            <Search className="h-4 w-4 opacity-70" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tool or page..."
              aria-label="Search cybersecurity hardware tools"
              className="w-full bg-transparent font-mono text-xs text-[var(--text)] placeholder:opacity-50 focus:outline-none"
            />
          </label>
        </div>

        {/* Tool Cards Grid (.aegis-projects) */}
        <div className="aegis-projects">
          {filteredModules.map((mod) => (
            <Link key={mod.id} to={mod.destinationUrl} className="aegis-project group">
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--primary)] uppercase">
                <span className="truncate aegis-theme-text-adjust">{mod.toolCode}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>

              <div className="my-5 flex h-44 items-center justify-center rounded-2xl border border-[var(--line)] bg-black/15 p-4 transition-colors group-hover:border-[var(--primary)]">
                <HardwareDeviceArtwork
                  type={mod.deviceType}
                  className="h-full w-full max-w-[200px]"
                />
              </div>

              <h3 className="aegis-heading text-2xl font-semibold">{mod.title}</h3>
              <p className="mt-2 mb-5 text-sm leading-relaxed opacity-80">
                {mod.shortDescription}
              </p>

              <div className="aegis-project-chips">
                <span className="aegis-project-chip">{mod.toolName}</span>
                <span className="aegis-project-chip">{mod.specs.band}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Mint Club Departments Accordion + Honors Rows */}
      <section className="aegis-mint">
        <div className="aegis-wrap">
          <div className="aegis-center">
            <span className="aegis-eyebrow">Club Departments // Squad Architecture</span>
            <h2 className="aegis-heading-xl">Four teams. One club.</h2>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Active Squad Hardware Visual */}
            <div className="rounded-[22px] bg-[var(--ink)] p-6 text-[var(--primary)] lg:col-span-5">
              <div className="font-mono text-xs tracking-[0.14em] text-white/70 uppercase">
                Active Squad Node {SQUAD_PREVIEWS[activeSquadIdx].code}
              </div>
              <h3 className="aegis-heading mt-2 text-2xl font-semibold text-white">
                {SQUAD_PREVIEWS[activeSquadIdx].name}
              </h3>
              <div className="my-5 flex h-48 items-center justify-center rounded-xl border border-white/15 bg-black/30 p-4">
                <HardwareDeviceArtwork
                  type={SQUAD_PREVIEWS[activeSquadIdx].deviceType}
                  className="h-full w-full max-w-[200px]"
                />
              </div>
              <div className="flex items-center justify-between gap-2 font-mono text-xs">
                <span>{SQUAD_PREVIEWS[activeSquadIdx].hardware}</span>
                <Link
                  to="/node/teams"
                  className="inline-flex items-center gap-1 underline underline-offset-4"
                >
                  Open Teams Page <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Expandable Squad Rows */}
            <div className="lg:col-span-7">
              {SQUAD_PREVIEWS.map((sq, idx) => {
                const isOpen = idx === activeSquadIdx;
                return (
                  <button
                    key={sq.code}
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveSquadIdx(idx)}
                    className="grid w-full cursor-pointer grid-cols-[64px_1fr_auto] items-center gap-3 border-t border-[var(--line)] py-5 text-left"
                  >
                    <span className="font-[Silkscreen] text-xl">{sq.code}</span>
                    <div>
                      <strong className="aegis-heading block text-2xl sm:text-4xl">{sq.name}</strong>
                      {isOpen && (
                        <p className="mt-2 max-w-xl text-sm leading-relaxed opacity-85">
                          {sq.summary}
                        </p>
                      )}
                    </div>
                    <Plus
                      className={`h-5 w-5 transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    />
                  </button>
                );
              })}
              <div className="border-t border-[var(--line)] pt-5">
                <Link
                  to="/node/teams"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-3 font-mono text-xs font-bold tracking-[0.12em] text-[var(--primary)] uppercase transition-transform hover:-translate-y-0.5"
                >
                  <span>Inspect All 4 Squads</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Hall of Fame Preview Rows */}
          <div className="mt-20">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="aegis-eyebrow">Our results // National &amp; Campus</span>
                <h2 className="aegis-heading text-4xl font-semibold sm:text-5xl">Achievements</h2>
              </div>
              <Link
                to="/node/achievements"
                className="font-mono text-xs font-bold tracking-[0.12em] uppercase underline underline-offset-4"
              >
                Full Hall of Fame ({AEGIS_ACHIEVEMENTS.length})
              </Link>
            </div>

            <div>
              {AEGIS_ACHIEVEMENTS.slice(0, 4).map((award, idx) => (
                <Link key={award.id} to="/node/achievements" className="aegis-award group">
                  <span className="aegis-award-hide-mobile font-[Silkscreen] text-2xl opacity-75">
                    .0{idx + 1}
                  </span>
                  <div>
                    <h3 className="aegis-heading text-xl font-semibold sm:text-2xl">
                      {award.title}
                    </h3>
                    <p className="mt-1 text-sm opacity-80">
                      {award.rank} · {award.date} · {award.members.join(', ')}
                    </p>
                  </div>
                  <span className="aegis-award-hide-mobile font-mono text-xs uppercase opacity-70">
                    {award.subtitle}
                  </span>
                  <ArrowUpRight className="h-5 w-5 justify-self-end transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Closing Gradient + Join CTA + Giant Footer */}
      <div className="aegis-closing">
        <section className="aegis-join" id="join">
          <span className="aegis-eyebrow">Membership // DSCE Bengaluru</span>
          <h2>Join AEGIS</h2>
          <p className="mx-auto max-w-xl text-base leading-relaxed opacity-85 sm:text-lg">
            Curious about ethical hacking, hardware tooling, CTFs, or defense? Pick a squad or
            transmit an inquiry directly to our operations desk.
          </p>
          <Link
            to="/node/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] px-6 py-3.5 font-mono text-xs font-bold tracking-[0.14em] text-[var(--primary)] uppercase transition-transform hover:-translate-y-1"
          >
            <span>Open Recruitment Channel</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </section>

        <footer className="mx-auto w-[86%] max-w-[1380px] pt-16 pb-28 text-sm">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            <div className="space-y-3">
              <h3 className="aegis-heading text-xl font-semibold text-[var(--primary)] aegis-theme-text-adjust">
                Contact
              </h3>
              <a
                href={`mailto:${AEGIS_CONTACT.email}`}
                className="block underline-offset-4 hover:underline"
              >
                {AEGIS_CONTACT.email}
              </a>
              <Link
                to="/node/location"
                className="flex items-start gap-2 underline-offset-4 hover:underline"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {AEGIS_LOCATION.department}
                  <br />
                  {AEGIS_LOCATION.address}
                </span>
              </Link>
              <div className="flex flex-wrap gap-4 pt-1">
                {AEGIS_CONTACT.socials.map((soc) => (
                  <a
                    key={soc.url}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
                  >
                    {soc.label.toLowerCase().includes('insta') ? (
                      <Instagram className="h-4 w-4" />
                    ) : (
                      <Linkedin className="h-4 w-4" />
                    )}
                    <span>{soc.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="aegis-heading text-xl font-semibold text-[var(--primary)] aegis-theme-text-adjust">
                Coordinators &amp; Repo
              </h3>
              <p className="opacity-80">{AEGIS_CONTACT.facultyCoordinator}</p>
              <p className="opacity-80">{AEGIS_CONTACT.studentCoordinators.join(', ')}</p>
              <div className="flex flex-wrap gap-3 pt-1 font-mono text-xs">
                <a
                  href="https://github.com/jhamanas/aegisflipper0themedemo"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  GitHub Repo
                </a>
                <a
                  href="https://github.com/jhamanas/aegisclubsite-circuittheme"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  Circuit Reference
                </a>
              </div>
            </div>

            <div>
              <h3 className="aegis-heading mb-3 text-xl font-semibold text-[var(--primary)] aegis-theme-text-adjust">
                Pages ({ALL_MODULES.length})
              </h3>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                {ALL_MODULES.map((mod) => (
                  <Link
                    key={mod.id}
                    to={mod.destinationUrl}
                    className="truncate text-xs opacity-85 underline-offset-4 hover:opacity-100 hover:underline"
                  >
                    {mod.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="aegis-footer-logo" aria-hidden="true">
            AEGIS
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5 font-mono text-xs opacity-75">
            <span>© {COPYRIGHT_YEAR} AEGIS · Department of CSE (Cyber Security), DSCE</span>
            <Link to="/node/core-processor" className="underline underline-offset-4">
              Core Processor Node -&gt;
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
