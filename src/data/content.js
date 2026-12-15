export const EMAIL = "mhkasif97@gmail.com";

export const NAV = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const GITHUB = {
  user: "mhkasif",
  url: "https://github.com/mhkasif",
  // Shown until (or if) the live numbers from the GitHub API arrive.
  fallback: { repos: 62, stars: 33, since: 2017 },
};

export const ABOUT = {
  tagline: "Builder · Architect · Founder",
  statement:
    "I build products people love — from web apps to desktop tools to blockchain systems.",
  body: [
    "Full Stack Engineer with 7+ years of experience building production-grade applications since 2018. I architect scalable web platforms, craft cross-platform desktop apps, and ship products end-to-end — from concept to deployment.",
    "Obsessed with clean code, pixel-perfect UI, and performance that users can feel. I've built everything from MERN stack platforms and React Native mobile apps to Electron desktop tools and blockchain systems. I don't just write code — I solve problems, ship fast, and grow ideas into reality.",
  ],
  // Straight from the GitHub profile.
  facts: [
    { key: "Name", value: "Muhammad Haseeb Khan — MHK Asif" },
    { key: "Role", value: "MERN Developer · Solutions Architect · Open Source Founder" },
    { key: "Currently", value: "Software Engineer at Nybl. Building cross-platform desktop tools & exploring Blockchain + Three.js" },
    { key: "Interests", value: "Modern Web · 3D Interfaces · DeFi · Desktop Apps · Photography" },
    { key: "Open source", value: "Creator of DiskPilot. Merged contributions to React, Material UI and Gatsby" },
    { key: "Philosophy", value: "Ship fast. Learn always. Build things that matter." },
  ],
  stats: [
    { value: "7+", label: "Years shipping" },
    { value: "2018", label: "Building since" },
    { value: "3", label: "Platforms — web, mobile, desktop" },
  ],
};

export const EXPERIENCE = [
  {
    year: "2025",
    period: "2025 — Now",
    role: "Software Engineer",
    company: "Nybl",
  },
  {
    year: "2021",
    period: "2021 — 2025",
    role: "Software Engineer",
    company: "Mavaan LLC",
  },
  {
    year: "2019",
    period: "2019 — 2021",
    role: "MERN Developer",
    company: "Slectus",
  },
];

export const HOBBIES = [
  "Badminton",
  "Photography",
  "Table-Tennis",
  "Cricket",
  "Movies",
  "Songs",
];

export const SKILLS = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "React Native",
  "Express.js",
  "MongoDB",
  "Redux",
  "Electron",
  "Three.js",
  "GraphQL",
  "Firebase",
  "Supabase",
  "MySQL",
  "Solidity",
  "Docker",
  "GitHub Actions",
  "Tailwind CSS",
  "Material-UI",
  "Sass",
  "C#",
  "Git",
  "JavaScript",
  "HTML",
  "CSS",
];

export const SKILL_GROUPS = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Redux", "Three.js", "Tailwind CSS", "Material-UI", "Sass", "PWA"],
  },
  {
    title: "Backend & Databases",
    items: ["Node.js", "Express.js", "MongoDB", "MySQL", "GraphQL", "Firebase", "Supabase"],
  },
  { title: "Mobile & Desktop", items: ["React Native", "Electron", "C#", "WPF / .NET"] },
  { title: "Web3 & Tooling", items: ["Solidity", "Docker", "GitHub Actions", "Git", "Webpack"] },
];

