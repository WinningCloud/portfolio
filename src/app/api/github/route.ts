import { NextResponse } from "next/server";
import { portfolio } from "~/portfolio.config";
import snapshot from "@/data/stats-snapshot.json";

/**
 * Contribution calendar for the homepage graph.
 *
 * This route used to take a GraphQL query string from the request body and
 * forward it to GitHub verbatim, signed with GITHUB_TOKEN. That made it an open
 * proxy: anyone could POST any query - or any mutation, which GitHub serves from
 * the same endpoint - and have it executed as the token's owner, from the
 * internet, unauthenticated.
 *
 * The query was never dynamic. It is built here now, from config, and the
 * request body is ignored entirely. Keep it that way: nothing a caller sends may
 * reach GitHub.
 */

const CALENDAR_FIELDS = `
  contributionCalendar {
    totalContributions
    months { name }
    weeks { contributionDays { contributionCount date } }
  }
`;

const CONTRIBUTIONS_QUERY = `
  query Contributions($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionYears
        ${CALENDAR_FIELDS}
      }
    }
  }
`;

/**
 * One aliased calendar per year with activity. The years come from GitHub's own
 * answer to the query above, never from the caller.
 */
function yearsQuery(years: number[]) {
  const aliases = years.map(
    (year) => `
      y${year}: contributionsCollection(from: "${year}-01-01T00:00:00Z", to: "${year}-12-31T23:59:59Z") {
        ${CALENDAR_FIELDS}
      }`
  );
  return `query Years($login: String!) { user(login: $login) { ${aliases.join("")} } }`;
}

/** The graph moves at most once a day; an hour is plenty and keeps us far from the rate limit. */
const REVALIDATE = 3600;

/**
 * The committed calendar in the shape GitHub returns it, so the graph is never
 * blank without a token. Refresh it with `npm run refresh-stats`.
 */
function snapshotCalendar() {
  const weeks: { contributionDays: { contributionCount: number; date: string }[] }[] = [];
  const months: { name: string }[] = [];
  for (const day of snapshot.github.calendar) {
    const date = new Date(`${day.date}T00:00:00Z`);
    if (!weeks.length || date.getUTCDay() === 0) {
      weeks.push({ contributionDays: [] });
      const name = date.toLocaleString("en", { month: "long", timeZone: "UTC" });
      if (months.at(-1)?.name !== name) months.push({ name });
    }
    weeks[weeks.length - 1].contributionDays.push({ contributionCount: day.count, date: day.date });
  }
  return { totalContributions: snapshot.github.totalContributions, months, weeks };
}

async function queryGithub(token: string, query: string) {
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ query, variables: { login: portfolio.handles.github } }),
    next: { revalidate: REVALIDATE },
  });

  if (!response.ok) throw new Error(`github http ${response.status}`);

  const json = await response.json();
  return json?.data?.user;
}

/** Calendars keyed by year. Losing these only costs the year selector, so it never throws. */
async function yearCalendars(token: string, years: number[]) {
  const byYear: Record<string, unknown> = {};
  try {
    const user = await queryGithub(token, yearsQuery(years));
    for (const year of years) {
      const calendar = user?.[`y${year}`]?.contributionCalendar;
      if (calendar) byYear[year] = calendar;
    }
  } catch (error) {
    console.error("[github] yearly contribution fetch failed:", error);
  }
  return byYear;
}

export async function POST() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return NextResponse.json({ calendar: snapshotCalendar() });
  }

  try {
    const collection = (await queryGithub(token, CONTRIBUTIONS_QUERY))?.contributionsCollection;
    const calendar = collection?.contributionCalendar;
    if (!calendar) throw new Error("no contribution calendar in response");

    const years: number[] = (collection.contributionYears ?? []).filter(Number.isInteger);

    // Only calendars go back to the browser. Returning the raw payload would
    // hand GitHub's error objects - and whatever they mention - to callers.
    return NextResponse.json({ calendar, years: await yearCalendars(token, years) });
  } catch (error) {
    console.error("[github] contribution fetch failed:", error);
    return NextResponse.json({ calendar: snapshotCalendar() });
  }
}
