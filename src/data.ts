import { Project, Skill, Achievement, TimelineEvent } from './types';

export const PERSONAL_INFO = {
  fullName: 'Kavar Akshar',
  username: 'thatsakki',
  email: 'kavarakshar007@gmail.com',
  githubUrl: 'https://github.com/kavarakshar007-hp',
  linkedinUrl: 'https://linkedin.com/in/akshar-kavar',
  instagramUrl: 'https://instagram.com/thatsakki', // placeholder placeholder
  twitterUrl: 'https://twitter.com/thatsakki', // placeholder placeholder
  education: {
    degree: 'BE, Computer Science Engineering',
    year: '2nd Year',
    college: 'The Maharaja Sayajirao University of Baroda (MSU Baroda)',
    location: 'Vadodara, Gujarat',
  },
  bio: 'A forward-thinking Computer Science student and community builder who thrives on turning raw ideas into high-impact digital experiences. As the founder of CodeLab, I bridge the gap between engineering theory and practical execution, organizing flagship hackathons while writing clean, high-performance code. I believe in the philosophy of shipping fast, building with instinct, and leading teams to construct meaningful software.',
};

export const PROJECTS: Project[] = [
  {
    id: 'coderace-leaderboard',
    title: 'CodeRace Live Leaderboard',
    description: 'A high-performance dynamic leaderboard dashboard engineered to track student submissions, calculate points based on run-times, and render interactive visual standings in real-time during the CodeRace 2K26 event.',
    techStack: ['Python', 'SQL', 'HTML', 'CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/kavarakshar007-hp',
    liveUrl: 'https://github.com/kavarakshar007-hp',
    imageUrl: 'leaderboard'
  },
  {
    id: 'student-analytics',
    title: 'Student Performance Engine',
    description: 'An advanced terminal-style academic management and metric modeling utility utilizing solid Object-Oriented Programming (OOP) paradigms to evaluate grades, automate report generations, and predict student performance.',
    techStack: ['C++', 'Java', 'OOPs', 'File I/O'],
    githubUrl: 'https://github.com/kavarakshar007-hp',
    liveUrl: 'https://github.com/kavarakshar007-hp',
    imageUrl: 'analytics'
  },
  {
    id: 'cawach-dashboard',
    title: 'Cawach Security Monitor',
    description: 'A dark cyber-themed concepts and security portal mockup with glassmorphic stats widgets, designed in Bootstrap and custom styled with responsive layouts to showcase mock system vulnerabilities.',
    techStack: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    githubUrl: 'https://github.com/kavarakshar007-hp',
    imageUrl: 'security'
  },
  {
    id: 'portfolio-builder',
    title: 'Hacker Git-Portfolio Launcher',
    description: 'A sleek custom developer landing generator that interfaces directly with Git workflows and commits to generate offline portfolios directly inside terminal environments.',
    techStack: ['Python', 'Git', 'CSS', 'JSON Schema'],
    githubUrl: 'https://github.com/kavarakshar007-hp',
    liveUrl: 'https://github.com/kavarakshar007-hp',
    imageUrl: 'portfolio'
  }
];

export const SKILLS: Skill[] = [
  // Technical
  { name: 'C', level: 90, category: 'technical' },
  { name: 'C++', level: 95, category: 'technical' },
  { name: 'OOPs', level: 90, category: 'technical' },
  { name: 'Java', level: 80, category: 'technical' },
  { name: 'Python', level: 85, category: 'technical' },
  { name: 'HTML', level: 90, category: 'technical' },
  { name: 'CSS', level: 85, category: 'technical' },
  { name: 'Bootstrap', level: 88, category: 'technical' },
  { name: 'SQL', level: 78, category: 'technical' },
  { name: 'Git', level: 82, category: 'technical' },
  
  // Soft Skills
  { name: 'Event Management', level: 95, category: 'soft' },
  { name: 'Team Coordination', level: 92, category: 'soft' },
  { name: 'Public Speaking', level: 88, category: 'soft' },
  { name: 'Leadership', level: 94, category: 'soft' },
  { name: 'Problem Solving', level: 90, category: 'soft' },
  { name: 'Community Building', level: 96, category: 'soft' }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'codelab-founding',
    title: 'Founded CodeLab Club',
    subtitle: 'Founder & President',
    description: 'Established the premier coding-oriented development community at MSU Baroda. CodeLab acts as a dedicated incubator to guide first and second-year students in practical development, algorithmic problem solving, and project design.',
    date: '2025',
    tag: 'Community',
    details: [
      'Grew the club member base across computer science and other engineering departments.',
      'Organized weekly code-along sessions and algorithmic logic roundtables.',
      'Established a mentor network pairing senior developers with incoming freshmen.'
    ]
  },
  {
    id: 'coderace-2k26',
    title: 'CodeRace 2K26 Flagship Hackathon',
    subtitle: 'Chief Organizer & Coordinator',
    description: 'Successfully curated and ran CodeRace 2K26, a flagship coding competition tailored for freshman students. Coordinated sponsorships, technical infrastructure, problems, and logistical layouts.',
    date: '2026',
    tag: 'Flagship Event',
    details: [
      'Secured corporate sponsorship from Cawach Kendra.',
      'Drove exceptional participation with robust student turn-outs and community feedback.',
      'Engineered an auto-grading logic and local system dashboards for live scoreboard presentation.'
    ]
  },
  {
    id: 'event-coordination',
    title: 'University Event Operations',
    subtitle: 'Active Core Coordinator',
    description: 'Served as an active organizer and resource coordinator for campus technical symposia and cultural assemblies, managing inter-departmental operations and volunteer schedules.',
    date: '2025 - Present',
    tag: 'Leadership',
    details: [
      'Coordinated logistics and audio-visual setups for seminars welcoming expert speakers.',
      'Negotiated and managed resource allocations between college deans and student unions.',
      'Facilitated public presentations and served as the primary emcee for multiple ceremonies.'
    ]
  }
];

export const TIMELINE: TimelineEvent[] = [
  {
    id: 'join-msu',
    year: '2025',
    title: 'Entered MSU Baroda',
    subtitle: 'BE in Computer Science Engineering',
    description: 'Began academic studies at MSU Baroda, dedicating core effort to algorithmic fundamentals, structural programming in C, and Object Oriented paradigms.'
  },
  {
    id: 'found-codelab',
    year: '2025',
    title: 'Launched CodeLab Club',
    subtitle: 'Initiating Developer Culture',
    description: 'Identified a gap in hands-on student groups and founded CodeLab. Focused on cultivating open-source sharing, web technologies, and fast prototyping.'
  },
  {
    id: 'launch-coderace',
    year: '2026',
    title: 'Organized CodeRace 2K26',
    subtitle: 'Sponsored by Cawach Kendra',
    description: 'Led a dedicated crew of 15 organizers to launch CodeRace 2K26, delivering structured coding tracks, securing corporate backing, and earning high praise.'
  },
  {
    id: 'ongoing-expansion',
    year: '2026+',
    title: 'Scaling Systems & Frameworks',
    subtitle: 'Continuing the Engineering Journey',
    description: 'Expanding focus into backend architectures, database modeling, and polished interactive animations, preparing for future developer breakthroughs.'
  }
];
