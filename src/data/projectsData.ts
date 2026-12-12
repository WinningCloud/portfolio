import type { ComponentType, CSSProperties } from "react";
import { Network, Search, Radio, Sparkles, MousePointerClick, AudioLines } from "lucide-react";
import {
  SiNextdotjs,
  SiTypescript,
  SiReact,
  SiThreedotjs,
  SiLangchain,
  SiNodedotjs,
  SiTailwindcss,
  SiGithub,
  SiFastapi,
  SiRedis,
  SiPython,
  SiKotlin,
  SiAndroid,
  SiJetpackcompose,
  SiEclipsemosquitto,
  SiSupabase,
  SiDatabricks,
  SiPostgresql,
  SiDocker,
  SiGrafana,
  SiPrometheus,
  SiScikitlearn,
  SiQdrant,
  SiGooglechrome,
  SiGradle,
  SiJunit5,
  SiCplusplus,
  SiApple,
  SiHomebrew,
  SiGnubash,
  SiExpress,
  SiMongodb,
  SiN8N,
  SiElevenlabs,
  SiDeepseek,
  SiSocketdotio,
  SiExpo,
  SiGooglegemini,
  SiVite,
} from "react-icons/si";

export type TechIcon = ComponentType<{ className?: string; style?: CSSProperties }>;
export type TechKey =
  | "next" | "ts" | "react" | "three" | "langchain" | "langgraph" | "rag"
  | "node" | "tailwind" | "github" | "fastapi" | "redis" | "python"
  | "kotlin" | "android" | "compose" | "mqtt" | "supabase" | "databricks"
  | "postgres" | "docker" | "grafana" | "prometheus" | "sklearn" | "qdrant"
  | "chrome" | "gradle" | "junit" | "playwright" | "websockets" | "llm"
  | "cpp" | "macos" | "homebrew" | "shell"
  | "express" | "mongodb" | "n8n" | "elevenlabs" | "deepseek" | "socketio"
  | "expo" | "gemini" | "vite" | "voice";

export type TechItem = TechKey | { label: string; tooltip?: string; };

/** "demo" is for work shown live to judges or a client that has no public link. */
export type ProjectStatus = "live" | "building" | "research" | "archived" | "demo";

export interface Project {
  slug: string;
  title: string;
  imageTitle: string;
  src: string;
  lightModeSrc?: string;
  description: string;
  tech: TechItem[];
  github: string;
  /** Omit when there is nothing working to link to. */
  live?: string;
  /**
   * A demo reel for the detail page, shown in place of `src`. It carries a
   * voice-over, so it is never autoplayed - `src` becomes its poster frame.
   */
  video?: string;
  status: ProjectStatus;
  starsText?: string;
  backgroundImage?: string;
  hasPin: boolean;
}

export const iconMap: Record<TechKey, TechIcon> = {
  next: SiNextdotjs, ts: SiTypescript, react: SiReact, three: SiThreedotjs,
  langchain: SiLangchain, langgraph: Network, rag: Search, node: SiNodedotjs,
  tailwind: SiTailwindcss, github: SiGithub, fastapi: SiFastapi, redis: SiRedis,
  python: SiPython, kotlin: SiKotlin, android: SiAndroid, compose: SiJetpackcompose,
  mqtt: SiEclipsemosquitto, supabase: SiSupabase, databricks: SiDatabricks,
  postgres: SiPostgresql, docker: SiDocker, grafana: SiGrafana, prometheus: SiPrometheus,
  sklearn: SiScikitlearn, qdrant: SiQdrant, chrome: SiGooglechrome, gradle: SiGradle,
  junit: SiJunit5, playwright: MousePointerClick, websockets: Radio, llm: Sparkles,
  cpp: SiCplusplus, macos: SiApple, homebrew: SiHomebrew, shell: SiGnubash,
  express: SiExpress, mongodb: SiMongodb, n8n: SiN8N, elevenlabs: SiElevenlabs,
  deepseek: SiDeepseek, socketio: SiSocketdotio, expo: SiExpo, gemini: SiGooglegemini,
  vite: SiVite, voice: AudioLines,
};

export const techNames: Record<TechKey, string> = {
  next: "Next.js", ts: "TypeScript", react: "React", three: "Three.js",
  langchain: "LangChain", langgraph: "LangGraph", rag: "RAG", node: "Node.js",
  tailwind: "Tailwind CSS", github: "GitHub API", fastapi: "FastAPI", redis: "Redis",
  python: "Python", kotlin: "Kotlin", android: "Android", compose: "Jetpack Compose",
  mqtt: "MQTT", supabase: "Supabase", databricks: "Databricks", postgres: "PostgreSQL",
  docker: "Docker", grafana: "Grafana", prometheus: "Prometheus", sklearn: "scikit-learn",
  qdrant: "Qdrant", chrome: "Chrome Extension", gradle: "Gradle", junit: "JUnit",
  playwright: "Playwright", websockets: "WebSockets", llm: "LLM",
  cpp: "C++", macos: "macOS", homebrew: "Homebrew", shell: "Shell",
  express: "Express.js", mongodb: "MongoDB", n8n: "n8n", elevenlabs: "ElevenLabs Agents",
  deepseek: "DeepSeek", socketio: "Socket.IO", expo: "React Native (Expo)", gemini: "Gemini API",
  vite: "Vite", voice: "Voice AI",
};

