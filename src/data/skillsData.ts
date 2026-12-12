import type { ElementType } from "react";
import { Bot, Cpu, Database, MonitorSmartphone, Network, Webhook, Workflow } from "lucide-react";
import {
  SiAndroid,
  SiAndroidstudio,
  SiC,
  SiCplusplus,
  SiCss,
  SiDeepseek,
  SiElevenlabs,
  SiExpo,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiN8N,
  SiNetlify,
  SiNodedotjs,
  SiOpenjdk,
  SiPostman,
  SiPython,
  SiReact,
  SiRender,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

export type Skill = { name: string; icon: ElementType };
export type SkillGroup = { group: string; skills: Skill[] };

/**
 * Grouped like the resume's Technical Skills section, so the two never tell a
 * different story. Items without a brand mark borrow a lucide glyph.
 */
export const skillGroups: SkillGroup[] = [
  {
    group: "Languages",
    skills: [
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Python", icon: SiPython },
      { name: "Java", icon: SiOpenjdk },
      { name: "C++", icon: SiCplusplus },
      { name: "C", icon: SiC },
      { name: "SQL", icon: Database },
    ],
  },
  {
    group: "Frontend & Mobile",
    skills: [
      { name: "React.js", icon: SiReact },
      { name: "React Native", icon: MonitorSmartphone },
      { name: "Expo", icon: SiExpo },
      { name: "Android", icon: SiAndroid },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
    ],
  },
  {
    group: "Backend & Databases",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "FastAPI", icon: SiFastapi },
      { name: "REST APIs", icon: Webhook },
      { name: "Socket.IO", icon: SiSocketdotio },
      { name: "MongoDB", icon: SiMongodb },
    ],
  },
  {
    group: "AI & Automation",
    skills: [
      { name: "n8n", icon: SiN8N },
      { name: "Multi-Agent Systems", icon: Network },
      { name: "Agentic Automation", icon: Workflow },
      { name: "LLM APIs", icon: Bot },
      { name: "Groq", icon: Cpu },
      { name: "DeepSeek", icon: SiDeepseek },
      { name: "ElevenLabs Agents", icon: SiElevenlabs },
    ],
  },
  {
    group: "Tools & Deployment",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman },
      { name: "Android Studio", icon: SiAndroidstudio },
      { name: "Vercel", icon: SiVercel },
      { name: "Render", icon: SiRender },
      { name: "Netlify", icon: SiNetlify },
    ],
  },
];