export const PROJECTS = [
  {
    id: "diskpilot",
    title: "DiskPilot",
    kind: "Desktop app · Open source",
    description:
      "Free, open-source disk space analyzer for macOS, Windows and Linux. Scans millions of files in seconds, shows where your storage went with an interactive treemap, and lets you reclaim it on the spot — with zero tracking and zero telemetry.",
    note: "Founder & sole developer · MIT licensed · Universal macOS, Windows and Linux builds",
    tags: ["Electron", "React", "Node.js", "Cross-Platform"],
    liveUrl: "https://mhkasif.github.io/DiskPilot/",
    githubUrl: "https://github.com/mhkasif/DiskPilot",
    features: [
      "Squarified treemap with drill-down",
      "Byte-accurate sizes with hardlink deduplication",
      "Duplicate finder & junk sweeper",
      "Virtual scrolling for millions of rows",
      "Bulk delete to Trash, with cancel",
      "Keyboard-first, dark & light mode",
    ],
  },
  {
    id: "tajeer",
    title: "Tajeer Plus",
    kind: "Multi-tenant SaaS · Saudi Arabia",
    description:
      "Cloud SaaS that runs a car rental business in Saudi Arabia end to end: customers, fleet, contracts, inspections and a full accounting module. Integrated with government services (Tajeer, Absher, Tamm, Nafath, ZATCA) for full compliance, in English and Arabic with Hijri dates.",
    note: "Core engineer since 2025 · contracts, fleet, finance APIs and the government Tajeer integration",
    tags: ["Next.js 15", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Turborepo"],
    liveUrl: "https://tajeer-plus-web.vercel.app/",
    features: [
      "Contract lifecycle: wizard, extensions, closure, penalties",
      "Government Tajeer API & ZATCA e-invoicing",
      "Double-entry accounting: ledger, trial balance, VAT",
      "Multi-tenant, row-level security, granular roles",
      "Fleet, inspections with photos, Excel / PDF reports",
      "English / Arabic with Hijri calendar",
    ],
  },
  {
    id: "know",
    title: "Know.careers",
    kind: "EdTech platform",
    description:
      "Virtual career fair platform connecting 275+ colleges and universities with employers. Led the complete transformation from Angular to React, modernizing the entire frontend architecture for improved performance, scalability, and developer experience.",
    note: "Led the Angular → React migration",
    tags: ["React", "Angular Migration", "Virtual Events", "EdTech"],
    liveUrl: "https://know.careers",
    features: [
      "Virtual Career Fairs",
      "Student Portfolio Showcase",
      "Targeted Employer Outreach",
      "Angular to React Migration",
    ],
  },
  {
    id: "stound",
    title: "Stound",
    kind: "Mobile app · iOS & Android",
    device: "phone",
    description:
      "A property app that feels like a dating app: swipe through homes to buy or rent, save the ones you like, and chat with the owner without leaving the app. Anyone can post a listing with photos, location and detailed preferences.",
    note: "Built with React Native for both platforms from one codebase",
    tags: ["React Native", "Redux Toolkit", "Redux-Saga", "Firebase Auth"],
    githubUrl: "https://github.com/mhkasif/stound-app",
    features: [
      "Swipe deck to browse properties",
      "Post a listing with up to 10 photos",
      "Filters: price, rooms, type, location",
      "Favourites, ratings & notifications",
      "In-app chat with owners",
      "Sign in with Google, Apple or Facebook",
    ],
  },
  {
    id: "votechain",
    title: "VoteChain",
    kind: "Blockchain · Final-year project",
    description:
      "An e-voting system where every vote is a transaction on Ethereum. Voters are checked against their ID card and fingerprint before a smart contract records the vote, so the count is public and cannot be edited after the fact.",
    note: "Smart contract, API and Android client",
    tags: ["Solidity", "Web3.js", "Node.js", "MongoDB", "Android"],
    githubUrl: "https://github.com/mhkasif/vote-chain",
    features: [
      "Votes recorded by a smart contract",
      "ID card & fingerprint verification",
      "One person, one vote — enforced on-chain",
      "Live, tamper-proof vote count",
    ],
  },
];

// Merged pull requests in other people's projects (links go to the PRs).
export const OPEN_SOURCE = [
  {
    project: "React",
    note: "Merged into the React core repo — PR #19409",
    year: "2020",
    url: "https://github.com/react/react/pull/19409",
    featured: true,
  },
  {
    project: "Material UI",
    note: "Refactor in the Framer package — PR #21885",
    year: "2020",
    url: "https://github.com/mui/material-ui/pull/21885",
  },
  {
    project: "Gatsby",
    note: "Three docs improvements",
    year: "2020",
    url: "https://github.com/gatsbyjs/gatsby/pulls?q=is%3Apr+author%3Amhkasif+is%3Amerged",
  },
  {
    project: "prop-types",
    note: "Docs fix — PR #321",
    year: "2020",
    url: "https://github.com/meta/prop-types/pull/321",
  },
  {
    project: "Front End Interview Handbook",
    note: "Content fix — PR #262",
    year: "2020",
    url: "https://github.com/yangshun/front-end-interview-handbook/pull/262",
  },
  {
    project: "React docs in Urdu",
    note: "Translation — PR #20",
    year: "2021",
    url: "https://github.com/stale-reactjs-org-translations/ur.reactjs.org/pull/20",
  },
];

export const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mhkasif97/" },
  { label: "GitHub", href: "https://github.com/mhkasif" },
  { label: "Twitter", href: "https://twitter.com/mhkasif" },
  { label: "Instagram", href: "https://www.instagram.com/mhkasif/" },
  { label: "Facebook", href: "https://www.facebook.com/mhkasif97" },
];

export const RESUME = { href: "/resume.pdf", download: "MHK-Resume.pdf" };
