/**
 * The one file to edit for identity: who the site is about and where to find them.
 *
 * Page *content* - roles, projects, skills, highlights - lives in `src/data/`.
 * Anything still missing is listed in PLACEHOLDERS.md.
 */

export const portfolio = {
  /** Shown in the hero, page titles and social cards. */
  name: "Mohammed Farhan",
  /** One line under the name. Keep it short - it is also the meta description. */
  tagline: "Full-stack developer building agentic AI, web and mobile products.",
  /** Longer form, used for Open Graph and the social hover cards. */
  description:
    "Computer Science undergrad and freelance full-stack developer in Chennai. I build agentic AI systems, web apps and mobile apps for real clients.",
  location: "Chennai, India",
  /** IANA zone for the live clock in the banner. */
  timeZone: "Asia/Kolkata",
  /** UTC offset label shown on the social hover cards. */
  utcOffset: "UTC +05:30",

  /** Portrait under /public. Rename the file when you replace it. */
  avatar: "/github-avatar.jpg",

  /**
   * Canonical origin, e.g. "https://example.com". Left empty, the Vercel
   * production address is used. NEXT_PUBLIC_SITE_URL overrides both.
   */
  url: "https://farhann.cv",

  /**
   * Usernames only, never full URLs - the code builds the links and the stats
   * fetchers query these directly. An empty value shows as a placeholder while
   * `showPlaceholders` is true, and is hidden when it is false.
   */
  handles: {
    github: "WinningCloud",
    linkedin: "farhan6389",
    x: "FARHANMD569686",
    leetcode: "farhann_6389",
    codeforces: "",
    codechef: "",
  },

  /**
   * Guestbook, backed by GitHub Discussions via giscus. Get these from
   * giscus.app after installing the giscus app on the repo. While `repoId` is
   * empty the guestbook page shows an "opening soon" card instead.
   */
  giscus: {
    repo: "WinningCloud/portfolio" as `${string}/${string}` | "",
    repoId: "R_kgDOWQU1zw",
    category: "Announcements",
    categoryId: "DIC_kwDOWQU1z84DNRPr",
  },

  /** This site's own source, linked in the footer. */
  repo: "https://github.com/WinningCloud/portfolio",

  email: "farhan84897@gmail.com",
  /** Path under /public. Swap the file and this string together. */
  resume: "/Mohammed_Farhan_Resume.pdf",
  /** Cal.com (or similar) link. While empty, the button opens the contact page. */
  bookingLink: "",

  /** Buy Me a Coffee username, not a URL - the code builds the link. */
  buyMeACoffee: "",

  /**
   * Search Console verification. Paste the `content` value from Google's
   * "HTML tag" method here - just the token, not the whole <meta> tag.
   */
  googleSiteVerification: "",

  /**
   * One switch for everything that has no link yet. true keeps those items on
   * the page as inactive placeholders; set it to false before sharing the site
   * and every unfilled item disappears.
   */
  showPlaceholders: true,

  /**
   * true fills an empty guestbook with notes marked "sample". They disappear on
   * their own once the first real note is posted.
   */
  sampleGuestbook: true,

  /** Toggle optional sections off without deleting their code. */
  sections: {
    blog: true,
    dsa: true,
    anime: true,
  },

  /**
   * Profile blurbs for the hover cards. GitHub's is replaced by the live bio
   * when the API answers; the other two are always read from here because
   * X and LinkedIn block unauthenticated requests.
   */
  bios: {
    github: "Turning ideas into impactful code, one project at a time.",
    x: "CTO at Heuristic IT Solutions. MERN, web and app development.",
    linkedin: "CTO at Heuristic IT Solutions | 7× Hackathon Winner | Agentic AI • Full-Stack • Automation",
  },

  /**
   * X and LinkedIn give no public follower count, so there is nothing to fetch.
   * Put real numbers here to show them, or leave null to show no stat row.
   */
  followers: {
    x: null as string | null,
    linkedin: null as string | null,
  },
} as const;

export type PortfolioConfig = typeof portfolio;
