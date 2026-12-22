import { assetUrl } from '../utils/assetUrl';

export interface AegisMember {
  id: number;
  name: string;
  position: string;
  role: 'Faculty' | 'Founder Leads' | 'Student';
  team?: 'Tech' | 'Operations' | 'Media' | 'Cultural';
  year?: '2nd' | '3rd' | '4th' | 'Alumni';
  imageUrl?: string;
  imagePosition?: string;
  bio?: string;
  socialLinks?: {
    linkedin?: string;
    github?: string;
    email?: string;
    instagram?: string;
  };
}

export interface AegisEvent {
  id: number;
  title: string;
  type: string;
  duration: string;
  mode: string;
  date: string;
  status: 'upcoming' | 'completed';
  location: string;
  eligibility: string;
  thumbnail: string;
  fallbackThumbnail?: string;
  fallbackLightBg?: boolean;
  description: string;
  missionId: string;
  focusAreas: string[];
  ctaLink?: string;
}

export interface AegisAchievement {
  id: string;
  title: string;
  subtitle: string;
  rank: string;
  date: string;
  description: string;
  members: string[];
  image: string;
  imagePosition?: string;
}

export interface AegisGalleryAlbum {
  id: string;
  name: string;
  photos: string[];
}

export const AEGIS_ABOUT = {
  badge: 'AEGIS // OFFICIAL CYBER SECURITY CLUB · DSCE',
  title: 'AEGIS — Where Curiosity Meets Action',
  lead: 'AEGIS is the official Cyber Security Club of the Department of Computer Science & Engineering (Cyber Security) at Dayananda Sagar College of Engineering, Bengaluru. We build, break, defend, and repeat.',
  missionParagraphs: [
    'What defines Aegis is execution. We show up, we compete, and we deliver.',
    "We believe real learning doesn't happen in isolation or through theory alone. Instead, it happens by building, breaking, and competing. Through hackathons, CTFs, and hands-on challenges, we push ourselves to think deeper, move faster, and perform under pressure.",
    'At Aegis, problems are meant to be solved, not observed. We collaborate, experiment, fail, iterate, and return stronger—turning curiosity into capability and capability into results.',
  ],
  stats: [
    { label: 'Core Roster', value: '50+ Members' },
    { label: 'Flagship Events', value: '6+ Editions' },
    { label: 'Sandbox V1.0', value: '240+ Hackers' },
    { label: 'Department', value: 'CSE (Cyber Security)' },
  ],
  pillars: [
    {
      heading: '// WHO WE ARE',
      metric: 'DSCE CSCY',
      body: 'Founded within the Department of CSE (Cyber Security) at DSCE, uniting Faculty Mentors, Founder Leads, and four student squads across Tech, Operations, Media, and Cultural.',
    },
    {
      heading: '// EXECUTION & CTFs',
      metric: 'BUILD & BREAK',
      body: 'From 24-hour international hackathons like SANDBOX V1.0 & V2.0 to GlitchCraft 2.0 and Decipher CTFs, teams tackle Web Security, Cryptography, Forensics, and Reverse Engineering.',
    },
    {
      heading: '// PROVEN RESULTS',
      metric: 'NATIONAL WINS',
      body: 'Home to Smart India Hackathon 2025 winners (Team Dedsec), IEEE Hyderabad Cybersecurity winners, Kaspersky HackSky podium finishers, and Code of Honour 2.0 champions.',
    },
  ],
  founded: 'DAYANANDA SAGAR COLLEGE OF ENGINEERING · BENGALURU',
} as const;

