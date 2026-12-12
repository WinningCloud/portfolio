export type ExperienceData = {
  title: string;
  role: string;
  dates: string;
  location: string;
  src: string;
  type?: string;
  imageFit?: "contain" | "cover";
  /** Logos that are their own coloured tile bleed to the edge instead of sitting inset on white. */
  imageBleed?: boolean;
  imageZoom?: number;
  description: string;
  tech: string[];
  metrics?: { label: string; value: string }[];
  links?: { label: string; href: string }[];
  screenshot?: string;
  /**
   * The bar on the /experience timeline. `start` and `end` are percentages of
   * the axis, which runs from Aug 2025 (0) to now (100).
   */
  timeline: { start: number; end: number; barClassName: string };
};

/** Where "2026" sits on the timeline axis, on the same scale as `timeline` above. */
export const timelineAxis = { startYear: "2025", nextYear: "2026", nextYearAt: 31 };

export const experiences: ExperienceData[] = [
  {
    title: "Heuristic IT Solutions",
    role: "Chief Technology Officer (CTO)",
    dates: "Sep 2026 - Present",
    location: "Bengaluru, India",
    src: "/Experience-image/heuristic-logo.webp",
    imageFit: "cover",
    imageBleed: true,
    imageZoom: 1,
    description: `
      Leading technology at a studio that builds websites, mobile apps, AI and automation for growing businesses across India
      Engineering-led delivery from the first call to launch, where clients work directly with the engineers building their product
      Fixed quotes in writing, and clients own 100% of their source code
    `,
    tech: ["React", "Node.js", "MongoDB", "Mobile Apps", "AI & Automation", "E-commerce"],
    links: [{ label: "Website", href: "https://www.heuristic-it-solutions.in" }],
    timeline: {
      start: 81,
      end: 100,
      barClassName:
        "border-[#1055f4] bg-[#1055f4] text-white hover:border-[#3b76ff] hover:bg-[#3b76ff]",
    },
  },
  {
    title: "Spark Solutions",
    role: "Freelance Full-Stack Developer",
    dates: "Nov 2025 - Mar 2026",
    location: "Vandalur, Chennai",
    src: "/Experience-image/spark-logo.webp",
    type: "Hybrid",
    imageFit: "cover",
    imageBleed: true,
    imageZoom: 1,
    description: `
      Developed DotedOn, a full-stack mobile app that guides CS students through structured learning paths in programming, DSA and web development, from fundamentals to internship readiness
      Shipped an admin dashboard for course assignment, progress tracking and internship shortlisting
      Built end to end with one teammate, from the first architecture call to final deployment
    `,
    tech: ["Mobile", "Full-Stack", "Admin Dashboard", "EdTech"],
    metrics: [
      { label: "Product", value: "DotedOn" },
      { label: "Team Size", value: "2" },
      { label: "Scope", value: "End to end" },
      { label: "Term", value: "Nov-Mar" },
    ],
    timeline: {
      start: 19,
      end: 50,
      barClassName:
        "border-[#c2410c] bg-[#c2410c] text-white hover:border-[#ea580c] hover:bg-[#ea580c]",
    },
  },
  {
    title: "UltraGITS",
    role: "Freelance Full-Stack Developer",
    dates: "Sep 2025 - Feb 2026",
    location: "Arakkonam, Tamil Nadu",
    src: "/Experience-image/ultragits-logo.webp",
    type: "Remote",
    imageFit: "cover",
    imageBleed: true,
    imageZoom: 1,
    description: `
      Engineered Aval Avenue, a multi-vendor e-commerce platform for a women's retail business
      Co-developed Brickfield, a digital inspection platform for a Hyderabad-based real estate firm
      Built role-based access for 4 user roles, technician location tracking, Razorpay payments and automated reports
    `,
    tech: ["Full-Stack", "E-commerce", "RBAC", "Razorpay", "Location Tracking", "Reporting"],
    metrics: [
      { label: "Client Platforms", value: "2" },
      { label: "User Roles", value: "4" },
      { label: "Payments", value: "Razorpay" },
      { label: "Term", value: "Sep-Feb" },
    ],
    timeline: {
      start: 6,
      end: 44,
      barClassName:
        "border-[#1d4ed8] bg-[#1d4ed8] text-white hover:border-[#2563eb] hover:bg-[#2563eb]",
    },
  },
];
