// All editable personal copy and curated metadata lives here.
// Public project metadata comes live from /api/repos (GitHub REST API),
// with English overrides below taking precedence for consistency.

export const profile = {
  name: "Eduardo Alves",
  role: "Back-end Developer",
  location: "Recife, PE, Brazil",
  githubUsername: "eduualvesss",
  githubUrl: "https://github.com/eduualvesss",
  email: "alvesnunescarloseduardo@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/eduualvesss/",
};

// Repo names (case-insensitive) to hide from the project index, on top
// of the profile README repo which is always excluded.
export const excludedRepos = ["portifolio"];

export const hero = {
  eyebrow: "SYSTEMS & BACK-END ENGINEERING // RECIFE, BR",
  headline: "I build the parts of a product nobody else sees.",
  subhead:
    "Systems Analysis and Development student and back-end developer based in Recife, Brazil. I spend most of my time building APIs, data models, and Linux/Wayland system tooling — and the rest taking hardware apart to see how it fails.",
};

export const heroBadges = [
  "Java",
  "Spring Boot",
  "Node.js",
  "TypeScript",
  "Rust",
  "PostgreSQL",
  "C / C++",
];

export const specSheet = [
  { label: "Focus", value: "Back-end APIs & Linux systems" },
  { label: "Toolkit", value: "Java, Spring Boot, Node.js, TypeScript, Rust, C/C++, PostgreSQL" },
  { label: "Studying", value: "ADS (Systems Analysis & Development), FICR" },
  { label: "Environment", value: "CachyOS · KDE Plasma 6 Wayland" },
  { label: "Also into", value: "Hardware diagnostics, X99 BIOS tuning" },
];

export const about = {
  heading: "Background",
  paragraphs: [
    "Most of what I build starts from a real, specific problem rather than a blank page. During a technical residency at Porto Digital's Embarque Digital innovation lab, that meant mapping how people actually used a product before touching its UX, then untangling the back-end rules underneath it. Outside of code, the same instinct shows up: I have diagnosed a fault on a smart TV's board down to the likely component, reverse-engineered a mechanical keyboard's PCB after four keys stopped registering, and benchmarked and stabilized a secondhand server processor running outside its original spec.",
    "That approach carries into the projects above. The oldest is a point-of-sale system for a small market, written in plain C, with a homemade binary encryption layer because I decided the register data deserved better than a text file. The newest is a Node.js and PostgreSQL HR system for Porto Digital, where I ended up as engineering manager for the back end almost by accident, JWT auth, hashed passwords and all.",
    "Outside of code, I dial in long-fermentation pizza dough, tune X99 server hardware under CachyOS Wayland, and build low-level telemetry tools that tell me exactly how hard my own machine is working.",
  ],
  hardwareTitle: "OFF-CODE & HARDWARE",
  hardwareSpecs: [
    { label: "Desktop", value: "Xeon E5-2670 v3 (12C/24T) · Huananzhi X99-QD4 BIOS Mod" },
    { label: "GPU & RAM", value: "NVIDIA GTX 1060 6GB · 16 GB DDR4" },
    { label: "OS", value: "CachyOS (Arch) · KDE Plasma 6 Wayland" },
    { label: "Past Residency", value: "Porto Digital · FarolHUB" },
  ],
};

export const projectsSection = {
  heading: "Projects",
  description:
    "Public repositories are pulled live from the GitHub API (curated via stars); private residency work such as FarolHUB is documented here without exposing source code.",
  emptyState: "No repositories matched the current filters.",
  staleState: "GitHub did not respond in time. Showing the most recent cached snapshot.",
  errorState: "GitHub did not respond in time and no cached data is available right now. Please retry shortly.",
  retryLabel: "RETRY",
};