export const AEGIS_MEMBERS: AegisMember[] = [
  // Faculty
  {
    id: 201,
    name: 'Dr. Mohammed Tajuddin',
    position: 'Professor & Head, CSCY & Convenor Aegis Club',
    role: 'Faculty',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769964042/uploads/ghudgafp9zmmadtyjx82.jpg',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/dr-mohammed-tajuddin-14666883/' },
  },
  {
    id: 202,
    name: 'Dr. Deepthi VS',
    position: 'Assistant Professor, CSCY & Co-Convenor Aegis Club',
    role: 'Faculty',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769964175/uploads/nincxkvtaofgehzckd7b.jpg',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/dr-deepthi-vs-224a5199/' },
  },
  {
    id: 205,
    name: 'Dr. Rakshitha Kiran P',
    position: 'Assistant Professor, CSCY & Event Co-Ordinator',
    role: 'Faculty',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769964839/uploads/mrv60nlxqgvpbqp6u4f0.jpg',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/dr-rakshitha-kiran-b41979a3/' },
  },
  {
    id: 206,
    name: 'Dr. Pallavi Bindagi',
    position: 'Assistant Professor, CSCY',
    role: 'Faculty',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1770363188/uploads/gta8l52teotgccjcirjt.jpg',
  },
  {
    id: 203,
    name: 'Padmavathi S',
    position: 'Assistant Professor, CSCY',
    role: 'Faculty',
    imageUrl: 'https://res.cloudinary.com/deu1pbsug/image/upload/v1771091863/WhatsApp_Image_2026-02-13_at_9.36.20_PM_mjce1v.jpg',
  },
  {
    id: 204,
    name: 'Shresta Mangala L',
    position: 'Assistant Professor, CSCY',
    role: 'Faculty',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769965232/uploads/rw7wggvimeyudl50xxnr.jpg',
  },
  {
    id: 207,
    name: 'Nida Afreen Rizvi',
    position: 'Assistant Professor, CSCY',
    role: 'Faculty',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769965454/uploads/aqdotq9xpvayzixabwzp.jpg',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/nida-afreen-rizvi-245112181/' },
  },

  // Founder Leads (2024-2025)
  {
    id: 100,
    name: 'Kewal Dharamshi',
    position: 'Lead (2024-2025)',
    role: 'Founder Leads',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/deu1pbsug/image/upload/v1771164643/b054639e-4191-4ca2-8d8d-4564b9408b82_peakyk.jpg',
    bio: 'Founding Club Lead driving Aegis initiatives, partnerships, and flagship competitions.',
  },
  {
    id: 101,
    name: 'Shreyas Reddy B',
    position: 'Co-Lead (2024-2025)',
    role: 'Founder Leads',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769533680/aegis/Tech/4th/shreyas.jpg',
    bio: 'Life, although it may only be an accumulation of anguish, is dear to me, and I will defend it.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/shreyasreddyb', email: 'shreyasreddyb@gmail.com' },
  },
  {
    id: 312,
    name: 'Sahil Raj',
    position: 'Technical Lead (2024-2025)',
    role: 'Founder Leads',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1770363573/uploads/whsqx3sbpesi76odv5pr.jpg',
    bio: 'Building security tooling, web platforms, and CTF infrastructure.',
    socialLinks: { github: 'https://github.com/sahil-raj', email: 'sahilrajaaru@gmail.com' },
  },
  {
    id: 302,
    name: 'R Aswin',
    position: 'Technical Co-Lead (2024-2025)',
    role: 'Founder Leads',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769533739/aegis/Tech/4th/ashwin.webp',
    bio: 'In pursuit of odyssey and craft. Smart India Hackathon 2025 Winner.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/r-aswin242004', github: 'https://github.com/Aswinr24', email: 'aswinr242004@gmail.com' },
  },
  {
    id: 29,
    name: 'Likitha Yogesh',
    position: 'Operations Lead (2024-2025)',
    role: 'Founder Leads',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769534365/aegis/Operations/4th/likitha.webp',
    bio: 'Passionate about driving innovation, building strong teams, and turning ideas into impactful outcomes.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/likitha-yogesh-b61b25261', github: 'https://github.com/LikithaYogesh', email: 'likithayogesh17@gmail.com' },
  },
  {
    id: 3000,
    name: 'Arantha Shreya',
    position: 'Operations Co-Lead (2024-2025)',
    role: 'Founder Leads',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1770363321/uploads/br6xwgzzeslv1k17gsfy.jpg',
    socialLinks: { email: 'aranthashreya@gmail.com' },
  },
  {
    id: 14,
    name: 'Shyam S Bharadwaj',
    position: 'Media Lead (2024-2025)',
    role: 'Founder Leads',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769534808/aegis/Media/4th/shyam.webp',
    bio: 'Passionate cybersecurity & CS enthusiast, photographer, and visual storyteller.',
    socialLinks: { email: 'mailshyamsb@gmail.com' },
  },
  {
    id: 15,
    name: 'Sanjit Kamath',
    position: 'Media Co-Lead (2024-2025)',
    role: 'Founder Leads',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/deu1pbsug/image/upload/v1771091864/WhatsApp_Image_2026-02-13_at_9.36.20_PM_1_ib17ue.jpg',
    bio: 'Coding enthusiast with a knack for creative event production.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/sanjitkamath', github: 'https://github.com/SanjitKamath' },
  },
  {
    id: 1,
    name: 'T Harika',
    position: 'Cultural Lead (2024-2025)',
    role: 'Founder Leads',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769535645/aegis/Cultural/4th/harika.webp',
    bio: 'Creative learner blending storytelling, innovation, and community culture.',
    socialLinks: { email: 'hharikat@gmail.com' },
  },
  {
    id: 2,
    name: 'UMME AAMINA',
    position: 'Cultural Co-Lead (2024-2025)',
    role: 'Founder Leads',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/deu1pbsug/image/upload/v1771091875/Aamina.jpg_vsfy0u.jpg',
    bio: 'Co-lead of the Cultural Team bringing energy and stage presence to Aegis.',
    socialLinks: { email: 'ummeaamina19@gmail.com' },
  },

  // Tech Team
  {
    id: 12,
    name: 'Keshav Lath',
    position: 'Tech Lead',
    role: 'Student',
    team: 'Tech',
    year: '3rd',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769288576/aegis/Tech/2nd/keshav.webp',
    bio: 'Cooking... Winner at Udaya 1.0 & Code of Honour 2.0 Hackathons.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/keshav-lath/', github: 'https://github.com/Klath123', email: 'keshav.lath11@gmail.com' },
  },
  {
    id: 11,
    name: 'Devansh Pateriya',
    position: 'Tech Co-Lead',
    role: 'Student',
    team: 'Tech',
    year: '3rd',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769287436/aegis/Tech/2nd/devansh.webp',
    bio: '> CONTROL IS AN ILLUSION. $ whoami > you will find out.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/devansh-pateriya-631481325', github: 'https://github.com/dvshpat', email: 'pateriyadevansh74@gmail.com' },
  },
  {
    id: 316,
    name: 'Samarth BC',
    position: 'Lead (2025-2026)',
    role: 'Student',
    team: 'Tech',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769285384/aegis/Tech/2nd/samarth_bc.webp',
    bio: 'Waiting for AGI to take over.... IEEE Hyderabad & HackSky winner.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/samarthbc', github: 'https://github.com/samarthbc', email: 'samarthbellam@gmail.com' },
  },
  {
    id: 332,
    name: 'Z35Tyyyy (Kanishk Singh)',
    position: 'Co-Lead (2025-2026)',
    role: 'Student',
    team: 'Tech',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769534092/aegis/Tech/4th/kanoshk.webp',
    bio: '~$ whoami | root@aegis Unauthorized escalation detected.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/kanishk-singh-a097a2117/', github: 'https://github.com/Z35Tyyyy', email: 'kanishksingh778@gmail.com' },
  },
  {
    id: 5,
    name: 'Karan Jain',
    position: 'Member',
    role: 'Student',
    team: 'Tech',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769286415/aegis/Tech/3rd/karanjain.webp',
    bio: 'Life is short, break the "production". HackSky 3rd place finisher.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/karan-jain-2a36001b0', github: 'https://github.com/karan2527', email: 'karanjain2023@gmail.com' },
  },
  {
    id: 4,
    name: 'Hardik Agarwal',
    position: 'Member',
    role: 'Student',
    team: 'Tech',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769286196/aegis/Tech/3rd/hardik.webp',
    bio: 'Security systems builder and backend contributor.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/hardik-agarwal18', github: 'https://www.github.com/hardik-agarwal18', email: 'work18.hk19@gmail.com' },
  },
  {
    id: 8,
    name: 'Eshwar Sai',
    position: 'Member',
    role: 'Student',
    team: 'Tech',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769287140/aegis/Tech/3rd/eshwar_sai.webp',
    bio: 'Curious, reliable, and detail-oriented, with experience in cloud and Linux environments.',
    socialLinks: { linkedin: 'https://linkedin.com/in/eshwar-sai-39860529b', github: 'https://github.com/Eshwarsai-07', email: 'eshwarsaireddy07@gmail.com' },
  },
  {
    id: 13,
    name: 'Navaneethan R',
    position: 'Member',
    role: 'Student',
    team: 'Tech',
    year: '3rd',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769288693/aegis/Tech/2nd/navneethan.jpg',
    bio: 'I like building practical stuff and solving problems by actually trying things out.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/navaneethan-r-756130301', email: 'Rnavaneethn@gmail.com' },
  },
  {
    id: 16,
    name: 'Vinay NM',
    position: 'Member',
    role: 'Student',
    team: 'Tech',
    year: '3rd',
    imageUrl: assetUrl('/assets/club/members/vinay_madival.png'),
    bio: 'Cybersecurity Enthusiast • Exploring Emerging Tech.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/vinay-madival-ab9059320', github: 'https://github.com/VINAYMADIVAL', email: 'vinay1234madival@gmail.com' },
  },
  {
    id: 303,
    name: 'H Sanjay',
    position: 'Alumni',
    role: 'Student',
    team: 'Tech',
    year: 'Alumni',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769533837/aegis/Tech/4th/sanjay.webp',
    bio: 'Backend developer, open source contributor & Smart India Hackathon 2025 Winner.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/sanjay-h-6bat49/', github: 'https://github.com/sanjayh-2022', email: 'sanjaybolt9.58@gmail.com' },
  },
  {
    id: 304,
    name: 'Riya Sinha',
    position: 'Alumni',
    role: 'Student',
    team: 'Tech',
    year: 'Alumni',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769533915/aegis/Tech/4th/riya.webp',
    bio: 'Cybersecurity developer & club alumni.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/sinhariya', github: 'https://github.com/sinha-riya', email: 'riyasinha.ds@gmail.com' },
  },

  // Operations Team
  {
    id: 34,
    name: 'Yatish Balu',
    position: 'Operations Lead',
    role: 'Student',
    team: 'Operations',
    year: '3rd',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769291011/aegis/Operations/2nd/yatish.webp',
    bio: 'Collaborating across squads and keeping Aegis events running seamlessly.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/yatishbalu', email: 'Yatishb1980@gmail.com' },
  },
  {
    id: 31,
    name: 'Sahas',
    position: 'Operations Co-Lead',
    role: 'Student',
    team: 'Operations',
    year: '3rd',
    imageUrl: 'https://res.cloudinary.com/cidglltf/image/upload/v1789159467/IMG-20260328-WA0033_-_Mangal_murti_mishra.jpg',
    bio: 'Smooth operator.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/sahastranshu-mishra-b48342351', email: 'sahastranshu2305@gmail.com' },
  },
  {
    id: 23,
    name: 'Lochan Arun',
    position: 'Operations Lead (2025-2026)',
    role: 'Student',
    team: 'Operations',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769289586/aegis/Operations/2nd/lochan.webp',
    bio: 'Student Coordinator for Aegis Club & flagship GlitchCraft events.',
    socialLinks: { github: 'https://github.com/lochanshetty', email: 'alochan97@gmail.com' },
  },
  {
    id: 21,
    name: 'Dhruthi G P',
    position: 'Operations Co-Lead (2025-2026)',
    role: 'Student',
    team: 'Operations',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769289719/aegis/Operations/3rd/dhruti.webp',
    bio: 'Student Coordinator & IEEE Hyderabad Cybersecurity Hackathon Winner.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/dhruthi-g-prashanth-b599a82a1/', github: 'https://www.github.com/WizardWatt', email: 'dhruthi1027@gmail.com' },
  },
  {
    id: 22,
    name: 'Harshal Mandliya',
    position: 'Member',
    role: 'Student',
    team: 'Operations',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769290144/aegis/Operations/3rd/harshal.webp',
    bio: 'Cybersecurity-focused engineering student specializing in Java, Spring Boot, and backend systems.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/harshal-mandliya-9aaa54282', github: 'https://github.com/harshalmandliya', email: 'harshalmandliya3@gmail.com' },
  },

  // Media Team
  {
    id: 47,
    name: 'Shrestha Chandra',
    position: 'Media Lead',
    role: 'Student',
    team: 'Media',
    year: '3rd',
    imageUrl: 'https://res.cloudinary.com/deu1pbsug/image/upload/v1789154016/shreshta_poga9b.jpg',
    bio: 'Trust the Smooth Operation in making the simply lovely edit.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/shrestha-chandra-787452311/', email: 'shrstha.2005@gmail.com' },
  },
  {
    id: 5001,
    name: 'Adarsh Nipun',
    position: 'Media Co-Lead',
    role: 'Student',
    team: 'Media',
    year: '3rd',
    imageUrl: 'https://res.cloudinary.com/deu1pbsug/image/upload/v1789154016/nipun_dh4zkc.jpg',
    bio: 'Creative media and web developer across Aegis showcases.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/nipun-adarsh-3a384838/', github: 'https://github.com/NipunAdarsh' },
  },
  {
    id: 43,
    name: 'Nikita Kulshreshtha',
    position: 'Media Lead (2025-2026)',
    role: 'Student',
    team: 'Media',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769291549/aegis/Media/3rd/nikita.webp',
    bio: 'Multimedia Designer, Cybersecurity Enthusiast & IEEE Hyderabad Hackathon Winner.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/nikita-kulshreshtha-', github: 'https://github.com/Nikita-Kulshrestha', email: 'kulnikita20@gmail.com' },
  },
  {
    id: 39,
    name: 'Afraz Ahmed',
    position: 'Media Co-Lead (2025-2026)',
    role: 'Student',
    team: 'Media',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769291281/aegis/Media/3rd/arfra.webp',
    bio: 'Energetic media storyteller connecting the community across flagship events.',
    socialLinks: { linkedin: 'https://www.linkedin.com/in/afraz-ahmed-8821172a2/', email: 'afrazahmed058@gmail.com' },
  },

  // Cultural Team
  {
    id: 57,
    name: 'Sourajit Sengupta',
    position: 'Cultural Lead',
    role: 'Student',
    team: 'Cultural',
    year: '3rd',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769293176/aegis/Cultural/2nd/sourajit.webp',
    bio: 'Leading cultural programming and stage energy across club fests.',
    socialLinks: { github: 'https://github.com/Sourajit1120', email: 'sourajitsengupta1@gmail.com' },
  },
  {
    id: 55,
    name: 'Manyu Simha Ravi',
    position: 'Cultural Lead (2025-2026)',
    role: 'Student',
    team: 'Cultural',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769535570/aegis/Cultural/3rd/manyu.jpg',
    bio: 'Into music, travel, and hacking (the ethical kind)!',
    socialLinks: { email: 'msr74007@gmail.com', linkedin: 'https://www.linkedin.com/in/manyu-simha-ravi-543742327/' },
  },
  {
    id: 58,
    name: 'Srushti Hugar',
    position: 'Cultural Co-Lead (2025-2026)',
    role: 'Student',
    team: 'Cultural',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769292601/aegis/Media/3rd/shrushti.webp',
    bio: 'Co-Lead organizing cultural battles and creative tracks at GlitchCraft.',
    socialLinks: { email: 'hugarsrushti@gmail.com' },
  },
  {
    id: 53,
    name: 'Bhoomi Prabhu',
    position: 'Member',
    role: 'Student',
    team: 'Cultural',
    year: '4th',
    imageUrl: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769292815/aegis/Cultural/3rd/bhoomi.webp',
    bio: 'Cyber security student and cultural club member passionate about tech & music.',
    socialLinks: { email: 'bhoomiprabhu82@gmail.com', github: 'https://github.com/bhoomiprabhu' },
  },
];

