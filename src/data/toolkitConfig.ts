import {
  AEGIS_ACHIEVEMENTS,
  AEGIS_EVENTS,
  AEGIS_GALLERY_ALBUMS,
  AEGIS_MEMBERS,
} from './aegisClubData';

export type ClubSectionKind =
  | 'about'
  | 'members'
  | 'events'
  | 'achievements'
  | 'gallery'
  | 'contact'
  | 'location'
  | 'sandbox'
  | 'glitchcraft'
  | 'faculty'
  | 'standard';

export type HardwareDeviceType =
  | 'flipper-zero'
  | 'proxmark3'
  | 'wifi-pineapple'
  | 'hackrf-portapack'
  | 'rubber-ducky'
  | 'chameleon-glitcher'
  | 'bash-bunny'
  | 'ubertooth-vault'
  | 'esp32-cam'
  | 'bus-pirate'
  | 'genesis-key'
  | 'gps-sdr'
  | 'meshtastic-lora';

export interface ToolTelemetrySection {
  heading: string;
  metric: string;
  body: string;
}

export interface ToolModuleConfig {
  id: string;
  slug: string;
  /** Hardware tool model name */
  toolName: string;
  /** Short hardware bay ID */
  toolCode: string;
  /** Radio / Bus / Protocol readout */
  protocol: string;
  /** Club section title */
  title: string;
  /** Club category tag */
  category: string;
  shortDescription: string;
  sectionKind: ClubSectionKind;
  deviceType: HardwareDeviceType;
  destinationUrl: string;
  telemetryBadge: string;
  group: 'core' | 'operations' | 'archive' | 'comms';
  specs: {
    interface: string;
    band: string;
    status: string;
  };
  pageContent: {
    lead: string;
    signalFreq: string;
    latency: string;
    sector: string;
    sections: ToolTelemetrySection[];
    archiveNotes: string[];
  };
}

export const CORE_FLIPPER_MODULE: ToolModuleConfig = {
  id: 'club-about',
  slug: 'core-processor',
  toolName: 'Flipper Zero // AEGIS-01',
  toolCode: 'MOD-00 // MULTI-TOOL',
  protocol: 'Sub-GHz · NFC · RFID · GPIO',
  title: 'About AEGIS Club',
  category: 'Command Core',
  shortDescription:
    'Official Cyber Security Club of CSE (Cyber Security) at DSCE Bengaluru — mission, stats, and core pillars.',
  sectionKind: 'about',
  deviceType: 'flipper-zero',
  destinationUrl: '/node/core-processor',
  telemetryBadge: '50+ MEMBERS · 6+ EVENTS',
  group: 'core',
  specs: {
    interface: 'USB-C / BLE 5.0',
    band: '300–928 MHz',
    status: 'ARMED // ACTIVE',
  },
  pageContent: {
    lead: 'AEGIS is the official Cyber Security Club of the Department of Computer Science & Engineering (Cyber Security) at Dayananda Sagar College of Engineering, Bengaluru.',
    signalFreq: '50+ Members',
    latency: '6+ Flagships',
    sector: 'AEGIS CORE MISSION',
    sections: [],
    archiveNotes: ['Dayananda Sagar College of Engineering · Kumaraswamy Layout, Bengaluru.'],
  },
};

const totalPhotos = AEGIS_GALLERY_ALBUMS.reduce((acc, album) => acc + album.photos.length, 0);

