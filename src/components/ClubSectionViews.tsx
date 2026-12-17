import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Cpu,
  Gift,
  Globe,
  ImageOff,
  Mail,
  MapPin,
  Phone,
  Search,
  Send,
  Share2,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AEGIS_ABOUT,
  AEGIS_ACHIEVEMENTS,
  AEGIS_CONTACT,
  AEGIS_EVENTS,
  AEGIS_GALLERY_ALBUMS,
  AEGIS_GLITCHCRAFT_MISSIONS,
  AEGIS_LOCATION,
  AEGIS_MEMBERS,
  AEGIS_SANDBOX_WINNERS,
  type AegisMember,
} from '../data/aegisClubData';
import { TOOL_MODULES } from '../data/toolkitConfig';
import { AegisBrandBadge } from './AegisBrandBadge';

/**
 * Shared Club Photo Frame with fallback asset + styled placeholder card if offline/blocked.
 */
function SafeClubImage({
  src,
  fallbackSrc,
  fallbackLightBg = false,
  alt,
  className = '',
}: {
  src: string;
  fallbackSrc?: string;
  fallbackLightBg?: boolean;
  alt: string;
  className?: string;
}) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'empty'>('primary');
  const activeSrc =
    stage === 'primary' ? src : stage === 'fallback' && fallbackSrc ? fallbackSrc : null;
  const useLightBg = stage === 'fallback' && fallbackLightBg;

  if (!activeSrc || stage === 'empty') {
    return (
      <div className="flex h-full min-h-[160px] w-full flex-col items-center justify-center gap-2 rounded-lg border border-[var(--line)] bg-chassis px-4 py-6 text-center">
        <ImageOff className="h-6 w-6 text-signal opacity-80" />
        <span className="font-mono text-xs font-medium text-ink">{alt}</span>
      </div>
    );
  }

  return (
    <div
      className={`flex h-full w-full items-center justify-center rounded-lg ${
        useLightBg ? 'bg-[#FFFDF7] p-4' : ''
      }`}
    >
      <img
        src={activeSrc}
        alt={alt}
        loading="lazy"
        draggable={false}
        onError={() => {
          if (stage === 'primary' && fallbackSrc) {
            setStage('fallback');
          } else {
            setStage('empty');
          }
        }}
        className={className}
      />
    </div>
  );
}

/**
 * Shared Member Portrait Frame with large uncropped view and initials fallback.
 */