export const AEGIS_EVENTS: AegisEvent[] = [
  {
    id: 1,
    title: 'Glitchcraft 2.0',
    type: 'TECH FEST',
    duration: '12 hours',
    mode: 'IN-PERSON',
    date: '5th & 6th March, 2026',
    status: 'completed',
    location: 'Dayananda Sagar College of Engineering, Bangalore',
    eligibility: 'Open to students worldwide · Completed Archive',
    thumbnail: 'https://res.cloudinary.com/dbe8rhiyq/image/upload/v1771049745/Gc26_vcl7db.jpg',
    fallbackThumbnail: assetUrl('/assets/club/events/glitchcraft.png'),
    description:
      'Glitchcraft — Decode the glitch. Defend the future. Featured Decipher Blitz, Valorant Battle, BGMI Last Squad Standing, Escape the Enigma, Lens & Lore, Pitch Pe Paisa, and Popcorn Panic.',
    missionId: 'GLITCHCRAFT-002',
    focusAreas: ['Cryptography', 'Pattern Analysis', 'Logic Puzzles', 'Reverse Thinking'],
  },
  {
    id: 2,
    title: 'SANDBOX V2.0',
    type: 'CYBER SECURITY HACKATHON',
    duration: '24 hours',
    mode: 'IN-PERSON',
    date: '7th & 8th March, 2026',
    status: 'completed',
    location: 'Dayananda Sagar College of Engineering, Bangalore',
    eligibility: 'International 24hr Hackathon · Completed Archive',
    thumbnail: 'https://res.cloudinary.com/dbe8rhiyq/image/upload/v1771050995/Sandboxv2.0_f9wigw.jpg',
    fallbackThumbnail: assetUrl('/assets/club/events/sandbox.png'),
    fallbackLightBg: true,
    description:
      'The second edition of AEGIS’s 24-hour international cybersecurity hackathon at DSCE. Student teams built working defense and offensive tooling prototypes and pitched live to judges.',
    missionId: 'RECURZIVE-V3',
    ctaLink: 'https://aegis-sandbox-v.devfolio.co/overview',
    focusAreas: ['Web Security', 'Networking', 'System Hardening', 'Hackathon'],
  },
  {
    id: 3,
    title: 'SANDBOX V1.0',
    type: 'CYBER SECURITY HACKATHON',
    duration: '24 hours',
    mode: 'IN-PERSON',
    date: '1st March, 2025',
    status: 'completed',
    location: 'Dayananda Sagar College of Engineering, Bangalore',
    eligibility: '48+ Projects · 240+ Participants · ₹65,000+ Prize Pool',
    thumbnail: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769334592/13/part_2/img_5045.webp',
    fallbackThumbnail: assetUrl('/assets/club/events/event-1.png'),
    description:
      'Inaugural 24-hour cybersecurity hackathon bringing student builders together at DSCE. Winning projects included MalBox (DedSec), Binary Betrayal (GrenckDevs), and Sentinel (RecycleWin).',
    missionId: 'RECURZIVE-V2',
    ctaLink: 'https://aegis-sandbox.devfolio.co/overview',
    focusAreas: ['Web Security', 'Networking', 'System Hardening', '48+ Projects'],
  },
  {
    id: 4,
    title: 'Glitchcraft',
    type: 'TECH FEST',
    duration: '12 hours',
    mode: 'IN-PERSON',
    date: '27th February, 2025',
    status: 'completed',
    location: 'Dayananda Sagar College of Engineering, Bangalore',
    eligibility: '50+ Teams · 6 Events · ₹10,000+ Prize Pool',
    thumbnail: assetUrl('/assets/club/events/glitchcraft.png'),
    fallbackThumbnail: assetUrl('/assets/club/events/event-3.jpg'),
    description:
      'A dynamic multi-disciplinary festival bridging academic excellence, CTFs, gaming, and creative arts.',
    missionId: 'GLITCHCRAFT-001',
    focusAreas: ['Decipher Blitz', 'Escape the Enigma', 'Hack-A-Note', 'Reelity Show'],
  },
  {
    id: 5,
    title: 'AEGIS Internal CTF',
    type: 'CAPTURE THE FLAG',
    duration: '6 hours',
    mode: 'IN-PERSON',
    date: '18th September, 2024',
    status: 'completed',
    location: 'Dayananda Sagar College of Engineering, Bangalore',
    eligibility: '2nd and 3rd year engineering students',
    thumbnail:
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769350431/internal/part_1/7687d504-2a05-4545-ad4b-6445536680f7.webp',
    fallbackThumbnail: assetUrl('/assets/club/events/event-3.jpg'),
    description:
      'Internal CTF challenging students across cryptography, web exploitation, forensics, and reverse engineering.',
    missionId: 'AEGIS-CTF-2024',
    focusAreas: ['Cryptography', 'Web Exploitation', 'Forensics', 'Reverse Engineering'],
  },
  {
    id: 6,
    title: 'Decipher',
    type: 'CAPTURE THE FLAG',
    duration: '8 hours',
    mode: 'IN-PERSON',
    date: '10th July, 2024',
    status: 'completed',
    location: 'Dayananda Sagar College of Engineering, Bangalore',
    eligibility: 'Open to all students',
    thumbnail: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769352096/aegis/events/decipher.jpg',
    fallbackThumbnail: assetUrl('/assets/club/events/event-1.png'),
    description:
      'Hosted by the Department of CSE (Cyber Security) — Capture The Flag challenges testing wits, ciphers, and rapid problem solving.',
    missionId: 'DECIPHER-CTF-2024',
    focusAreas: ['CTF Challenges', 'Brain Teasers', 'Problem Solving', 'Cyber Security'],
  },
];