export const TOOL_MODULES: ToolModuleConfig[] = [
  {
    id: 'club-members',
    slug: 'members',
    toolName: 'Proxmark3 RDV4',
    toolCode: 'MOD-01 // RFID LAB',
    protocol: '125 kHz / 13.56 MHz',
    title: 'Members & Teams',
    category: 'Roster 2025–26',
    shortDescription:
      'Faculty Convenors, Founder Leads, Tech, Operations, Media, Cultural & Alumni directory.',
    sectionKind: 'members',
    deviceType: 'proxmark3',
    destinationUrl: '/node/members',
    telemetryBadge: `${AEGIS_MEMBERS.length} PROFILES`,
    group: 'core',
    specs: {
      interface: 'Proxmark CLI / USB',
      band: 'LF + HF ISO14443A',
      status: 'CREDENTIALED',
    },
    pageContent: {
      lead: 'Meet the Faculty Convenors, Founder Leads (2024–2025), and student squads across Tech, Operations, Media, Cultural, and Alumni powering AEGIS at DSCE.',
      signalFreq: `${AEGIS_MEMBERS.length} Members`,
      latency: '4 Squads',
      sector: 'AEGIS MEMBER DIRECTORY',
      sections: [],
      archiveNotes: [
        'Department of Computer Science & Engineering (Cyber Security), DSCE Bengaluru.',
      ],
    },
  },
  {
    id: 'club-teams',
    slug: 'teams',
    toolName: 'WiFi Pineapple Mk VII',
    toolCode: 'MOD-02 // MESH AP',
    protocol: '802.11 a/b/g/n/ac',
    title: 'Club Squads & Roles',
    category: 'Four Divisions',
    shortDescription:
      'Tech, Operations, Media, and Cultural squads operating across campus.',
    sectionKind: 'standard',
    deviceType: 'wifi-pineapple',
    destinationUrl: '/node/teams',
    telemetryBadge: '4 ACTIVE SQUADS',
    group: 'core',
    specs: {
      interface: 'Dual-Band 4x4 Mesh',
      band: '2.4 / 5.0 GHz',
      status: 'BROADCASTING',
    },
    pageContent: {
      lead: 'AEGIS operates through four specialized student squads mentored by Cyber Security department faculty.',
      signalFreq: '4 Divisions',
      latency: 'Year-Round',
      sector: 'CLUB STRUCTURE',
      sections: [
        {
          heading: 'Tech Team (Led by Keshav Lath & Devansh Pateriya)',
          metric: 'SECURITY + DEV',
          body: 'Builds CTF challenges, hackathon infrastructure, cloud/Linux labs, and security prototypes.',
        },
        {
          heading: 'Operations Team (Led by Yatish Balu & Sahas)',
          metric: 'LOGISTICS',
          body: 'Coordinates 24-hour hackathons, GlitchCraft missions, participant hospitality, and sponsorships.',
        },
        {
          heading: 'Media & Cultural Teams (Shrestha Chandra · Sourajit)',
          metric: 'DESIGN + STAGE',
          body: 'Drives event photography, visual storytelling, video edits, anchoring, esports, and cultural battles.',
        },
      ],
      archiveNotes: [
        'Previous 2025–2026 leads include Samarth BC, Z35Tyyyy, Lochan Arun, Dhruthi G P, Nikita Kulshreshtha, Afraz Ahmed, Manyu, and Srushti Hugar.',
      ],
    },
  },
  {
    id: 'club-events',
    slug: 'events',
    toolName: 'HackRF + PortaPack',
    toolCode: 'MOD-03 // SDR RX/TX',
    protocol: '1 MHz – 6 GHz SDR',
    title: 'Events & Hackathons',
    category: 'Flagship Missions',
    shortDescription:
      'Glitchcraft 2.0, SANDBOX V2.0 & V1.0, Internal CTF, and Decipher schedule & RSVPs.',
    sectionKind: 'events',
    deviceType: 'hackrf-portapack',
    destinationUrl: '/node/events',
    telemetryBadge: `${AEGIS_EVENTS.length} EDITIONS`,
    group: 'operations',
    specs: {
      interface: 'PortaPack H2+ LCD',
      band: '1 MHz – 6 GHz',
      status: 'SPECTRUM LOCKED',
    },
    pageContent: {
      lead: 'From 24-hour international cybersecurity hackathons to 12-hour multi-disciplinary tech fests and intense CTFs hosted at DSCE, Bengaluru.',
      signalFreq: `${AEGIS_EVENTS.length} Events`,
      latency: '240+ Hackers',
      sector: 'AEGIS EVENTS ARCHIVE',
      sections: [],
      archiveNotes: [
        'All flagship events take place in-person at Dayananda Sagar College of Engineering, Bengaluru.',
      ],
    },
  },
  {
    id: 'club-sandbox',
    slug: 'sandbox',
    toolName: 'USB Rubber Ducky',
    toolCode: 'MOD-04 // PAYLOAD',
    protocol: 'USB HID Injection',
    title: 'SANDBOX Hackathon',
    category: '24hr Hackathon',
    shortDescription:
      '₹65,000+ prize pool, 48+ projects, 240+ participants & winning builds.',
    sectionKind: 'sandbox',
    deviceType: 'rubber-ducky',
    destinationUrl: '/node/events/hackathon/sandbox',
    telemetryBadge: '₹65K+ · 240+ HACKERS',
    group: 'operations',
    specs: {
      interface: 'USB-A / USB-C HID',
      band: 'DuckyScript 3.0',
      status: '24HR SPRINT READY',
    },
    pageContent: {
      lead: 'Sandbox is AEGIS’s flagship 24-hour cybersecurity hackathon at DSCE Bengaluru—featuring SANDBOX V1.0 (March 2025) and SANDBOX V2.0 (7th & 8th March 2026).',
      signalFreq: '240+ Hackers',
      latency: '₹65,000+ Pool',
      sector: 'SANDBOX RECAP & V2.0',
      sections: [],
      archiveNotes: [
        'Devfolio overview available for both Sandbox V1.0 and Sandbox V2.0.',
      ],
    },
  },
  {
    id: 'club-glitchcraft',
    slug: 'glitchcraft',
    toolName: 'ChameleonUltra',
    toolCode: 'MOD-05 // GLITCHER',
    protocol: 'Fault & Signal Emulation',
    title: 'GlitchCraft 1.0 & 2.0',
    category: 'Tech & Cultural Fest',
    shortDescription:
      'Decode the glitch: Decipher Blitz, Escape Enigma, Lens & Lore, Auctions & Esports.',
    sectionKind: 'glitchcraft',
    deviceType: 'chameleon-glitcher',
    destinationUrl: '/node/ctf/glitchcraft',
    telemetryBadge: '7 MISSIONS · ₹10K+',
    group: 'operations',
    specs: {
      interface: 'Dual-Slot Emulator',
      band: 'BLE + HF/LF',
      status: '7 MISSIONS LIVE',
    },
    pageContent: {
      lead: 'GlitchCraft is our multi-disciplinary tech and creativity festival—combining CTF battles, campus escape rooms, storytelling, auctions, and esports.',
      signalFreq: '7 Missions',
      latency: '₹10,000+ Pool',
      sector: 'GLITCHCRAFT FESTIVAL',
      sections: [],
      archiveNotes: [
        'GlitchCraft 2.0 took place on 5th & 6th March, 2026 at DSCE Bangalore.',
      ],
    },
  },
  {
    id: 'club-ctf',
    slug: 'ctf-challenges',
    toolName: 'Bash Bunny Mk II',
    toolCode: 'MOD-06 // EXPLOIT',
    protocol: 'Multi-Vector CTF',
    title: 'CTFs & Decipher',
    category: 'Offensive & Defensive',
    shortDescription:
      'Cryptography, Web Exploitation, Forensics, Reverse Engineering & Rapid-Fire CTFs.',
    sectionKind: 'standard',
    deviceType: 'bash-bunny',
    destinationUrl: '/node/ctf-challenges',
    telemetryBadge: '3+ CTF ARENAS',
    group: 'operations',
    specs: {
      interface: 'Quad-Core Linux Stick',
      band: 'Crypto / Web / Pwn',
      status: 'FLAG CAPTURE',
    },
    pageContent: {
      lead: 'Capture The Flag competitions are the heartbeat of AEGIS—training students in practical problem solving under clock pressure.',
      signalFreq: '3+ CTFs',
      latency: '6–12 Hrs',
      sector: 'CTF & CYBER ARENA',
      sections: [
        {
          heading: 'Decipher & Decipher Blitz',
          metric: 'FLAGSHIP CTF',
          body: 'Rapid-fire cryptography, pattern analysis, and logic puzzles hosted by the Tech Team.',
        },
        {
          heading: 'AEGIS Internal CTF',
          metric: '4 DOMAINS',
          body: '6-hour hands-on contest covering Cryptography, Web Exploitation, Forensics, and Reverse Engineering for 2nd & 3rd year students.',
        },
      ],
      archiveNotes: [
        'Open to beginners and seasoned CTF players across DSCE and visiting colleges.',
      ],
    },
  },
  {
    id: 'club-achievements',
    slug: 'achievements',
    toolName: 'Ubertooth Vault',
    toolCode: 'MOD-07 // HONORS',
    protocol: 'Verified Podium Log',
    title: 'Achievements & Hall of Fame',
    category: 'Legacy & Wins',
    shortDescription:
      'SIH 2025 Winner, HackSky 3rd, Udaya 1.0, Code of Honour 2.0 & IEEE Wins.',
    sectionKind: 'achievements',
    deviceType: 'ubertooth-vault',
    destinationUrl: '/node/achievements',
    telemetryBadge: `${AEGIS_ACHIEVEMENTS.length} TITLES`,
    group: 'archive',
    specs: {
      interface: 'Signed Telemetry Log',
      band: 'SIH · Kaspersky · IEEE',
      status: 'VERIFIED WINS',
    },
    pageContent: {
      lead: 'National hackathon victories, inter-university championships, and cybersecurity awards earned by AEGIS members.',
      signalFreq: `${AEGIS_ACHIEVEMENTS.length} Titles`,
      latency: 'SIH + IEEE',
      sector: 'AEGIS HALL OF FAME',
      sections: [],
      archiveNotes: [
        'Includes national hackathon podiums and VTU/National sports medals.',
      ],
    },
  },
  {
    id: 'club-gallery',
    slug: 'gallery',
    toolName: 'ESP32-CAM Recon',
    toolCode: 'MOD-08 // OPTICAL',
    protocol: 'Visual Evidence Feed',
    title: 'Event Gallery',
    category: 'Captured Moments',
    shortDescription:
      'Photo archives from Sandbox 2025, Glitchcraft 2025, Internal CTF & Decipher.',
    sectionKind: 'gallery',
    deviceType: 'esp32-cam',
    destinationUrl: '/node/gallery',
    telemetryBadge: `${AEGIS_GALLERY_ALBUMS.length} ALBUMS · ${totalPhotos} FRAMES`,
    group: 'archive',
    specs: {
      interface: 'OV2640 Optical Feed',
      band: '2024–2025 Archive',
      status: '24+ FRAMES',
    },
    pageContent: {
      lead: 'Moments captured across our flagship hackathons, tech fests, and Capture The Flag battles.',
      signalFreq: `${AEGIS_GALLERY_ALBUMS.length} Albums`,
      latency: '2024–2025',
      sector: 'AEGIS PHOTO GALLERY',
      sections: [],
      archiveNotes: [
        'Filter by Sandbox 2025, Glitchcraft 2025, Internal CTF 2025, or Decipher 2024.',
      ],
    },
  },
  {
    id: 'club-faculty',
    slug: 'faculty',
    toolName: 'Bus Pirate v5',
    toolCode: 'MOD-09 // JTAG BUS',
    protocol: 'UART · I2C · SPI · JTAG',
    title: 'Faculty Convenors',
    category: 'Dept. of CSCY',
    shortDescription:
      'Department of CSE (Cyber Security) faculty mentors guiding AEGIS initiatives.',
    sectionKind: 'faculty',
    deviceType: 'bus-pirate',
    destinationUrl: '/node/faculty',
    telemetryBadge: '7 FACULTY MENTORS',
    group: 'archive',
    specs: {
      interface: 'RP2040 Debug Probe',
      band: 'Academic Advisory',
      status: 'LINKED',
    },
    pageContent: {
      lead: 'Faculty leadership from the Department of Computer Science & Engineering (Cyber Security) advising AEGIS events, research, and hackathons.',
      signalFreq: '7 Mentors',
      latency: 'DSCE CSCY',
      sector: 'FACULTY ADVISORY',
      sections: [],
      archiveNotes: [
        'Convenor: Dr. Mohammed Tajuddin · Co-Convenor: Dr. Deepthi VS · Event Coordinator: Dr. Rakshitha Kiran P.',
      ],
    },
  },
  {
    id: 'club-founders',
    slug: 'founders',
    toolName: 'Genesis Key FIDO2',
    toolCode: 'MOD-10 // ROOT KEY',
    protocol: 'FIDO2 / WebAuthn',
    title: 'Founder Leads & Alumni',
    category: '2024–25 Pioneers',
    shortDescription:
      'Founding student leadership & graduated alumni network of AEGIS.',
    sectionKind: 'standard',
    deviceType: 'genesis-key',
    destinationUrl: '/node/founders',
    telemetryBadge: '10 FOUNDER LEADS',
    group: 'archive',
    specs: {
      interface: 'NFC / USB-C Token',
      band: '2024–2025 Genesis',
      status: 'ROOT TRUSTED',
    },
    pageContent: {
      lead: 'The 2024–2025 founding student leads who launched AEGIS, Decipher, GlitchCraft, and SANDBOX—alongside our alumni mentors.',
      signalFreq: '10 Founder Leads',
      latency: '2024–2025',
      sector: 'FOUNDING LEADERSHIP',
      sections: [
        {
          heading: 'Club & Technical Leadership',
          metric: 'CORE LEADS',
          body: 'Kewal Dharamshi (Lead), Shreyas Reddy B (Co-Lead), Sahil Raj (Technical Lead), and R Aswin (Technical Co-Lead).',
        },
        {
          heading: 'Operations, Media & Cultural Founders',
          metric: '6 LEADS',
          body: 'Likitha Yogesh & Arantha Shreya (Operations), Shyam S Bharadwaj & Sanjit Kamath (Media), T Harika & Umme Aamina (Cultural).',
        },
      ],
      archiveNotes: [
        'View full profiles and LinkedIn/GitHub links inside the Members & Teams directory.',
      ],
    },
  },
  {
    id: 'club-location',
    slug: 'location',
    toolName: 'GPS Wardrive SDR',
    toolCode: 'MOD-11 // GEO-LOCK',
    protocol: '1575.42 MHz L1 GPS',
    title: 'Location & Campus HQ',
    category: 'DSCE Bengaluru',
    shortDescription:
      'Dayananda Sagar College of Engineering, Kumaraswamy Layout, Bengaluru.',
    sectionKind: 'location',
    deviceType: 'gps-sdr',
    destinationUrl: '/node/location',
    telemetryBadge: '12.9092° N, 77.5666° E',
    group: 'comms',
    specs: {
      interface: 'GNSS Active Antenna',
      band: 'Bengaluru-560111',
      status: '3D FIX LOCKED',
    },
    pageContent: {
      lead: 'Hosted by the Department of CSE (Cyber Security) at Dayananda Sagar College of Engineering, Shavige Malleshwara Hills, Kumaraswamy Layout, Bengaluru - 560111.',
      signalFreq: 'DSCE Campus',
      latency: 'NAAC A Grade',
      sector: 'CAMPUS LOCATION & MAP',
      sections: [],
      archiveNotes: [
        'Autonomous · VTU Belagavi · ISO 9001-2015 Certified Institution.',
      ],
    },
  },
  {
    id: 'club-contact',
    slug: 'contact',
    toolName: 'Meshtastic T-Beam',
    toolCode: 'MOD-12 // LORA COMMS',
    protocol: '868 / 915 MHz LoRa',
    title: 'Contact Us',
    category: 'Connect with AEGIS',
    shortDescription:
      'Official email, student coordinator phones, LinkedIn, Instagram & inquiry form.',
    sectionKind: 'contact',
    deviceType: 'meshtastic-lora',
    destinationUrl: '/node/contact',
    telemetryBadge: 'DIRECT UPLINK',
    group: 'comms',
    specs: {
      interface: 'Encrypted Mesh RX/TX',
      band: 'Email · Phone · Social',
      status: 'CHANNEL OPEN',
    },
    pageContent: {
      lead: 'Reach AEGIS student coordinators, faculty advisors, or official department channels at Dayananda Sagar College of Engineering.',
      signalFreq: '3 Coordinators',
      latency: 'Direct Reach',
      sector: 'CONTACT AEGIS',
      sections: [],
      archiveNotes: [
        'Official Email: aegis-cscyber@dayanandsagar.edu',
      ],
    },
  },
];

export const ALL_MODULES: ToolModuleConfig[] = [CORE_FLIPPER_MODULE, ...TOOL_MODULES];

/** Primary navigation entries; event details live under their parent pages. */
export const MAIN_MENU_MODULES = ALL_MODULES.filter(
  (module) => module.slug !== 'sandbox' && module.slug !== 'glitchcraft',
);

export function getModuleBySlug(slug: string | undefined): ToolModuleConfig | undefined {
  if (!slug) return undefined;
  return ALL_MODULES.find((m) => m.slug === slug);
}