export const projectsData: Project[] = [
  {
    slug: "catch-the-con",
    title: "Catch the Con",
    imageTitle: "An AI voice host runs the scam. The room tries to spot it.",
    src: "/project-image/catch-the-con.webp",
    description:
      "A real-time multiplayer scam-awareness game, joined by QR code and run by an AI voice host. Agents tag the manipulation tactics - urgency, fear, authority - in the live call transcript. Consent first: fake OTPs only, fictional brands, and no stored recordings. 1st prize at the CresIgnite finals.",
    tech: ["react", "node", "express", "mongodb", "socketio", "elevenlabs", "n8n", "deepseek"],
    github: "",
    status: "demo",
    backgroundImage: "/hover-1.webp",
    hasPin: true,
  },
  {
    slug: "biotwin-live",
    title: "BioTwin Live",
    imageTitle: "Run the reactor. Trust the twin.",
    src: "/project-image/biotwin.webp",
    description:
      "A 3D multiplayer lab in the browser. Everyone runs the same bench-top bioreactor and its digital twin, steering pH, temperature and stirring to grow the most glowing protein from a starter culture of E. coli before the batch clock runs out. 1st prize at BioByte 2K26.",
    tech: ["ts", "three", "vite", "websockets"],
    github: "",
    live: "https://biotwin-live.vercel.app",
    status: "live",
    backgroundImage: "/hover-2.webp",
    hasPin: true,
  },
  {
    slug: "autonova",
    title: "AutoNova",
    imageTitle: "A team of agents that runs your social media.",
    src: "/project-image/autonova.webp",
    description:
      "Onboard a brand once and a 3-agent n8n pipeline researches, writes and publishes its content to Instagram, Facebook, LinkedIn and X. Demonstrated live at Project Expo 2026 with real campaigns for a local coffee shop, where it took 1st prize in the Agentic AI domain.",
    tech: ["n8n", "fastapi", "react", "mongodb", "llm"],
    github: "",
    status: "building",
    backgroundImage: "/hover-3.webp",
    hasPin: true,
  },
  {
    slug: "cisc-talent-bridge",
    title: "CISC Talent Bridge",
    imageTitle: "Student internships with verified startups.",
    src: "/project-image/talent-bridge.webp",
    description:
      "The institute's internship portal, linking students with verified startups from the CIIC incubator through separate student, startup and admin areas. Launched at BECREZ Carnival 2026 with the Crescent Innovation and Startup Club's core tech team.",
    tech: ["react", "node", "express", "mongodb"],
    github: "https://github.com/WinningCloud/Internship-portal-frontend",
    live: "https://ciic-portal.vercel.app",
    status: "live",
    backgroundImage: "/hover-4.webp",
    hasPin: true,
  },
  {
    slug: "researchpilot-ai",
    title: "ResearchPilot AI",
    imageTitle: "Talk to a research paper.",
    src: "/project-image/researchpilot.webp",
    description:
      "A multi-agent system that turns a static research paper into something you can talk to: summaries, side-by-side comparison of two papers, and novelty analysis. Built in 3 hours, 2nd place at the AI Buildathon.",
    tech: ["n8n", "fastapi", "react", "deepseek", "llm"],
    github: "",
    status: "demo",
    backgroundImage: "/hover-5.webp",
    hasPin: false,
  },
  {
    slug: "keyrush",
    title: "KeyRush",
    imageTitle: "Type like a machine.",
    src: "/project-image/keyrush.webp",
    description:
      "A typing trainer for developers that uses real code instead of prose, with snippets in Python, JavaScript, C++, Java, Go, Rust and more. Built and deployed in under 2 hours to win the Vibe-Coding Contest 2025.",
    tech: ["react", "vite", "three", "tailwind"],
    github: "https://github.com/WinningCloud/keyrush",
    live: "https://keyrush-pi.vercel.app",
    status: "live",
    backgroundImage: "/hover-6.webp",
    hasPin: false,
  },
  {
    slug: "mirage-ai",
    title: "Mirage AI",
    imageTitle: "See beyond the illusion.",
    src: "/project-image/mirage-ai.webp",
    description:
      "Deepfake and AI-generated image detection using 17 classical forensic and frequency-domain methods rather than a neural classifier, so every verdict comes with the signals behind it.",
    tech: ["python", "fastapi", "react", "three", "tailwind"],
    github: "https://github.com/WinningCloud/Mirage-AI-frontend",
    live: "https://mirage-ai-lemon.vercel.app",
    status: "live",
    backgroundImage: "/hover-7.webp",
    hasPin: false,
  },
  {
    slug: "pdf-to-quiz",
    title: "PDF to Quiz Generator",
    imageTitle: "Agents that write the quiz for you.",
    src: "/project-image/pdf-quiz.webp",
    description:
      "Upload a PDF and a chain of agents plans the topics, writes the questions, validates them and removes duplicates, with embeddings and vector search keeping every question grounded in the source.",
    tech: ["python", "fastapi", "langchain", "rag", "redis", "postgres"],
    github: "https://github.com/WinningCloud/PDF-to-Quiz-generator",
    status: "building",
    backgroundImage: "/hover-3.webp",
    hasPin: false,
  },
];