export const AEGIS_SANDBOX_WINNERS = [
  {
    rank: '1st Place · Winner',
    project: 'MalBox',
    team: 'Team DedSec',
    detail: 'AI-powered malware sandbox for safe execution, classification, and threat detection.',
  },
  {
    rank: '2nd Place',
    project: 'Binary Betrayal',
    team: 'Team GrenckDevs',
    detail: 'Interactive 3D game teaching ethical hacking through real-world scenarios.',
  },
  {
    rank: '3rd Place',
    project: 'Sentinel',
    team: 'Team RecycleWin',
    detail: 'Developer-first ecosystem for writing vulnerability-free, secure-by-default code.',
  },
] as const;

export const AEGIS_GLITCHCRAFT_MISSIONS = [
  {
    title: 'Decipher Blitz',
    category: 'Cybersecurity',
    prize: '₹1,500 Pool',
    desc: 'Standard CTF & Rapid-Fire Challenge testing cryptography, web security, and speed.',
    coordinators: 'Devansh Pateriya · Keshav Lath',
  },
  {
    title: 'Escape the Enigma',
    category: 'Mystery',
    prize: '₹1,500 Pool',
    desc: 'Immersive campus escape room packed with clever puzzles, hidden clues, and logic locks.',
    coordinators: 'Lochan Arun',
  },
  {
    title: 'Lens & Lore',
    category: 'Media',
    prize: '₹1,500 Pool',
    desc: 'Capture the unseen narratives of DSCE campus within 2 hours via photo sequence or short film.',
    coordinators: 'Shrestha Chandra · Teja K',
  },
  {
    title: 'Valorant Battle',
    category: 'Esports',
    prize: '₹1,500 Pool',
    desc: 'Tactical 5v5 FPS clash testing map control, coordination, and clutch play.',
    coordinators: 'Dhruthi · Abhinav',
  },
  {
    title: 'Last Squad Standing (BGMI)',
    category: 'Esports',
    prize: '₹1,500 Pool',
    desc: 'Uncompromising squad survival tournament across escalating battle zones.',
    coordinators: 'Kanishk Singh · Lochan Arun',
  },
  {
    title: 'Pitch Pe Paisa & Popcorn Panic',
    category: 'Auction & Quiz',
    prize: '₹1,500 Pool each',
    desc: 'IPL-style live virtual player bidding war and fast-paced cinema trivia showdown.',
    coordinators: 'Manyu · Srushti · Poojitha · Pragathi',
  },
] as const;

