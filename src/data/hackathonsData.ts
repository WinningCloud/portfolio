export type Hackathon = {
  id: string;
  event: string;
  organizer: string;
  placement: string;
  scale: string;
  dates: string;
  project: string;
  problem: string;
  built: string[];
  principle?: string;
  team?: string[];
  tech: string[];
  metrics: { label: string; value: string }[];
  links?: { label: string; href: string }[];
};

/** Newest first. The share card counts these, so add wins here and it follows. */
export const hackathonsData: Hackathon[] = [
  {
    id: "biobyte-2k26",
    event: "BioByte 2K26",
    organizer: "Crescent Technocrats Club, BSACIST",
    placement: "1st Prize",
    scale: "Track 2",
    dates: "Oct 2026",
    project: "BioTwin Live",
    problem:
      "Design a bench-top bioreactor that helps students understand how its chemical processes actually work.",
    built: [
      "A 3D multiplayer lab that runs in the browser, with a bioreactor and its live digital twin at the centre.",
      "Everyone plays the same reactor against the batch clock, aiming to grow the most glowing protein (GFP) from a starter culture of E. coli.",
      "Players calibrate the probes, then steer pH, temperature and stirring from a laptop or a phone.",
    ],
    principle:
      "I'm core CSE, not biology, so the first few days went into learning the reactions before building anything.",
    tech: ["TypeScript", "Three.js", "WebSockets", "Digital Twin"],
    metrics: [
      { label: "Placement", value: "1st" },
      { label: "Track", value: "2" },
      { label: "Format", value: "3D game" },
      { label: "Year", value: "2026" },
    ],
    links: [{ label: "Live demo", href: "https://biotwin-live.vercel.app" }],
  },
  {
    id: "cresignite-2026",
    event: "CresIgnite Finals 2026",
    organizer: "CSE Project Expo, BSACIST, sponsored by Enbott Technologies",
    placement: "1st Prize",
    scale: "Finals",
    dates: "Oct 2026",
    project: "Catch the Con",
    problem:
      "Warnings about cyber scams are easy to ignore. So instead of warning people, we ran one on them, live, in front of everyone.",
    built: [
      "A real-time multiplayer game, joined by QR code and run by an AI voice host.",
      "ElevenLabs voice agents wired into a Socket.IO event layer.",
      "n8n and DeepSeek agents that tag manipulation tactics - urgency, fear, authority - in the live call transcript.",
    ],
    principle: "Consent first: fake OTPs only, fictional brands, and no stored call recordings.",
    team: ["Abrarulhaq C", "Naveera Shaik"],
    tech: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "ElevenLabs Agents", "n8n", "DeepSeek"],
    metrics: [
      { label: "Placement", value: "1st" },
      { label: "Team Size", value: "3" },
      { label: "Joined By", value: "QR code" },
      { label: "Year", value: "2026" },
    ],
  },
  {
    id: "ai-buildathon-2026",
    event: "AI Buildathon 2026",
    organizer: "CSE Coding Club, BSACIST",
    placement: "2nd Place",
    scale: "3-hour build",
    dates: "2026",
    project: "ResearchPilot AI",
    problem:
      "Research papers are static. Getting an answer out of one means reading all of it, and comparing two means doing that twice.",
    built: [
      "Upload a paper and agents analyse it into a detailed, structured summary.",
      "Ask questions, summarise, compare two papers side by side, or run a novelty analysis on top of it.",
    ],
    principle:
      "Three hours is not enough to build something perfect. A clear idea and a working prototype can still take you surprisingly far.",
    team: ["Abrarulhaq C", "Parvez A"],
    tech: ["React", "FastAPI", "n8n", "DeepSeek", "Groq"],
    metrics: [
      { label: "Placement", value: "2nd" },
      { label: "Build Time", value: "3 hrs" },
      { label: "Team Size", value: "3" },
      { label: "Year", value: "2026" },
    ],
  },
  {
    id: "project-expo-2026",
    event: "Project Expo 2026",
    organizer: "BSA Crescent Institute, Agentic AI domain",
    placement: "1st Prize",
    scale: "Agentic AI domain",
    dates: "Apr 2026",
    project: "AutoNova",
    problem: "What if brands never had to think about posting content again?",
    built: [
      "A 3-agent n8n pipeline that researches, writes and publishes brand content to 4 platforms.",
      "An approval step, so nothing goes out until the brand says yes.",
      "A live demonstration that published real campaigns for a local coffee shop.",
    ],
    principle:
      "The goal was never to replace marketers. It was to remove the repetitive work around them.",
    team: ["Abrarulhaq C"],
    tech: ["FastAPI", "MongoDB", "React", "n8n", "Groq", "Social media APIs"],
    metrics: [
      { label: "Placement", value: "1st" },
      { label: "Agents", value: "3" },
      { label: "Platforms", value: "4" },
      { label: "Team Size", value: "2" },
    ],
  },
  {
    id: "vibe-coding-2025",
    event: "Vibe-Coding Contest 2025",
    organizer: "Speed-build contest",
    placement: "1st Prize",
    scale: "Under 2 hours",
    dates: "2025",
    project: "KeyRush",
    problem: "Typing tests make you type prose. Developers type brackets.",
    built: [
      "A typing trainer built on real code snippets in nine languages and frameworks.",
      "Built and deployed in under 2 hours.",
    ],
    tech: ["React", "Vite", "Three.js", "Tailwind CSS"],
    metrics: [
      { label: "Placement", value: "1st" },
      { label: "Build Time", value: "< 2 hrs" },
      { label: "Status", value: "Live" },
      { label: "Year", value: "2025" },
    ],
    links: [
      { label: "Live demo", href: "https://keyrush-pi.vercel.app" },
      { label: "Repository", href: "https://github.com/WinningCloud/keyrush" },
    ],
  },
  {
    id: "anti-ragging-2025",
    event: "Anti-Ragging Hackathon 2025",
    organizer: "Campus safety hackathon",
    placement: "Best Innovation",
    scale: "Award",
    dates: "2025",
    project: "CresBeacon",
    problem:
      "Students facing ragging often stay quiet, because reporting it feels riskier than putting up with it.",
    built: [
      "A combined hardware and software system for campus safety.",
      "A mobile app with a support chatbot that helps students report incidents anonymously and get calm, practical guidance.",
    ],
    tech: ["React Native", "Expo", "TypeScript", "Gemini API"],
    metrics: [
      { label: "Award", value: "Innovation" },
      { label: "System", value: "HW + SW" },
      { label: "Platform", value: "Mobile" },
      { label: "Year", value: "2025" },
    ],
    links: [{ label: "Repository", href: "https://github.com/WinningCloud/cresBeacon" }],
  },
];