// Closed-source or proprietary residency projects shown in the index
// without exposing any source code repository URL.
export const privateProjects = [
  {
    id: "private-farolhub",
    name: "FarolHUB",
    isPrivate: true,
    statusLabel: "CLOSED SOURCE",
    description:
      "HR management platform developed during a technical residency at Porto Digital. Responsible for the back-end architecture: Node.js/Express REST API, PostgreSQL on Neon, JWT authentication, bcrypt password hashing, role-based access control, and audit logging.",
    language: "Node.js",
    topics: ["nodejs", "express", "postgresql", "jwt", "porto-digital", "closed-source"],
    accessLabel: "Closed source",
    contextLabel: "Porto Digital",
    updatedAt: "2026-11-17T03:04:23Z",
    inlineReadme: `# FarolHUB — Closed-Source HR Platform (Porto Digital)

Proprietary HR management platform built during a technical residency at **Porto Digital**, where I led the back-end architecture and implementation.

## Back-end Architecture

- **Runtime & API:** \`Node.js\` + \`Express\` REST API
- **Database:** \`PostgreSQL\` hosted on \`Neon\`
- **Security:** Stateless \`JWT\` authentication, \`bcrypt\` password hashing, account approval workflows, and role-based permissions
- **Traceability:** Structured \`audit log\` tracking sensitive HR and administrative operations

## Covered Product Domains

- **Authentication & Onboarding:** Login, registration requests, password recovery, and admin account approval
- **People Management:** Employee directory, individual records, org chart, and document attachments
- **HR Routines & Benefits:** Vacation scheduling, medical certificates/INSS, ASO health tracking, health plan, transit, and Pluxee benefits
- **Governance & Analytics:** Cost centers, turnover indicators, management workflows, reports, and system audit logs

> **Repository access:** This project's production codebase is private/proprietary and is intentionally omitted from public source links.`,
  },
];

// Curated English descriptions and topic tags for public GitHub repositories.
// Override descriptions take precedence over GitHub metadata so the index stays
// consistently written in English.
export const projectOverrides = {
  "nvpanel-rs": {
    description:
      "Open-source native Wayland NVIDIA GPU control panel written in Rust. Covers GPU tuning, custom fan curves, EDID display modes with 15-second rollback, per-game profiles, D-Bus daemon, CLI, and iced GUI.",
    topics: ["rust", "wayland", "nvidia", "linux", "dbus", "iced"],
  },
  achou: {
    description:
      "Deal aggregation and curation platform (Achô) built with Java, Spring Boot, SQL Server, and a web storefront integrated with affiliate feeds.",
    topics: ["java", "spring-boot", "sql-server", "rest-api", "vercel"],
  },
  performancereader: {
    description:
      "Client-side Minecraft Fabric mod that logs machine performance (FPS, TPS, CPU, GPU, RAM, temperature, and voltage) through a .NET LibreHardwareMonitor subprocess with OSHI fallback, exporting .txt and CSV diagnostics with automated issue detection.",
    topics: ["java", "minecraft-fabric", "dotnet", "telemetry", "gradle"],
  },
  fragboost: {
    description:
      "Multi-launcher game optimizer for Windows — self-elevating PowerShell GUI, per-game tweak library (Valorant, CS2, GTA V, Minecraft, Roblox, Warframe, DayZ + custom), CPU/RAM tools, and automatic registry backup & restore.",
    topics: ["powershell", "winforms", "windows-optimization", "registry-backup"],
  },
  studium: {
    description:
      "Browser-based study notes web app organized by subjects and files. Saves locally, exports to .txt and .rtf, and commits notes directly to a GitHub repository via personal access token. Built with vanilla HTML, CSS, and JavaScript.",
    topics: ["javascript", "html-css", "github-api", "local-storage"],
  },
  "projeto-mercadinho": {
    description:
      "Small-market management and point-of-sale system written in plain C. Features customer records, expiration-tracked inventory, and multi-payment checkout receipts persisted to binary files with daily logs and snapshots.",
    topics: ["c", "binary-io", "pos-system", "inventory"],
  },
  "projeto-codefromscratch": {
    description:
      "C++ programming-logic learning project built from scratch that generates a personalized study schedule based on the user's stated preferences.",
    topics: ["cpp", "programming-logic", "study-planner"],
  },
};

export const contact = {
  heading: "Contact",
  description:
    "The fastest way to reach me is by email. I also read anything sent through GitHub.",
};

export const footer = {
  note: "React · Express · GitHub REST API",
};