function MemberPortrait({ member }: { member: AegisMember }) {
  const [imgFailed, setImgFailed] = useState(false);
  const initials = member.name
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  if (!member.imageUrl || imgFailed) {
    return (
      <div className="flex h-52 w-full items-center justify-center border-b border-signal/25 bg-chassis font-display text-2xl font-bold tracking-widest text-signal">
        {initials}
      </div>
    );
  }

  return (
    <div className="flex h-52 w-full items-center justify-center overflow-hidden border-b border-signal/25 bg-chassis p-1.5">
      <img
        src={member.imageUrl}
        alt={member.name}
        loading="lazy"
        draggable={false}
        onError={() => setImgFailed(true)}
        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
}

/**
 * Core Module Destination (/node/core-processor): AEGIS About Us
 */
export function AboutClubView() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <AegisBrandBadge />
        <span className="inline-flex items-center gap-2 rounded-full border border-signal/40 bg-chassis px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-signal uppercase">
          <Cpu className="h-3.5 w-3.5" />
          <span>{AEGIS_ABOUT.badge}</span>
        </span>
      </div>

      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {AEGIS_ABOUT.title}
        </h1>
        <p className="mt-3 max-w-3xl font-sans text-sm leading-relaxed text-ink-muted sm:text-base">
          {AEGIS_ABOUT.lead}
        </p>
      </div>

      {/* Mission Terminal Block */}
      <div className="rounded-xl border border-signal/35 bg-chassis p-4 sm:p-5">
        <div className="font-mono text-xs tracking-[0.16em] text-signal uppercase">
          $ cat mission.md // OUR MISSION
        </div>
        <div className="mt-3 space-y-2.5 font-sans text-xs leading-relaxed text-ink/90 sm:text-sm">
          {AEGIS_ABOUT.missionParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>

      {/* Key Club Stats */}
      <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-signal/35 bg-panel sm:grid-cols-4">
        {AEGIS_ABOUT.stats.map((stat, idx) => (
          <div
            key={stat.label}
            className={`p-4 ${
              idx < AEGIS_ABOUT.stats.length - 1
                ? 'border-b border-white/10 sm:border-r sm:border-b-0'
                : ''
            }`}
          >
            <div className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
              {stat.label}
            </div>
            <div className="mt-1 font-display text-base font-bold text-signal sm:text-lg">
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Pillars */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {AEGIS_ABOUT.pillars.map((pillar) => (
          <div
            key={pillar.heading}
            className="rounded-xl border border-white/12 border-l-4 border-l-signal bg-panel p-4"
          >
            <span className="inline-block rounded border border-signal/40 bg-chassis px-2 py-0.5 font-mono text-[11px] tracking-[0.14em] text-signal">
              {pillar.metric}
            </span>
            <h2 className="mt-2.5 font-display text-base font-bold text-ink">
              {pillar.heading}
            </h2>
            <p className="mt-1.5 font-sans text-xs leading-relaxed text-ink-muted">
              {pillar.body}
            </p>
          </div>
        ))}
      </div>

      {/* Connected Hardware Modules Directory */}
      <div className="pt-2">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs tracking-[0.14em] text-signal uppercase">
          <span>Connected Toolkit Modules</span>
          <span className="text-ink-muted">{AEGIS_ABOUT.founded}</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TOOL_MODULES.map((m) => (
            <Link
              key={m.id}
              to={m.destinationUrl}
              className="group rounded-lg border border-white/12 bg-panel p-4 transition-colors hover:border-signal"
            >
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.12em] text-signal">
                <span>{m.toolCode.split(' // ')[0]}</span>
                <span className="text-ink-muted">{m.toolName}</span>
              </div>
              <div className="mt-1.5 font-display text-sm font-bold text-ink group-hover:text-signal">
                {m.title}
              </div>
              <div className="mt-1 font-sans text-xs text-ink-muted">{m.shortDescription}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Members Section (/node/members)
 */
export function MembersSectionView() {
  const filters = ['All', 'Faculty', 'Founder Leads', 'Tech', 'Operations', 'Media', 'Cultural'] as const;
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filterCounts = useMemo(() => {
    const counts: Record<(typeof filters)[number], number> = {
      All: AEGIS_MEMBERS.length,
      Faculty: AEGIS_MEMBERS.filter((m) => m.role === 'Faculty').length,
      'Founder Leads': AEGIS_MEMBERS.filter((m) => m.role === 'Founder Leads').length,
      Tech: AEGIS_MEMBERS.filter((m) => m.team === 'Tech').length,
      Operations: AEGIS_MEMBERS.filter((m) => m.team === 'Operations').length,
      Media: AEGIS_MEMBERS.filter((m) => m.team === 'Media').length,
      Cultural: AEGIS_MEMBERS.filter((m) => m.team === 'Cultural').length,
    };
    return counts;
  }, []);

  const visibleMembers = useMemo(() => {
    const base =
      activeFilter === 'All'
        ? AEGIS_MEMBERS
        : activeFilter === 'Faculty' || activeFilter === 'Founder Leads'
          ? AEGIS_MEMBERS.filter((m) => m.role === activeFilter)
          : AEGIS_MEMBERS.filter((m) => m.team === activeFilter);

    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.position.toLowerCase().includes(q) ||
        (m.team && m.team.toLowerCase().includes(q)) ||
        (m.year && m.year.toLowerCase().includes(q)) ||
        (m.bio && m.bio.toLowerCase().includes(q))
    );
  }, [activeFilter, searchQuery]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`cursor-pointer rounded-md border px-3 py-1.5 font-mono text-[11px] tracking-[0.1em] uppercase transition-colors ${
                activeFilter === filter
                  ? 'border-signal bg-signal font-bold text-chassis'
                  : 'border-white/15 bg-chassis text-ink-muted hover:border-signal/60 hover:text-ink'
              }`}
            >
              {filter} ({filterCounts[filter]})
            </button>
          ))}
        </div>

        <label className="relative flex w-full items-center sm:w-72">
          <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-signal" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, role, squad"
            className="w-full rounded-md border border-white/15 bg-chassis py-1.5 pr-7 pl-8 font-mono text-xs text-ink placeholder:text-ink-muted/50 focus:border-signal focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear member search"
              className="absolute right-2 cursor-pointer text-ink-muted hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </label>
      </div>

      <div className="font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
        RFID Credential Scan: Showing {visibleMembers.length} of {AEGIS_MEMBERS.length} AEGIS Profiles
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleMembers.map((member) => (
          <div
            key={`${member.id}-${member.name}`}
            className="group flex flex-col justify-between overflow-hidden rounded-xl border border-white/12 bg-panel transition-colors hover:border-signal/80"
          >
            <div>
              <MemberPortrait member={member} />
              <div className="p-4">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-[0.12em] text-signal uppercase">
                  <span className="inline-flex items-center gap-1 truncate">
                    <Users className="h-3 w-3 shrink-0" />
                    {member.team ?? member.role}
                  </span>
                  {member.year && (
                    <span className="shrink-0 text-ink-muted">{member.year}</span>
                  )}
                </div>
                <div className="mt-1 font-display text-base font-bold text-ink">
                  {member.name}
                </div>
                <div className="font-mono text-xs leading-snug text-signal/90">
                  {member.position}
                </div>
                {member.bio && (
                  <p className="mt-2.5 font-sans text-xs leading-relaxed text-ink-muted">
                    {member.bio}
                  </p>
                )}
              </div>
            </div>

            {member.socialLinks && (
              <div className="mx-4 mb-4 flex flex-wrap items-center gap-3 border-t border-white/10 pt-2.5 font-mono text-[11px] text-ink-muted">
                {member.socialLinks.linkedin && (
                  <a
                    href={
                      member.socialLinks.linkedin.startsWith('http')
                        ? member.socialLinks.linkedin
                        : `https://${member.socialLinks.linkedin}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-signal"
                  >
                    <Globe className="h-3 w-3" /> LinkedIn
                  </a>
                )}
                {member.socialLinks.github && (
                  <a
                    href={
                      member.socialLinks.github.startsWith('http')
                        ? member.socialLinks.github
                        : `https://${member.socialLinks.github}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-signal"
                  >
                    <Code2 className="h-3 w-3" /> GitHub
                  </a>
                )}
                {member.socialLinks.email && (
                  <a
                    href={`mailto:${member.socialLinks.email}`}
                    className="inline-flex items-center gap-1 hover:text-signal"
                  >
                    <Mail className="h-3 w-3" /> Email
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Faculty Section (/node/faculty)
 */
export function FacultySectionView() {
  const faculty = AEGIS_MEMBERS.filter((m) => m.role === 'Faculty');

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {faculty.map((member) => (
        <div
          key={member.id}
          className="group overflow-hidden rounded-xl border border-white/12 bg-panel transition-colors hover:border-signal/80"
        >
          <MemberPortrait member={member} />
          <div className="p-4">
            <div className="font-mono text-[11px] tracking-[0.14em] text-signal uppercase">
              Dept. of CSE (Cyber Security)
            </div>
            <div className="mt-1 font-display text-base font-bold text-ink">
              {member.name}
            </div>
            <div className="mt-0.5 font-sans text-xs text-ink-muted">{member.position}</div>
            {member.socialLinks?.linkedin && (
              <a
                href={member.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1 font-mono text-[11px] text-signal hover:underline"
              >
                <Globe className="h-3 w-3" /> LinkedIn Profile
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Events Section (/node/events)
 */
export function EventsSectionView() {
  return (
    <div className="space-y-5">
      {AEGIS_EVENTS.filter((evt) => !evt.title.toLowerCase().includes('glitchcraft')).map((evt) => {
        const isUpcoming = evt.status === 'upcoming';

        return (
          <div
            key={evt.id}
            className="overflow-hidden rounded-xl border border-signal/30 bg-panel"
          >
            <div className="grid grid-cols-1 items-stretch sm:grid-cols-12">
              <div className="flex h-56 items-center justify-center overflow-hidden bg-chassis p-3 sm:col-span-5 sm:h-auto sm:min-h-[220px]">
                <SafeClubImage
                  src={evt.thumbnail}
                  fallbackSrc={evt.fallbackThumbnail}
                  fallbackLightBg={evt.fallbackLightBg}
                  alt={evt.title}
                  className="max-h-full max-w-full rounded object-contain"
                />
              </div>
              <div className="p-5 sm:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.12em] uppercase">
                  <span className="inline-flex items-center gap-1.5 text-signal">
                    <Calendar className="h-3.5 w-3.5" />
                    {evt.date} · {evt.duration}
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded border border-white/20 bg-chassis px-2 py-0.5 text-ink">
                      {evt.type}
                    </span>
                    <span
                      className={`rounded border px-2 py-0.5 font-semibold ${
                        isUpcoming
                          ? 'border-signal/60 bg-signal/15 text-signal'
                          : 'border-white/15 bg-chassis text-ink-muted'
                      }`}
                    >
                      {isUpcoming ? 'Open' : 'Completed'}
                    </span>
                  </div>
                </div>

                <h2 className="mt-2 font-display text-xl font-bold text-ink">
                  {evt.title}
                </h2>
                <p className="mt-1.5 font-sans text-xs leading-relaxed text-ink-muted sm:text-sm">
                  {evt.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {evt.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded border border-signal/30 bg-chassis px-2.5 py-0.5 font-mono text-[11px] text-ink"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-signal" />
                    {evt.eligibility}
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    {evt.title.toUpperCase().includes('SANDBOX') && (
                      <Link
                        to="/node/sandbox"
                        className="inline-flex items-center gap-1 rounded-md border border-signal/50 bg-chassis px-3 py-1.5 font-mono text-[11px] tracking-[0.1em] text-ink uppercase hover:border-signal hover:text-signal"
                      >
                        Hackathon details <ArrowUpRight className="h-3.5 w-3.5 text-signal" />
                      </Link>
                    )}
                    {evt.ctaLink && (
                      <a
                        href={evt.ctaLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 rounded-md border px-3 py-1.5 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                          isUpcoming
                            ? 'hw-keycap border-signal bg-signal text-chassis hover:opacity-90'
                            : 'border-white/25 bg-chassis text-ink hover:border-signal hover:text-signal'
                        }`}
                      >
                        <span>{isUpcoming ? 'Register on Devfolio' : 'View on Devfolio'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Sandbox Section (/node/sandbox)
 */
export function SandboxSectionView() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 rounded-xl border border-signal/35 bg-panel p-4 sm:grid-cols-4">
        {[
          { label: 'Prize Pool', value: '₹65,000+' },
          { label: 'Projects', value: '48+' },
          { label: 'Participants', value: '240+' },
          { label: 'Duration', value: '24+ hrs' },
        ].map((stat) => (
          <div key={stat.label}>
            <div className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
              {stat.label}
            </div>
            <div className="mt-1 font-display text-xl font-bold text-signal">
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-signal uppercase">
          <Trophy className="h-4 w-4" />
          <span>Sandbox V1.0 Top Winning Payloads</span>
        </div>
        {AEGIS_SANDBOX_WINNERS.map((item) => (
          <div
            key={item.project}
            className="rounded-xl border border-white/12 border-l-4 border-l-signal bg-panel p-4"
          >
            <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.12em] text-signal uppercase">
              <span>{item.rank}</span>
              <span className="text-ink-muted">{item.team}</span>
            </div>
            <h2 className="mt-1 font-display text-lg font-bold text-ink">
              {item.project}
            </h2>
            <p className="mt-1 font-sans text-xs text-ink-muted sm:text-sm">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * GlitchCraft Section (/node/glitchcraft)
 */
export function GlitchcraftSectionView() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 rounded-xl border border-signal/35 bg-panel p-4 sm:grid-cols-4">
        {[
          { label: 'Prize Pool', value: '₹10,000+' },
          { label: 'Missions', value: '07' },
          { label: 'Teams', value: '50+' },
          { label: 'Edition 2.0', value: 'Mar 2026' },
        ].map((stat) => (
          <div key={stat.label}>
            <div className="font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
              {stat.label}
            </div>
            <div className="mt-1 font-display text-lg font-bold text-signal">
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {AEGIS_GLITCHCRAFT_MISSIONS.map((mission) => (
          <div
            key={mission.title}
            className="rounded-xl border border-white/12 bg-panel p-4 transition-colors hover:border-signal/60"
          >
            <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.12em] text-signal uppercase">
              <span>{mission.category}</span>
              <span className="inline-flex items-center gap-1 text-ink">
                <Gift className="h-3 w-3 text-signal" />
                {mission.prize}
              </span>
            </div>
            <h3 className="mt-1.5 font-display text-base font-bold text-ink">
              {mission.title}
            </h3>
            <p className="mt-1 font-sans text-xs leading-relaxed text-ink-muted">
              {mission.desc}
            </p>
            <div className="mt-3 border-t border-white/10 pt-2 font-mono text-[11px] text-ink-muted">
              Coordinators: {mission.coordinators}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Achievements Section (/node/achievements) with interactive focus enlargement
 */
export function AchievementsSectionView() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="space-y-5">
      {AEGIS_ACHIEVEMENTS.map((item) => {
        const isHovered = hoveredId === item.id;
        const isDimmed = hoveredId !== null && !isHovered;

        return (
          <motion.article
            key={item.id}
            tabIndex={0}
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
            onFocus={() => setHoveredId(item.id)}
            onBlur={() => setHoveredId(null)}
            animate={{
              scale: isHovered ? 1.03 : isDimmed ? 0.985 : 1,
              opacity: isDimmed ? 0.65 : 1,
            }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className={`relative overflow-hidden rounded-xl border bg-panel outline-none transition-colors duration-300 ${
              isHovered
                ? 'z-30 border-signal shadow-[0_24px_64px_rgba(0,0,0,0.85),0_0_28px_color-mix(in_srgb,var(--hw-signal)_30%,transparent)]'
                : 'z-10 border-white/15'
            }`}
          >
            <div className="grid grid-cols-1 items-stretch sm:grid-cols-12">
              <div className="flex h-52 items-center justify-center overflow-hidden bg-chassis p-2 sm:col-span-5 sm:h-auto sm:min-h-[210px]">
                <SafeClubImage
                  src={item.image}
                  alt={item.title}
                  className="max-h-full max-w-full rounded object-contain transition-transform duration-300"
                />
              </div>
              <div className="p-5 sm:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] text-signal uppercase">
                    <Award className="h-3.5 w-3.5" />
                    #{item.id} · {item.date} · {item.subtitle}
                  </span>
                  <span className="rounded border border-signal/50 bg-chassis px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-[0.12em] text-signal uppercase">
                    {item.rank}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-xl font-bold text-ink">
                  {item.title}
                </h2>
                <p className="mt-1.5 font-sans text-xs leading-relaxed text-ink-muted sm:text-sm">
                  {item.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                  {item.members.map((m) => (
                    <span
                      key={m}
                      className="rounded border border-white/15 bg-chassis px-2.5 py-0.5 font-mono text-[11px] text-ink"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}

/**
 * Gallery Section (/node/gallery)
 */
export function GallerySectionView() {
  const [selectedAlbum, setSelectedAlbum] = useState<string>('all');
  const [spotlight, setSpotlight] = useState<{ album: string; src: string } | null>(null);

  const photos = useMemo(() => {
    if (selectedAlbum === 'all') {
      return AEGIS_GALLERY_ALBUMS.flatMap((album) =>
        album.photos.map((src) => ({ album: album.name, src }))
      );
    }
    const found = AEGIS_GALLERY_ALBUMS.find((a) => a.id === selectedAlbum);
    return found ? found.photos.map((src) => ({ album: found.name, src })) : [];
  }, [selectedAlbum]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedAlbum('all')}
          className={`cursor-pointer rounded-md border px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors ${
            selectedAlbum === 'all'
              ? 'border-signal bg-signal font-bold text-chassis'
              : 'border-white/15 bg-chassis text-ink-muted hover:border-signal/60 hover:text-ink'
          }`}
        >
          All Events ({AEGIS_GALLERY_ALBUMS.reduce((acc, a) => acc + a.photos.length, 0)})
        </button>
        {AEGIS_GALLERY_ALBUMS.map((album) => (
          <button
            key={album.id}
            type="button"
            onClick={() => setSelectedAlbum(album.id)}
            className={`cursor-pointer rounded-md border px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors ${
              selectedAlbum === album.id
                ? 'border-signal bg-signal font-bold text-chassis'
                : 'border-white/15 bg-chassis text-ink-muted hover:border-signal/60 hover:text-ink'
            }`}
          >
            {album.name}
          </button>
        ))}
      </div>

      {spotlight && (
        <div className="rounded-xl border border-signal/60 bg-panel p-4">
          <div className="mb-2.5 flex items-center justify-between font-mono text-xs tracking-[0.14em] text-signal uppercase">
            <span>Optical Frame // {spotlight.album}</span>
            <button
              type="button"
              onClick={() => setSpotlight(null)}
              className="cursor-pointer rounded border border-white/20 px-2.5 py-0.5 text-ink hover:border-signal"
            >
              Close
            </button>
          </div>
          <SafeClubImage
            src={spotlight.src}
            alt={spotlight.album}
            className="max-h-[380px] w-full rounded bg-chassis object-contain"
          />
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.map((photo, idx) => (
          <button
            key={`${photo.src}-${idx}`}
            type="button"
            onClick={() => setSpotlight(photo)}
            className="group cursor-pointer overflow-hidden rounded-xl border border-white/12 bg-panel text-left transition-all hover:border-signal"
          >
            <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-chassis p-1.5">
              <SafeClubImage
                src={photo.src}
                alt={photo.album}
                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="border-t border-white/10 px-3 py-2 font-mono text-[11px] tracking-[0.1em] text-signal uppercase">
              {photo.album}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Location Section (/node/location)
 */
export function LocationSectionView() {
  const [activeVenueSrc, setActiveVenueSrc] = useState<string | null>(null);

  return (
    <div className="rounded-xl border border-signal/35 bg-panel p-5 sm:p-6">
      <div className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-signal uppercase">
        <MapPin className="h-3.5 w-3.5 shrink-0" />
        <span>GPS FIX // {AEGIS_LOCATION.coordinates}</span>
      </div>
      <h2 className="mt-2 font-display text-2xl font-bold text-ink">
        {AEGIS_LOCATION.institution}
      </h2>
      <div className="mt-1 font-mono text-sm text-signal">{AEGIS_LOCATION.department}</div>
      <p className="mt-2 font-sans text-xs leading-relaxed text-ink-muted sm:text-sm">
        {AEGIS_LOCATION.address}
      </p>
      <p className="mt-1 font-mono text-xs text-ink-muted/85">
        {AEGIS_LOCATION.accreditation}
      </p>

      {activeVenueSrc && (
        <div className="mt-4 rounded-xl border border-signal/60 bg-chassis p-3">
          <div className="mb-2 flex items-center justify-between font-mono text-xs tracking-[0.14em] text-signal uppercase">
            <span>Venue Preview</span>
            <button
              type="button"
              onClick={() => setActiveVenueSrc(null)}
              className="cursor-pointer rounded border border-white/20 px-2.5 py-0.5 text-ink hover:border-signal"
            >
              Close
            </button>
          </div>
          <img
            src={activeVenueSrc}
            alt="DSCE Event Venue Preview"
            draggable={false}
            className="max-h-[420px] w-full rounded object-contain"
          />
        </div>
      )}

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {AEGIS_LOCATION.venueImages.map((src, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActiveVenueSrc(src)}
            className="group cursor-pointer overflow-hidden rounded-lg border border-white/15 bg-chassis text-left transition-colors hover:border-signal"
          >
            <img
              src={src}
              alt={`DSCE Event Venue ${i + 1}`}
              draggable={false}
              className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>
      <div className="mt-2 font-mono text-[11px] tracking-[0.1em] text-ink-muted uppercase">
        Tap any campus preview to enlarge
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 border-t border-white/10 pt-4 sm:grid-cols-2">
        <div>
          <div className="font-mono text-[11px] tracking-[0.14em] text-signal uppercase">
            Faculty Coordinator
          </div>
          <div className="mt-1 font-sans text-xs text-ink">
            {AEGIS_LOCATION.facultyCoordinator}
          </div>
        </div>
        <div>
          <div className="font-mono text-[11px] tracking-[0.14em] text-signal uppercase">
            Student Coordinators
          </div>
          <div className="mt-1 font-sans text-xs text-ink">
            {AEGIS_LOCATION.studentCoordinators.join(' · ')}
          </div>
        </div>
      </div>

      <a
        href={AEGIS_LOCATION.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="hw-keycap mt-5 inline-flex items-center gap-1.5 rounded-lg border border-signal bg-signal/15 px-4 py-2 font-mono text-xs font-bold tracking-[0.14em] text-signal uppercase transition-colors hover:bg-signal hover:text-chassis"
      >
        <span>Open DSCE on Google Maps</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}

/**
 * Contact Us Section (/node/contact)
 */
export function ContactSectionView() {
  const [searchParams] = useSearchParams();
  const initialTopic =
    searchParams.get('topic') === 'join' ? 'Joining AEGIS' : 'Events & Sponsorship';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(initialTopic);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const formattedSubject = `[AEGIS ${topic}] Message from ${name.trim() || 'Student'}`;
  const formattedBody = `Name: ${name.trim()}\nReply-To: ${email.trim()}\nTopic: ${topic}\n\n${message.trim()}`;
  const mailtoUrl = `mailto:${AEGIS_CONTACT.email}?subject=${encodeURIComponent(
    formattedSubject
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setCopied(false);
    // Open user's default mail client with pre-filled recipient, subject, and message
    window.location.href = mailtoUrl;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${AEGIS_CONTACT.email}\nSubject: ${formattedSubject}\n\n${formattedBody}`
      );
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-white/12 bg-panel p-4">
          <div className="font-mono text-[11px] tracking-[0.14em] text-signal uppercase">
            Official Club Email
          </div>
          <a
            href={`mailto:${AEGIS_CONTACT.email}`}
            className="mt-1.5 inline-flex items-center gap-2 font-mono text-xs text-ink hover:text-signal"
          >
            <Mail className="h-3.5 w-3.5 text-signal" />
            {AEGIS_CONTACT.email}
          </a>
          <div className="mt-4 font-mono text-[11px] tracking-[0.14em] text-signal uppercase">
            Faculty Advisor
          </div>
          <div className="mt-1 font-sans text-xs text-ink-muted">
            {AEGIS_CONTACT.facultyCoordinator}
          </div>
        </div>

        <div className="rounded-xl border border-white/12 bg-panel p-4">
          <div className="font-mono text-[11px] tracking-[0.14em] text-signal uppercase">
            Contact Numbers
          </div>
          <div className="mt-2 space-y-2">
            {AEGIS_CONTACT.phones.map((p) => (
              <a
                key={p.name}
                href={`tel:${p.number.replace(/\s/g, '')}`}
                className="flex items-center gap-2 font-mono text-xs text-ink hover:text-signal"
              >
                <Phone className="h-3.5 w-3.5 text-signal" />
                <span>
                  {p.name} — {p.number}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {AEGIS_CONTACT.socials.map((soc) => (
          <a
            key={soc.label}
            href={soc.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xl border border-white/12 bg-panel px-4 py-3 font-mono text-xs text-ink transition-colors hover:border-signal hover:text-signal"
          >
            <span className="inline-flex items-center gap-2 truncate">
              <Share2 className="h-3.5 w-3.5 shrink-0 text-signal" />
              <span className="truncate">{soc.label}</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-signal" />
          </a>
        ))}
      </div>

      {submitted ? (
        <div className="space-y-4 rounded-xl border border-signal/50 bg-panel p-5">
          <div className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-signal uppercase">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>Email Draft Prepared for Your Mail App</span>
          </div>
          <p className="font-sans text-xs leading-relaxed text-ink sm:text-sm">
            Because this static site has no backend server, submitting opened a pre-filled draft to{' '}
            <strong className="text-signal">{AEGIS_CONTACT.email}</strong> in your email client.
            Please send the email from your mail app to complete delivery, or copy the message
            below.
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={mailtoUrl}
              className="hw-keycap inline-flex items-center gap-2 rounded-lg border border-signal bg-signal px-4 py-2 font-mono text-xs font-bold tracking-[0.12em] text-chassis uppercase"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Open Email App</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/25 bg-chassis px-4 py-2 font-mono text-xs tracking-[0.12em] text-ink uppercase hover:border-signal"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-signal" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Message'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setCopied(false);
              }}
              className="cursor-pointer rounded-lg border border-white/20 px-3.5 py-2 font-mono text-xs tracking-[0.12em] text-ink-muted uppercase hover:border-signal hover:text-ink"
            >
              Edit Draft
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-xl border border-signal/35 bg-panel p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs tracking-[0.12em] text-signal uppercase">
            <span>Compose Inquiry to {AEGIS_CONTACT.email}</span>
            <span className="text-ink-muted">
              Coordinators: {AEGIS_CONTACT.studentCoordinators.join(', ')}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block font-mono text-xs tracking-[0.1em] text-ink-muted uppercase">
              Your Name
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="mt-1.5 w-full rounded-md border border-white/15 bg-chassis px-3 py-2 font-sans text-xs text-ink placeholder:text-ink-muted/45 focus:border-signal focus:outline-none sm:text-sm"
              />
            </label>

            <label className="block font-mono text-xs tracking-[0.1em] text-ink-muted uppercase">
              Email Address
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.edu"
                className="mt-1.5 w-full rounded-md border border-white/15 bg-chassis px-3 py-2 font-sans text-xs text-ink placeholder:text-ink-muted/45 focus:border-signal focus:outline-none sm:text-sm"
              />
            </label>
          </div>

          <label className="block font-mono text-xs tracking-[0.1em] text-ink-muted uppercase">
            Topic
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-white/15 bg-chassis px-3 py-2 font-sans text-xs text-ink focus:border-signal focus:outline-none sm:text-sm"
            >
              <option value="Events & Sponsorship">Events &amp; Sponsorship</option>
              <option value="Joining AEGIS">Joining AEGIS</option>
              <option value="SANDBOX / GlitchCraft Inquiry">SANDBOX / GlitchCraft Inquiry</option>
              <option value="Workshop Collaboration">Workshop Collaboration</option>
            </select>
          </label>

          <label className="block font-mono text-xs tracking-[0.1em] text-ink-muted uppercase">
            Message
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message to AEGIS Cyber Security Club..."
              className="mt-1.5 w-full rounded-md border border-white/15 bg-chassis px-3 py-2 font-sans text-xs text-ink placeholder:text-ink-muted/45 focus:border-signal focus:outline-none sm:text-sm"
            />
          </label>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="hw-keycap inline-flex cursor-pointer items-center gap-2 rounded-lg border border-signal bg-signal px-4 py-2.5 font-mono text-xs font-bold tracking-[0.14em] text-chassis uppercase transition-transform hover:-translate-y-0.5"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Open Email Draft</span>
            </button>
            <span className="font-mono text-[11px] text-ink-muted">
              Opens your mail app addressed to {AEGIS_CONTACT.email}
            </span>
          </div>
        </form>
      )}
    </div>
  );
}
