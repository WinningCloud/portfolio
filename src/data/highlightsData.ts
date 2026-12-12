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
 * Photos from the LinkedIn posts; the originals are in my-details/win-photos.
 * The two "coming soon" cards still need a photo. Use "contain" for photos so
 * nobody is cropped out, and give a replaced image a new filename.
 */
export const highlightsData: Highlight[] = [
  {
    id: "biobyte-2k26",
    title: "1st prize at BioByte 2K26 with BioTwin Live, a 3D bioreactor game",
    badge: "BioByte 2K26",
    image: "/highlights/biobyte-team.webp",
    imageWidth: 1280,
    imageHeight: 720,
    imageFit: "contain",
    cardWidth: 356,
    link: "https://lnkd.in/p/g3YTJ2ce",
  },
  {
    id: "cresignite-2026",
    title: "1st prize at the CresIgnite finals with Catch the Con",
    badge: "CresIgnite 2026",
    image: "/highlights/cresignite-award.webp",
    imageWidth: 800,
    imageHeight: 533,
    imageFit: "contain",
    cardWidth: 300,
    link: "https://lnkd.in/p/gHRuv7bv",
  },
  {
    id: "project-expo-2026",
    title: "1st prize in the Agentic AI domain at Project Expo 2026",
    badge: "Project Expo",
    image: "/highlights/project-expo-award.webp",
    imageWidth: 1178,
    imageHeight: 711,
    imageFit: "contain",
    cardWidth: 331,
    link: "https://lnkd.in/p/gqXxbEXZ",
  },
  {
    id: "talent-bridge-launch",
    title: "CISC Talent Bridge inaugurated at BECREZ Carnival '26",
    badge: "Launch",
    image: "/highlights/talent-bridge-stage.webp",
    imageWidth: 800,
    imageHeight: 533,
    imageFit: "contain",
    cardWidth: 300,
    link: "https://lnkd.in/p/gjA9F_km",
  },
  {
    id: "ai-buildathon-2026",
    title: "2nd place at the AI Buildathon, with an agentic system built in 3 hours",
    badge: "Buildathon",
    image: "/highlights/buildathon-certificate.webp",
    imageWidth: 779,
    imageHeight: 369,
    imageFit: "contain",
    cardWidth: 420,
    link: "https://lnkd.in/p/gCvazVJ6",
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
    title: "1st prize in English poetry (Mind Mingle) and English debate (Thrivewell)",
    badge: "Beyond tech",
    image: "/highlights/poetry-debate-certificates.webp",
    imageWidth: 800,
    imageHeight: 600,
    imageFit: "contain",
    cardWidth: 267,
    link: "https://lnkd.in/p/g6qdAzXZ",
  },
  {
    id: "litrapture-2025",
    title: "Special Mention in Master Debater at Litrapture 2025",
    badge: "Litrapture",
    image: "/highlights/litrapture-award.webp",
    imageWidth: 1080,
    imageHeight: 810,
    imageFit: "contain",
    cardWidth: 267,
    link: "https://lnkd.in/p/gGVgaHgH",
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