export const AEGIS_ACHIEVEMENTS: AegisAchievement[] = [
  {
    id: '01',
    title: 'Smart India Hackathon 2025',
    subtitle: 'Hackathon',
    rank: 'Winner',
    date: '2025',
    description: 'Won the Smart India Hackathon 2025 as part of Team Dedsec.',
    members: ['R Aswin', 'Ritisha Bhattacharjee', 'Shreyas Reddy B', 'H Sanjay'],
    image: assetUrl('/assets/club/achivmembers/sih.JPG'),
    imagePosition: 'center 38%',
  },
  {
    id: '02',
    title: 'HackSky: Pan India Hackathon',
    subtitle: 'Hackathon · Kaspersky',
    rank: '3rd Place',
    date: '2025',
    description: 'Won 3rd place at HackSky: Pan India Hackathon (48hr) organized by Kaspersky at MIT Bengaluru.',
    members: ['Karan Jain', 'Samarth B C', 'Saqlain Ahmed'],
    image: assetUrl('/assets/club/achivmembers/karn1.jpeg'),
    imagePosition: 'center 48%',
  },
  {
    id: '03',
    title: 'Udaya 1.0 Hackathon',
    subtitle: 'Hackathon · DSCE',
    rank: '1st Position',
    date: 'Sep 27, 2025',
    description: 'Secured 1st position in the AI-first campus digitization track at Udaya 1.0 Hackathon hosted by CSD, DSCE Bangalore.',
    members: ['Devansh Pateriya', 'Keshav Lath', 'Shubham Verma', 'Tanmay Srivastava'],
    image: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1770023483/uploads/d5k2swdbkvgsgpm2o7lx.jpg',
    imagePosition: 'center 32%',
  },
  {
    id: '04',
    title: 'Code of Honour 2.0',
    subtitle: '30hr Hackathon · PES University',
    rank: '1st Place',
    date: 'Oct 12, 2025',
    description: 'Advanced from a competitive CTF qualifier into the Top 37 and Top 10 finals to clinch 1st Place at PES University.',
    members: ['Devansh Pateriya', 'Keshav Lath', 'Shubham Verma', 'Tanmay Srivastava'],
    image: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769366839/aegis/events/achieveent.jpg',
    imagePosition: 'center 32%',
  },
  {
    id: '05',
    title: 'IEEE Hyderabad Cybersecurity Hackathon',
    subtitle: 'Hackathon · AIRS Track',
    rank: 'Winner',
    date: '2024',
    description: 'Winner of the AIRS (Automated Incident Response System) track at IEEE Hyderabad Cybersecurity Hackathon 2024.',
    members: ['Samarth BC', 'Nikita K', 'Dhruti GP', 'Nikhita T'],
    image: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1770023577/uploads/rzybdg95hv7ildtqqwhg.jpg',
    imagePosition: 'center 32%',
  },
  {
    id: '06',
    title: 'Annual Sports Meet (100m Athletics)',
    subtitle: 'Athletics · DSCE',
    rank: '3rd Place',
    date: '2025',
    description: 'Secured 3rd place in the 100-meter Athletics Event during the Annual Sports Day organized by DSCE.',
    members: ['Dhanya A R'],
    image: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769367075/aegis/events/achievement.jpg',
    imagePosition: 'center 25%',
  },
  {
    id: '07',
    title: 'National & State Level Fencing Championships',
    subtitle: 'Sports · VTU & Karnataka',
    rank: 'Silver & Bronze',
    date: '2024–2025',
    description: "Won Silver & Bronze medals in senior women's foil; represented VTU at All India Inter University Fencing (Top 10) & Karnataka at 31st Junior Nationals (Top 16).",
    members: ['Letitia Gilbert'],
    image: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769367165/aegis/events/achiev.jpg',
    imagePosition: 'center 25%',
  },
];

