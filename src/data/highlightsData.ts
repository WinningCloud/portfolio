export type Highlight = {
  id: string;
  title: string;
  badge: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageFit?: "cover" | "contain";
  cardWidth?: number;
  link?: string;
};

/**
 * The "coming soon" cards stand in for event photos. Drop the real photo into
 * /public/highlights under a new filename and point `image` at it. A 4:3 photo
 * fits both the homepage strip and the archive without cropping the sides. Add `link`
 * to open the LinkedIn post announcing it.
 */
export const highlightsData: Highlight[] = [
  {
    id: "biobyte-2k26",
    title: "1st prize at BioByte 2K26 with BioTwin Live, a 3D bioreactor game",
    badge: "BioByte 2K26",
    image: "/highlights/biobyte-winners.webp",
    imageWidth: 1280,
    imageHeight: 533,
    imageFit: "cover",
    cardWidth: 420,
    link: "https://biotwin-live.vercel.app",
  },
  {
    id: "cresignite-2026",
    title: "1st prize at the CresIgnite finals with Catch the Con",
    badge: "CresIgnite 2026",
    image: "/highlights/cresignite.webp",
    imageWidth: 1000,
    imageHeight: 750,
    imageFit: "cover",
    cardWidth: 300,
  },
  {
    id: "project-expo-2026",
    title: "1st prize in the Agentic AI domain at Project Expo 2026",
    badge: "Project Expo",
    image: "/highlights/project-expo.webp",
    imageWidth: 1000,
    imageHeight: 750,
    imageFit: "cover",
    cardWidth: 300,
  },
  {
    id: "talent-bridge-launch",
    title: "CISC Talent Bridge inaugurated at BECREZ Carnival '26",
    badge: "Launch",
    image: "/highlights/talent-bridge.webp",
    imageWidth: 1000,
    imageHeight: 750,
    imageFit: "cover",
    cardWidth: 300,
    link: "https://ciic-portal.vercel.app",
  },
  {
    id: "ai-buildathon-2026",
    title: "2nd place at the AI Buildathon, with an agentic system built in 3 hours",
    badge: "Buildathon",
    image: "/highlights/buildathon.webp",
    imageWidth: 1000,
    imageHeight: 750,
    imageFit: "cover",
    cardWidth: 300,
  },
  {
    id: "vibe-coding-2025",
    title: "1st prize at the Vibe-Coding Contest with KeyRush, shipped in under 2 hours",
    badge: "Vibe-Coding",
    image: "/highlights/vibe-coding.webp",
    imageWidth: 1000,
    imageHeight: 750,
    imageFit: "cover",
    cardWidth: 300,
    link: "https://keyrush-pi.vercel.app",
  },
  {
    id: "anti-ragging-2025",
    title: "Best Innovation Award at the Anti-Ragging Hackathon 2025",
    badge: "Innovation",
    image: "/highlights/anti-ragging.webp",
    imageWidth: 1000,
    imageHeight: 750,
    imageFit: "cover",
    cardWidth: 300,
  },
  {
    id: "poetry-debate-2026",
    title: "1st prize in English poetry (Mind Mingle) and English debate (Thrivell)",
    badge: "Beyond tech",
    image: "/highlights/poetry-debate.webp",
    imageWidth: 1000,
    imageHeight: 750,
    imageFit: "cover",
    cardWidth: 300,
  },
  {
    id: "litrapture-2025",
    title: "Special Mention in Master Debater at Litrapture 2025",
    badge: "Litrapture",
    image: "/highlights/litrapture.webp",
    imageWidth: 1000,
    imageHeight: 750,
    imageFit: "cover",
    cardWidth: 300,
  },
  {
    id: "genai-certificate",
    title: "Career Essentials in Generative AI by Microsoft and LinkedIn",
    badge: "Certificate",
    image: "/highlights/genai-certificate.webp",
    imageWidth: 800,
    imageHeight: 618,
    imageFit: "contain",
    cardWidth: 270,
    link: "https://www.linkedin.com/learning/certificates/c4ca568297b5e28400d2c0e4e67fd778cdd412cc8dde2551ca94467cd50a877d",
  },
];
