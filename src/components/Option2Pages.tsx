import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Gift,
  Mail,
  MapPin,
  Phone,
  Plus,
  Search,
  Send,
} from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AEGIS_ABOUT,
  AEGIS_ACHIEVEMENTS,
  AEGIS_ACTIVITIES,
  AEGIS_CONTACT,
  AEGIS_DOMAINS,
  AEGIS_EVENTS,
  AEGIS_FEATURED_PROJECTS,
  AEGIS_GALLERY_ALBUMS,
  AEGIS_GLITCHCRAFT_MISSIONS,
  AEGIS_LOCATION,
  AEGIS_MEMBERS,
  AEGIS_OPTION2_COPY,
} from '../data/aegisClubData';
import { assetUrl } from '../utils/assetUrl';
import type { Option2ModalPayload } from './Option2HeaderDock';
import {
  HorizonWaveField,
  OrbitMetricSvg,
  ProjectDotCanvas,
  SafePhoto,
} from './Option2Visuals';

interface PageModalProps {
  onOpenModal: (payload: Option2ModalPayload) => void;
}

/* =========================================================
   1. ABOUT, JOURNEY METRICS, ACTIVITIES & FOUR SQUADS PAGE
   ========================================================= */
export function Option2AboutPage() {
  const [activeDomainIdx, setActiveDomainIdx] = useState(0);

  const metrics = [
    { label: 'Directory profiles', value: AEGIS_MEMBERS.length, to: '/team', isOrbit: false },
    { label: 'Events hosted', value: AEGIS_EVENTS.length, to: '/events', isOrbit: true },
    { label: 'Achievements', value: AEGIS_ACHIEVEMENTS.length, to: '/achievements', isOrbit: false },
    { label: 'Club teams', value: AEGIS_DOMAINS.length, to: '#domains', isOrbit: true },
    { label: 'Featured builds', value: AEGIS_FEATURED_PROJECTS.length, to: '/projects', isOrbit: false },
  ];

  return (
    <div className="mint">
      {/* Intro & Mission / Vision */}
      <section id="about" className="wrap">
        <div className="center">
          <small>About {AEGIS_OPTION2_COPY.name}</small>
          <h2>{AEGIS_OPTION2_COPY.tagline}</h2>
          <p>{AEGIS_ABOUT.lead}</p>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <figure className="overflow-hidden rounded-[14px] border border-[var(--faint)] lg:col-span-7">
            <SafePhoto
              src="https://res.cloudinary.com/dyiohvauq/image/upload/v1769334592/13/part_2/img_5045.webp"
              fallbackSrc={assetUrl('/assets/club/events/event-1.png')}
              alt="AEGIS Sandbox Hackathon Session"
              className="aspect-[1.45] w-full object-cover"
            />
          </figure>
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h3>Our mission</h3>
              <p className="mt-2.5 text-sm leading-relaxed opacity-85 sm:text-base">
                {AEGIS_OPTION2_COPY.mission}
              </p>
            </div>
            <div className="border-t border-[var(--line)] pt-5">
              <h3>Our vision</h3>
              <p className="mt-2.5 text-sm leading-relaxed opacity-85 sm:text-base">
                {AEGIS_OPTION2_COPY.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Bento Grid */}
      <section id="journey" className="wrap pt-0">
        <div className="center">
          <small>Our journey</small>
          <h2>The club in numbers</h2>
        </div>

        <div className="metrics">
          {metrics.map((m, idx) => {
            const cardClass = `metric m${idx} ${idx % 2 === 0 ? '' : ''}`;
            const inner = (
              <>
                <span className="font-mono text-xs tracking-wider uppercase">{m.label}</span>
                <b>{m.value}</b>
                {m.isOrbit ? (
                  <OrbitMetricSvg variant={idx === 1 ? 1 : 0} />
                ) : (
                  <div className="bars" aria-hidden="true">
                    {Array.from({ length: 24 }, (_, bi) => (
                      <i
                        key={bi}
                        style={{
                          ['--n' as string]: bi,
                          height: `${20 + 64 * Math.abs(Math.sin(bi * 0.28 + idx))}%`,
                        }}
                      />
                    ))}
                  </div>
                )}
              </>
            );
            return m.to.startsWith('#') ? (
              <a key={m.label} href={m.to} className={cardClass}>
                {inner}
              </a>
            ) : (
              <Link key={m.label} to={m.to} className={cardClass}>
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      {/* What We Do Chapters */}
      <section id="activities" className="wrap pt-2">
        <div className="center">
          <small>Inside {AEGIS_OPTION2_COPY.name}</small>
          <h2>What we do</h2>
        </div>

        <div className="space-y-12">
          {AEGIS_ACTIVITIES.map((act, idx) => (
            <div
              key={act.title}
              className="grid grid-cols-1 items-center gap-8 border-t border-[var(--line)] pt-10 md:grid-cols-12"
            >
              <div className="md:col-span-5">
                <small className="font-mono text-xl text-[var(--primary)]">.0{idx + 1}</small>
                <h3 className="mt-2 text-3xl uppercase sm:text-4xl">{act.title}</h3>
                <p className="mt-3 text-sm leading-relaxed opacity-85 sm:text-base">
                  {act.description}
                </p>
                <div className="tagline mt-5 border-t border-[var(--line)] pt-3">{act.tag}</div>
              </div>
              <figure className="overflow-hidden rounded-[14px] border border-[var(--faint)] md:col-span-7">
                <SafePhoto
                  src={act.image}
                  fallbackSrc={act.fallbackImage}
                  alt={act.title}
                  className="aspect-[1.6] w-full object-cover"
                />
              </figure>
            </div>
          ))}
        </div>
      </section>

      {/* Ticker */}
      <div className="marquee" aria-hidden="true">
        <div>
          {[0, 1, 2, 3].map((idx) => (
            <span key={idx} className="px-4">
              {AEGIS_OPTION2_COPY.tagline} ✳ {AEGIS_OPTION2_COPY.name} ✳
            </span>
          ))}
        </div>
      </div>

      {/* Four Teams. One Club. */}
      <section id="domains" className="wrap">
        <div className="center">
          <small>Club departments</small>
          <h2>Four teams. One club.</h2>
        </div>

        <div className="domainGrid">
          <figure>
            {AEGIS_DOMAINS.map((dom, idx) => (
              <SafePhoto
                key={dom.id}
                src={dom.image}
                fallbackSrc={dom.fallbackImage}
                alt={dom.name}
                className={idx === activeDomainIdx ? 'visiblePic' : ''}
              />
            ))}
          </figure>

          <div>
            {AEGIS_DOMAINS.map((dom, idx) => {
              const isOpen = idx === activeDomainIdx;
              return (
                <button
                  key={dom.id}
                  type="button"
                  className="domain"
                  aria-expanded={isOpen}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') setActiveDomainIdx(idx);
                  }}
                  onFocus={() => setActiveDomainIdx(idx)}
                  onClick={() => setActiveDomainIdx(idx)}
                >
                  <span>.0{idx + 1}</span>
                  <strong>{dom.name}</strong>
                  <Plus />
                  <div>
                    <p className="pt-2 text-sm opacity-85">{dom.description}</p>
                  </div>
                </button>
              );
            })}

            <div className="mt-6">
              <Link to="/team" className="cta">
                Meet all 4 squads <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* =========================================================
   2. EVENTS PAGE (/events) — PAST & UPCOMING + GLITCHCRAFT
   ========================================================= */
export function Option2EventsPage({ onOpenModal }: PageModalProps) {
  const [showUpcoming, setShowUpcoming] = useState(false);
  const [category, setCategory] = useState('All');
  const categories = ['All', 'Hackathons', 'CTFs', 'Festivals'];
  const upcomingCount = AEGIS_EVENTS.filter((event) => event.status === 'upcoming').length;

  const filteredEvents = useMemo(
    () =>
      (showUpcoming
        ? AEGIS_EVENTS.filter((e) => e.status === 'upcoming')
        : AEGIS_EVENTS.filter((e) => e.status === 'completed')).filter((event) => {
          if (category === 'All') return true;
          if (category === 'Hackathons') return event.type.includes('HACKATHON');
          if (category === 'CTFs') return event.type === 'CAPTURE THE FLAG';
          return event.type === 'TECH FEST';
        }),
    [showUpcoming, category]
  );

  return (
    <section id="events" className="wrap">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <small className="text-[var(--light)]">Archive &amp; Schedule</small>
          <h2 className="mt-2">Events</h2>
        </div>

        <div className="switch flex items-center gap-2 rounded-lg border border-[var(--line)] p-1">
          <button
            type="button"
            aria-pressed={!showUpcoming}
            onClick={() => setShowUpcoming(false)}
            className={`rounded-md px-3.5 py-1.5 font-mono text-xs transition-colors ${
              !showUpcoming
                ? 'bg-[var(--primary)] font-bold text-[var(--ink)]'
                : 'text-[var(--soft)] hover:text-[var(--text)]'
            }`}
          >
            Past ({AEGIS_EVENTS.length})
          </button>
          <button
            type="button"
            aria-pressed={showUpcoming}
            onClick={() => setShowUpcoming(true)}
            className={`rounded-md px-3.5 py-1.5 font-mono text-xs transition-colors ${
              showUpcoming
                ? 'bg-[var(--primary)] font-bold text-[var(--ink)]'
                : 'text-[var(--soft)] hover:text-[var(--text)]'
            }`}
          >
            Upcoming ({upcomingCount})
          </button>
        </div>

        <Link to="/gallery" className="font-mono text-sm underline underline-offset-4">
          Photo gallery ↗
        </Link>
      </div>

      <div className="filters event-filters" aria-label="Filter events by category">
        {categories.map((item) => (
          <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>
            {item}
          </button>
        ))}
      </div>

      {filteredEvents.length === 0 ? (
        <div className="soon rounded-2xl border border-[var(--faint)] p-10 text-center">
          <div className="space-y-3">
            <small className="text-[var(--light)]">{showUpcoming ? 'Upcoming Schedule' : 'No matching events'}</small>
            <p className="mx-auto max-w-md text-base">
              {showUpcoming ? 'New event dates will be announced soon on ' : 'No events match this category. Try another filter or visit '}
              <a
                href={AEGIS_CONTACT.socials[2].url}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4"
              >
                Instagram ↗
              </a>
              .
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((evt) => (
            <article
              key={evt.id}
              className="project group flex flex-col justify-between rounded-[14px]"
            >
              <div>
                <div className="mb-4 flex aspect-[1.55] w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--faint)] bg-black/50 p-2">
                  <SafePhoto
                    src={evt.thumbnail}
                    fallbackSrc={evt.fallbackThumbnail}
                    fallbackLightBg={evt.fallbackLightBg}
                    alt={evt.title}
                    className="h-full w-full rounded object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--light)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={14} />
                    {evt.date}
                  </span>
                  <span className="rounded border border-[var(--line)] px-2 py-0.5 text-[11px] uppercase">
                    {evt.status === 'upcoming' ? 'Open' : 'Completed'}
                  </span>
                </div>

                <span className="event-category">{evt.type} · {evt.duration}</span>
                <h3 className="mt-2.5 text-2xl font-bold">{evt.title}</h3>
                <p className="mt-2 text-sm opacity-85">{evt.description}</p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--line)] pt-4">
                <button
                  type="button"
                  onClick={() => onOpenModal({ event: evt })}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] px-3 py-2 font-mono text-xs hover:border-[var(--primary)] hover:text-[var(--primary)]"
                >
                  Inspect ↗
                </button>
                {evt.title.toUpperCase().includes('SANDBOX') && (
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] px-3 py-2 font-mono text-xs hover:border-[var(--primary)] hover:text-[var(--primary)]"
                  >
                    Winners ↗
                  </Link>
                )}
                {evt.ctaLink && (
                  <a
                    href={evt.ctaLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--primary)] px-3 py-2 font-mono text-xs font-bold text-[var(--ink)]"
                  >
                    {evt.status === 'upcoming' ? 'Register on Devfolio' : 'Devfolio'}
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

/* =========================================================
   3. PROJECTS PAGE (/projects) — 3D CANVAS + SANDBOX & GLITCHCRAFT
   ========================================================= */
export function Option2ProjectsPage() {
  return (
    <section id="projects" className="wrap">
      <div className="center">
        <small>Sandbox / 2025 &amp; GlitchCraft</small>
        <h2>Featured projects</h2>
        <p>Three prize-winning builds from the Sandbox hackathon at DSCE.</p>
      </div>

      <div className="projects">
        {AEGIS_FEATURED_PROJECTS.map((proj, idx) => (
          <article key={proj.title} className="project">
            <small>
              {proj.rank} / {proj.team}
            </small>
            <ProjectDotCanvas index={idx} />
            <h3>{proj.title}</h3>
            <p>{proj.description}</p>
            <div className="project-chips">
              {proj.stack.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* GlitchCraft 7 Missions */}
      <div className="mt-20 border-t border-[var(--line)] pt-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <small className="text-[var(--light)]">Tech Fest // Campus Arena</small>
            <h2 className="mt-2 text-3xl sm:text-5xl">GlitchCraft Missions</h2>
          </div>
          <Link to="/events" className="font-mono text-sm underline underline-offset-4">
            All Events ↗
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AEGIS_GLITCHCRAFT_MISSIONS.map((mission) => (
            <div key={mission.title} className="project rounded-xl p-5">
              <div className="flex items-center justify-between font-mono text-xs text-[var(--light)]">
                <span>{mission.category}</span>
                <span className="inline-flex items-center gap-1">
                  <Gift size={13} />
                  {mission.prize}
                </span>
              </div>
              <h3 className="mt-2 text-xl font-bold">{mission.title}</h3>
              <p className="mt-2 mb-4 text-sm opacity-85">{mission.desc}</p>
              <div className="mt-auto border-t border-[var(--line)] pt-3 font-mono text-xs opacity-75">
                Coordinators: {mission.coordinators}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   4. ACHIEVEMENTS PAGE (/achievements)
   ========================================================= */
export function Option2AchievementsPage({ onOpenModal }: PageModalProps) {
  return (
    <div className="mint">
      <section id="achievements" className="wrap">
        <div className="center">
          <small>Our results</small>
          <h2>Achievements</h2>
        </div>

        <div className="awards">
          {AEGIS_ACHIEVEMENTS.map((award, idx) => (
            <button
              key={award.id}
              type="button"
              className="award"
              onClick={() => onOpenModal({ award })}
            >
              <small className="award-hide-mobile font-mono text-2xl">.0{idx + 1}</small>
              <div>
                <h3 className="text-xl sm:text-2xl">{award.title}</h3>
                <p className="mt-1 text-sm opacity-80">
                  {award.rank} · {award.date} · {award.members.join(', ')}
                </p>
              </div>
              <div className="award-hide-mobile aspect-[1.65] w-full overflow-hidden rounded-lg">
                <SafePhoto src={award.image} alt={award.title} className="h-full w-full object-cover" />
              </div>
              <Plus className="justify-self-end" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

/* =========================================================
   5. GALLERY PAGE (/gallery)
   ========================================================= */
export function Option2GalleryPage({ onOpenModal }: PageModalProps) {
  const [albumName, setAlbumName] = useState('All events');
  const [limit, setLimit] = useState(12);

  const allPhotos = useMemo(
    () => AEGIS_GALLERY_ALBUMS.flatMap((a) => a.photos),
    []
  );

  const activeList = useMemo(() => {
    if (albumName === 'All events') return allPhotos;
    return AEGIS_GALLERY_ALBUMS.find((a) => a.name === albumName)?.photos ?? allPhotos;
  }, [albumName, allPhotos]);

  return (
    <section id="gallery" className="wrap collection">
      <div className="center">
        <small>Field notes</small>
        <h2>Event gallery</h2>
      </div>

      <div className="filters">
        {['All events', ...AEGIS_GALLERY_ALBUMS.map((a) => a.name)].map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={albumName === label}
            onClick={() => {
              setAlbumName(label);
              setLimit(12);
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="collectionGrid photos">
        {activeList.slice(0, limit).map((src, idx) => (
          <button
            key={`${src}-${idx}`}
            type="button"
            onClick={() => onOpenModal({ list: activeList, i: idx })}
          >
            <SafePhoto src={src} alt={`${albumName} photo ${idx + 1}`} />
          </button>
        ))}
      </div>

      {limit < activeList.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            className="cta"
            onClick={() => setLimit((prev) => prev + 12)}
          >
            Show more <Plus size={18} />
          </button>
        </div>
      )}
    </section>
  );
}

/* =========================================================
   6. TEAM DIRECTORY PAGE (/team)
   ========================================================= */
export function Option2TeamPage({ onOpenModal }: PageModalProps) {
  const [filter, setFilter] = useState('Core');
  const [limit, setLimit] = useState(12);
  const [search, setSearch] = useState('');

  const filterTabs = [
    'Core',
    ...AEGIS_DOMAINS.map((d) => d.name),
    'Founder Leads',
    'Faculty',
    'All',
  ];

  const filteredMembers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return AEGIS_MEMBERS.filter((m) => {
      const matchTab =
        filter === 'All' ||
        (filter === 'Core' && m.role === 'Student' && m.position.includes('Lead')) ||
        m.team === filter ||
        m.role === filter;
      if (!matchTab) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.position.toLowerCase().includes(q) ||
        (m.team && m.team.toLowerCase().includes(q))
      );
    });
  }, [filter, search]);

  return (
    <section id="team" className="wrap collection">
      <div className="center">
        <small>Meet the members</small>
        <h2>Our team</h2>
      </div>

      <div className="filters">
        {filterTabs.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={filter === tab}
            onClick={() => {
              setFilter(tab);
              setLimit(12);
              setSearch('');
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <label className="search">
        <Search size={18} />
        <input
          type="search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setFilter('All');
            setLimit(16);
          }}
          placeholder="Find a member"
          aria-label="Find a member"
        />
      </label>

      <div className="collectionGrid">
        {filteredMembers.slice(0, limit).map((member) => (
          <button
            key={`${member.id}-${member.name}`}
            type="button"
            onClick={() => onOpenModal({ member })}
          >
            {member.imageUrl ? (
              <SafePhoto src={member.imageUrl} alt={member.name} />
            ) : (
              <div className="initial">{member.name[0]}</div>
            )}
            <strong>{member.name}</strong>
            <p className="mt-1 text-xs opacity-75">
              {[member.team, member.position || member.role].filter(Boolean).join(' · ')}
            </p>
          </button>
        ))}
      </div>

      {filteredMembers.length === 0 && (
        <p className="mt-8 text-center opacity-75">No matching members.</p>
      )}

      {limit < filteredMembers.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            className="cta"
            onClick={() => setLimit((prev) => prev + 12)}
          >
            Show more <Plus size={18} />
          </button>
        </div>
      )}
    </section>
  );
}

/* =========================================================
   7. CONTACT, JOIN & DSCE LOCATION PAGE (/contact)
   ========================================================= */
export function Option2ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Joining AEGIS');
  const [message, setMessage] = useState('');
  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeVenue, setActiveVenue] = useState<string | null>(null);

  const formattedSubject = `[${topic}] Message from ${name.trim() || 'Student'}`;
  const formattedBody = `${message.trim()}\n\nName: ${name.trim()}\nEmail: ${email.trim()}`;
  const mailtoUrl = `mailto:${AEGIS_CONTACT.email}?subject=${encodeURIComponent(
    formattedSubject
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setPrepared(true);
    setCopied(false);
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
    <div>
      {/* Signal Reveal Stage Band */}
      <section className="stage relative py-20 text-center" aria-label="AEGIS brand reveal">
        <HorizonWaveField />
        <small className="relative z-10 text-[var(--light)]">DSCE &nbsp;/&nbsp; Cyber Security Club</small>
        <div className="signalWord relative z-10 my-4" aria-label="AEGIS">
          AEGIS
        </div>
        <div className="signature relative z-10">{AEGIS_OPTION2_COPY.tagline}</div>
      </section>

      <section id="join" className="wrap">
        <div className="center">
          <small>Membership / {AEGIS_OPTION2_COPY.location}</small>
          <h2>Join AEGIS</h2>
          <p>Curious about security? Tell us what you want to try and which squad interests you.</p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Email Draft Form */}
          <div className="rounded-2xl border border-[var(--faint)] bg-[var(--card)] p-6 lg:col-span-7">
            {prepared ? (
              <div className="space-y-4">
                <small className="text-[var(--primary)]">Draft Prepared</small>
                <h3 className="text-2xl font-bold">Open in Your Email Client</h3>
                <p className="text-sm opacity-85">
                  This static site opens a pre-filled draft to{' '}
                  <strong className="text-[var(--primary)]">{AEGIS_CONTACT.email}</strong> in your
                  mail app. Send it there or copy the full message below.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a href={mailtoUrl} className="cta">
                    <Mail size={17} /> Open Email App
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--line)] px-4 py-2.5 text-sm font-medium hover:border-[var(--primary)]"
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    <span>{copied ? 'Copied!' : 'Copy Message'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPrepared(false)}
                    className="rounded-lg border border-[var(--line)] px-4 py-2.5 text-sm opacity-80 hover:border-[var(--primary)]"
                  >
                    Edit
                  </button>
                </div>
              </div>
            ) : (
              <form className="draft space-y-4" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label>
                    Your Name
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                    />
                  </label>
                  <label>
                    Email Address
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.edu"
                    />
                  </label>
                </div>
                <label>
                  Topic
                  <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                    <option value="Joining AEGIS">Joining AEGIS</option>
                    <option value="Events & Sponsorship">Events &amp; Sponsorship</option>
                    <option value="SANDBOX / GlitchCraft Inquiry">SANDBOX / GlitchCraft Inquiry</option>
                    <option value="Workshop Collaboration">Workshop Collaboration</option>
                  </select>
                </label>
                <label>
                  Message
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your year, department, or security interests..."
                  />
                </label>
                <button type="submit" className="cta">
                  <span>Open Email Draft</span>
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>

          {/* DSCE Location & Phone Directory */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-[var(--faint)] bg-[var(--card)] p-6">
              <div className="flex items-center gap-2 font-mono text-xs text-[var(--primary)] uppercase">
                <MapPin size={15} />
                <span>Campus Location // {AEGIS_LOCATION.coordinates}</span>
              </div>
              <h3 className="mt-2 text-xl font-bold">{AEGIS_LOCATION.institution}</h3>
              <p className="mt-1 text-sm opacity-80">{AEGIS_LOCATION.address}</p>

              {activeVenue && (
                <div className="mt-3 rounded-xl border border-[var(--primary)] p-2">
                  <img
                    src={activeVenue}
                    alt="Venue preview"
                    draggable={false}
                    className="max-h-56 w-full rounded object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => setActiveVenue(null)}
                    className="mt-2 font-mono text-xs underline"
                  >
                    Close preview
                  </button>
                </div>
              )}

              <div className="mt-4 grid grid-cols-3 gap-2">
                {AEGIS_LOCATION.venueImages.map((src, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveVenue(src)}
                    className="overflow-hidden rounded-lg border border-[var(--line)] hover:border-[var(--primary)]"
                  >
                    <img
                      src={src}
                      alt={`Campus view ${idx + 1}`}
                      draggable={false}
                      className="aspect-video w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--faint)] bg-[var(--card)] p-6">
              <small className="text-[var(--primary)]">Direct Coordinators</small>
              <div className="mt-3 space-y-2.5 text-sm">
                {AEGIS_CONTACT.phones.map((p) => (
                  <a
                    key={p.name}
                    href={`tel:${p.number.replace(/\s/g, '')}`}
                    className="flex items-center gap-2 hover:text-[var(--primary)]"
                  >
                    <Phone size={15} className="text-[var(--primary)]" />
                    <span>
                      {p.name} — {p.number}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