export const AEGIS_GALLERY_ALBUMS: AegisGalleryAlbum[] = [
  {
    id: 'sandbox',
    name: 'Sandbox 2025',
    photos: [
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769334592/13/part_2/img_5045.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769334595/13/part_2/img_5051.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769334601/13/part_2/img_5071.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769334607/13/part_2/img_5074.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769334612/13/part_2/img_5078.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769334674/13/part_2/img_5127.webp',
    ],
  },
  {
    id: 'glitchcraft',
    name: 'Glitchcraft 2025',
    photos: [
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769334195/13/part_1/b6f701fe-c302-48ac-a0d5-2f3b68ab3e33.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769334231/13/part_1/img_1232.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769334294/13/part_1/img_1242.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769334325/13/part_1/img_4841.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769334517/13/part_1/img_4940.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769334556/13/part_1/img_4994.webp',
    ],
  },
  {
    id: 'internal_ctf',
    name: 'Internal CTF 2025',
    photos: [
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769350363/internal/part_1/0be4b591-692c-4464-b19f-3b2a241cded6.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769350426/internal/part_1/118b6fab-d76e-4a7c-ac32-7a062ade8315.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769350431/internal/part_1/7687d504-2a05-4545-ad4b-6445536680f7.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769350435/internal/part_1/9970ed98-7daf-45b2-a511-e71f7059d53c.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769350440/internal/part_1/aec6c96a-8a61-4ca9-a118-2793709f5d4a.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769350446/internal/part_1/c8dbbd5f-b09a-4002-910b-e70ed3755b95.webp',
    ],
  },
  {
    id: 'decipher',
    name: 'Decipher 2024',
    photos: [
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769351388/decipher/part_1/449861862_1423503301697475_962577956326255330_n.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769351390/decipher/part_1/450350799_291026380762216_7144603823522665318_n.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769351393/decipher/part_1/450354015_900440028790383_3667514531210248596_n.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769351396/decipher/part_1/450483164_1703233770420030_5538688039029738938_n.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769351400/decipher/part_1/450498320_1616932015755097_6386575195115765050_n.webp',
      'https://res.cloudinary.com/dyiohvauq/image/upload/v1769351402/decipher/part_1/450507270_502833992314711_8852561992663941288_n.webp',
    ],
  },
];

