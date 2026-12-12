export interface Blog {
  title: string;
  date: string;
  claps: number;
  tags: string[];
  link: string;
  isExternal: boolean;
  /**
   * Where to read the live approval count. `claps` stays as the committed
   * fallback for when the upstream is unreachable.
   */
  live?:
    | { source: "codeforces"; entryId: number }
    | { source: "x"; handle: string; statusId: string };
  slug?: string;
  description?: string;
  readingTime?: string;
  content?: BlogBlock[];
}

export type BlogBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "quote"; text: string }
  | {
      type: "image";
      src: string;
      alt: string;
      caption: string;
      width: number;
      height: number;
    }
  | { type: "list"; items: string[] }
  | {
      type: "links";
      items: { title: string; href: string; description: string }[];
    };

/**
 * External posts and published work. Set `isExternal: false` and add `slug` +
 * `content` to host a post on the site instead of linking out.
 *
 * `claps` is whatever the host platform counts as approval - Codeforces calls
 * it the blog's rating, which is its net upvotes.
 */
export const blogsData: Blog[] = [
  {
    title: "Three hours, one idea: building ResearchPilot AI",
    date: "Aug 21, 2026",
    claps: 0,
    tags: ["Agentic AI", "Buildathon"],
    link: "/blogs/researchpilot-in-three-hours",
    slug: "researchpilot-in-three-hours",
    isExternal: false,
    readingTime: "1 min read",
    description:
      "How a wild idea became a working multi-agent system in 3 hours, and took 2nd place at the AI Buildathon.",
    content: [
      { type: "paragraph", text: "3 hours. One idea. And absolutely no room for failure." },
      {
        type: "paragraph",
        text: "We built something that turned a wild idea into a working agentic AI system in just 3 hours. And somehow, that was enough for 2nd place at the AI Buildathon organised by the Coding Club, BSACIST.",
      },
      { type: "heading", text: "What we built" },
      {
        type: "paragraph",
        text: "ResearchPilot AI is a multi-agent system that turns static research papers into something you can talk to. I built it with my teammates Abrarulhaq C and Parvez A.",
      },
      { type: "heading", text: "What three hours teaches you" },
      {
        type: "paragraph",
        text: "It is not the best solution I have ever created, but it is probably one of the most interesting ones.",
      },
      {
        type: "quote",
        text: "Three hours isn't enough to build something perfect. But a clear idea, a working prototype, and the ability to communicate both can take you surprisingly far.",
      },
      { type: "paragraph", text: "And honestly, I'm still curious to see where we can take this." },
    ],
  },
  {
    title: "AutoNova: a team of agents for your social media",
    date: "Jun 29, 2026",
    claps: 0,
    tags: ["AI Agents", "n8n", "Automation"],
    link: "/blogs/autonova-agents-for-social-media",
    slug: "autonova-agents-for-social-media",
    isExternal: false,
    readingTime: "2 min read",
    description:
      "What happened when I handed social media marketing to a team of AI agents.",
    content: [
      {
        type: "paragraph",
        text: "If a task takes you an hour, I'll probably spend a few days building an automation for it. Sounds like a terrible deal, until that automation starts doing the same task a million times a day, for thousands of users, without ever getting tired.",
      },
      {
        type: "paragraph",
        text: "AI agents can research, reason, make decisions, collaborate with each other, and execute entire workflows. We're entering a world where software no longer just helps you do work. It does the work for you.",
      },
      { type: "heading", text: "The repetitive part of marketing" },
      {
        type: "paragraph",
        text: "One area that's still full of repetitive work is social media marketing:",
      },
      {
        type: "list",
        items: [
          "Researching trends and finding viral hooks",
          "Creating content, writing captions and choosing hashtags",
          "Scheduling posts and tracking engagement",
          "Figuring out what actually works",
        ],
      },
      { type: "heading", text: "So I built AutoNova" },
      {
        type: "paragraph",
        text: "Think of it as a team of AI agents orchestrated through n8n. Each agent has a specialised role, and together they handle your social media workflow from start to finish. You onboard your brand once. It researches your niche, creates content, generates visuals, publishes across Instagram, Facebook, LinkedIn and X, tracks performance, and improves based on what your audience responds to.",
      },
      {
        type: "quote",
        text: "The goal was never to replace marketers. It was to eliminate repetitive work, so founders and teams can spend more time building products and talking to customers.",
      },
      {
        type: "paragraph",
        text: "You focus on building something people love. AutoNova will make sure people keep hearing about it.",
      },
    ],
  },
  {
    title: "Shipped: DotedOn, a starting point for CS freshers",
    date: "Mar 25, 2026",
    claps: 0,
    tags: ["Mobile", "EdTech", "Freelance"],
    link: "/blogs/shipping-dotedon",
    slug: "shipping-dotedon",
    isExternal: false,
    readingTime: "1 min read",
    description:
      "A full-stack mobile platform for Spark Solutions that gives students an actual path, not a pile of links.",
    content: [
      {
        type: "paragraph",
        text: "Remember being a CS fresher and having absolutely no idea where to even begin? No roadmap, no structure, just a laptop and a prayer. That's exactly what DotedOn is trying to fix.",
      },
      {
        type: "paragraph",
        text: "It's a full-stack mobile platform that gives students an actual path: structured courses, assignments, events, and eventually internship opportunities, all in one place. Less \"figure it out yourself\" and more \"here's where you start.\"",
      },
      {
        type: "paragraph",
        text: "I built it end to end with Abrarulhaq C, from the first architecture call to final deployment. Thanks to Spark Solutions for bringing us on and trusting us to build something that actually matters.",
      },
      {
        type: "quote",
        text: "If you need a developer who cares about the problem as much as the code, let's talk.",
      },
    ],
  },
  {
    title: "The Power of Speaking Less: Why Silence Speaks Louder Than Words",
    date: "Dec 9, 2024",
    claps: 0,
    tags: ["Communication", "Medium"],
    link: "https://medium.com/@farhan84897/the-power-of-speaking-less-why-silence-speaks-louder-than-words-22e7b41875e2",
    isExternal: true,
  },
];

export const blogPosts = blogsData.filter(
  (blog): blog is Blog & { slug: string; content: BlogBlock[] } =>
    typeof blog.slug === "string" && Array.isArray(blog.content),
);

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((blog) => blog.slug === slug);
}
