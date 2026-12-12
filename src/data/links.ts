import { portfolio } from "~/portfolio.config";

/**
 * Re-exported from `portfolio.config.ts` so every component keeps its existing
 * import. Edit the config file - these are just views onto it.
 */
export const handles: Record<keyof typeof portfolio.handles, string> = portfolio.handles;
export const email = portfolio.email;
export const resume = portfolio.resume;

/** Booking link used by the "Book an intro call" button; the contact page until one is set. */
export const bookingLink: string = portfolio.bookingLink || "/contact";
export const hasBookingLink = Boolean(portfolio.bookingLink);

/** Whether items with no link yet stay visible as inactive placeholders. */
export const showPlaceholders: boolean = portfolio.showPlaceholders;
export const placeholderTitle = "Link coming soon";

/** The guestbook section shows once giscus is set up, or as a placeholder until then. */
export const showGuestbook: boolean = Boolean(portfolio.giscus.repoId) || showPlaceholders;

/** Full Buy Me a Coffee URL, or "" when no username is configured. */
export const buyMeACoffeeLink: string = portfolio.buyMeACoffee
  ? `https://buymeacoffee.com/${portfolio.buyMeACoffee}`
  : "";