export const AEGIS_LOCATION = {
  institution: 'Dayananda Sagar College of Engineering (DSCE)',
  department: 'Department of CSE (Cyber Security)',
  accreditation: "Accredited by NAAC with 'A' Grade · Autonomous · VTU Belagavi · ISO 9001-2015 Certified",
  address: 'Shavige Malleshwara Hills, Kumaraswamy Layout, Bengaluru - 560111',
  coordinates: '12.9092° N, 77.5666° E',
  mapUrl: 'https://maps.app.goo.gl/gaDFj5JwREW7jxNL7',
  facultyCoordinator: 'Dr. Deepthi V S (Asst. Professor, CSE - Cyber Security)',
  studentCoordinators: ['Lochan A', 'Dhruthi G P', 'Samarth B C'],
  venueImages: [
    assetUrl('/assets/club/events/sandbox-venue.png'),
    assetUrl('/assets/club/events/event-1.png'),
    assetUrl('/assets/club/events/event-2.png'),
  ],
} as const;

export const AEGIS_CONTACT = {
  email: 'aegis-cscyber@dayanandsagar.edu',
  facultyCoordinator: 'Dr. Deepthi V S — Asst. Professor, CSE (Cyber Security)',
  studentCoordinators: ['Lochan A', 'Dhruthi G P', 'Samarth B C'],
  phones: [
    { name: 'Kewal Dharamshi', number: '+91 99804 70040' },
    { name: 'Likitha Yogesh', number: '+91 91416 44822' },
    { name: 'Sahil Raj', number: '+91 91138 31425' },
  ],
  socials: [
    {
      label: 'AEGIS Club LinkedIn',
      url: 'https://www.linkedin.com/company/aegis-cs-cyber-dsce/',
    },
    {
      label: 'Department LinkedIn',
      url: 'https://www.linkedin.com/in/department-of-cse-cyber-security-714ba4389/',
    },
    {
      label: 'Instagram (@dsce_cscy)',
      url: 'https://www.instagram.com/dsce_cscy',
    },
  ],
} as const;

