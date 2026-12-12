import type { CSSProperties } from "react";

/**
 * Every colour used on icons, chips and badges, as [light theme, dark theme].
 * Brand colours where the brand has one. Marks that are officially black or
 * white (GitHub, Vercel, Expo...) use that brand's accent so they stay visible
 * in both themes.
 *
 * Used with the `tint-*` classes in globals.css. Only the music chips use it
 * for now; the rest of the site keeps the template's monochrome look.
 */
const COLORS: Record<string, [string, string]> = {
  // languages
  "javascript": ["#ca9a04", "#f7df1e"],
  "typescript": ["#3178c6", "#4f9be8"],
  "python": ["#3776ab", "#ffd43b"],
  "java": ["#e76f00", "#f89820"],
  "c++": ["#00599c", "#5c9fe0"],
  "c": ["#5c6bc0", "#a8b9cc"],
  "sql": ["#0f80aa", "#38bdf8"],

  // frontend and mobile
  "react": ["#149eca", "#61dafb"],
  "react.js": ["#149eca", "#61dafb"],
  "react native": ["#149eca", "#61dafb"],
  "react native (expo)": ["#4630eb", "#9d8cff"],
  "expo": ["#4630eb", "#9d8cff"],
  "android": ["#2ea86a", "#3ddc84"],
  "tailwind css": ["#0891b2", "#38bdf8"],
  "html5": ["#e34f26", "#ff6a3d"],
  "css3": ["#1572b6", "#42a5f5"],
  "vite": ["#7c4dff", "#a78bfa"],
  "three.js": ["#e11d74", "#ff6ab0"],
  "next.js": ["#0070f3", "#52a8ff"],

  // backend
  "node.js": ["#417e38", "#6cc24a"],
  "express": ["#d97706", "#fbbf24"],
  "express.js": ["#d97706", "#fbbf24"],
  "fastapi": ["#009688", "#2dd4bf"],
  "rest apis": ["#db2777", "#f472b6"],
  "socket.io": ["#0d9f7a", "#25c2a0"],
  "websockets": ["#ea580c", "#fb923c"],
  "mongodb": ["#3f9142", "#4fd05a"],
  "postgresql": ["#336791", "#6ba4d8"],
  "redis": ["#d82c20", "#ff5a4f"],

  // ai and automation
  "n8n": ["#ea4b71", "#ff6d8f"],
  "multi-agent systems": ["#7c3aed", "#a78bfa"],
  "agentic automation": ["#c026d3", "#e879f9"],
  "llm apis": ["#0d9488", "#2dd4bf"],
  "llm": ["#0d9488", "#2dd4bf"],
  "groq": ["#f55036", "#ff7a63"],
  "deepseek": ["#4d6bfe", "#7c93ff"],
  "elevenlabs agents": ["#e0531f", "#ff9a5c"],
  "gemini api": ["#4285f4", "#8ab4ff"],
  "langchain": ["#1c7c64", "#4ade80"],
  "rag": ["#0891b2", "#22d3ee"],

  // tools
  "git": ["#f05032", "#ff7657"],
  "github": ["#8250df", "#a371f7"],
  "postman": ["#ff6c37", "#ff8f66"],
  "android studio": ["#2ea86a", "#3ddc84"],
  "vercel": ["#0070f3", "#52a8ff"],
  "render": ["#8a05ff", "#b366ff"],
  "netlify": ["#0e9488", "#32e6e2"],

  // social buttons
  "twitter": ["#1d9bf0", "#1d9bf0"],
  "linkedin": ["#0a66c2", "#4a9cf0"],
  "leetcode": ["#e8890c", "#ffa116"],
  "resume": ["#dc2626", "#f87171"],
  "coffee": ["#d39e00", "#ffdd00"],
  "email": ["#059669", "#34d399"],

  // leetcode difficulty
  "easy": ["#00a896", "#00c9b1"],
  "medium": ["#e0a100", "#ffc01e"],
  "hard": ["#ef2d4e", "#ff375f"],

  // awards and working arrangement
  "1st prize": ["#b7791f", "#facc15"],
  "2nd place": ["#0369a1", "#7dd3fc"],
  "best innovation": ["#7c3aed", "#c4b5fd"],
  "remote": ["#047857", "#34d399"],
  "hybrid": ["#b45309", "#fbbf24"],
  "on-site": ["#1d4ed8", "#60a5fa"],
};

/** For anything without its own entry: the same name always gets the same colour. */
const FALLBACK: [string, string][] = [
  ["#2563eb", "#60a5fa"],
  ["#7c3aed", "#a78bfa"],
  ["#db2777", "#f472b6"],
  ["#dc2626", "#f87171"],
  ["#d97706", "#fbbf24"],
  ["#059669", "#34d399"],
  ["#0891b2", "#22d3ee"],
  ["#4f46e5", "#818cf8"],
];

export function tint(name: string): CSSProperties {
  const key = name.trim().toLowerCase();
  let hash = 0;
  for (const char of key) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  const [light, dark] = COLORS[key] ?? FALLBACK[hash % FALLBACK.length];
  return { "--c": light, "--c-dark": dark } as CSSProperties;
}