export const AEGIS_OPTION2_COPY = {
  name: 'AEGIS',
  location: 'DSCE · Bengaluru',
  tagline: 'WHERE CURIOSITY MEETS ACTION',
  mission:
    'We believe real learning doesn’t happen in isolation or through theory alone. Through hackathons, CTFs, and hands-on security challenges, we build, break, and perform under pressure.',
  vision:
    'At AEGIS, problems are meant to be solved, not observed — turning curiosity into real engineering capability across defensive systems, cryptography, hardware, and AI security.',
} as const;

export const AEGIS_ACTIVITIES = [
  {
    title: 'Learn together',
    description:
      'Bring a laptop and a question. In a peer workshop, we work through a security puzzle and compare how each person approached it.',
    tag: 'Workshops / Study groups',
    image: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769350426/internal/part_1/118b6fab-d76e-4a7c-ac32-7a062ade8315.webp',
    fallbackImage: assetUrl('/assets/club/events/event-1.png'),
  },
  {
    title: 'Find the flag',
    description:
      'A hidden clue, a ticking clock and a team to think with. Decipher and our internal Capture the Flag put students to the test.',
    tag: 'Cryptography / Forensics / Web',
    image: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769350431/internal/part_1/7687d504-2a05-4545-ad4b-6445536680f7.webp',
    fallbackImage: assetUrl('/assets/club/events/event-3.jpg'),
  },
  {
    title: 'Build overnight',
    description:
      'At Sandbox, teams spend 24 hours turning a security problem into a working demo. The last step is explaining it to the judges.',
    tag: 'Hackathons / Projects',
    image: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769334592/13/part_2/img_5045.webp',
    fallbackImage: assetUrl('/assets/club/events/event-2.png'),
  },
  {
    title: 'Bring the campus in',
    description:
      'A competition needs more than code. Members design posters, host games, cover the action and welcome new faces at Glitchcraft.',
    tag: 'Community / Media / Culture',
    image: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769334195/13/part_1/b6f701fe-c302-48ac-a0d5-2f3b68ab3e33.webp',
    fallbackImage: assetUrl('/assets/club/events/glitchcraft.png'),
  },
] as const;

export const AEGIS_DOMAINS = [
  {
    id: 'Tech',
    name: 'Tech',
    description: 'Develop challenges, build tools and guide teammates through technical workshops.',
    image: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769334601/13/part_2/img_5071.webp',
    fallbackImage: assetUrl('/assets/club/events/event-1.png'),
  },
  {
    id: 'Operations',
    name: 'Operations',
    description: 'Plan venues, coordinate schedules and keep a hackathon running through the night.',
    image: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769334612/13/part_2/img_5078.webp',
    fallbackImage: assetUrl('/assets/club/events/sandbox-venue.png'),
  },
  {
    id: 'Media',
    name: 'Media',
    description: 'Photograph the action and turn the work of our members into stories for the campus.',
    image: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769334231/13/part_1/img_1232.webp',
    fallbackImage: assetUrl('/assets/club/events/event-3.jpg'),
  },
  {
    id: 'Cultural',
    name: 'Cultural',
    description: 'Host activities and give students a first way into the community through games and events.',
    image: 'https://res.cloudinary.com/dyiohvauq/image/upload/v1769334517/13/part_1/img_4940.webp',
    fallbackImage: assetUrl('/assets/club/events/glitchcraft.png'),
  },
] as const;

export const AEGIS_FEATURED_PROJECTS = [
  {
    title: 'MalBox',
    team: 'DedSec',
    rank: 'Winner',
    description:
      'An isolated environment where analysts can observe suspicious software and classify threats using AI.',
    stack: ['AI classification', 'Sandboxing', 'Threat detection'],
  },
  {
    title: 'Binary Betrayal',
    team: 'GrenckDevs',
    rank: 'Second place',
    description:
      'A 3D learning game that puts players in realistic situations to practice ethical decision-making in cybersecurity.',
    stack: ['3D graphics', 'Game logic', 'Simulation'],
  },
  {
    title: 'Sentinel',
    team: 'RecycleWin',
    rank: 'Third place',
    description:
      'A developer toolkit for finding security problems while writing software and adopting safer defaults.',
    stack: ['Developer tools', 'Secure coding', 'Code review'],
  },
] as const;
