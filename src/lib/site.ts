/**
 * Central site configuration.
 *
 * Contact channels are read from environment variables so that no contact
 * detail is hard-coded or invented. Anything left empty is hidden in the UI
 * rather than rendered as a dead link. See `.env.example`.
 */

const trim = (value: string | undefined) => (value ?? "").trim();

/** "www.linkedin.com/in/x" → "https://www.linkedin.com/in/x", so a missing scheme can't turn a link into a local path. */
const toUrl = (value: string | undefined) => {
  const v = trim(value).replace(/\/+$/, "");
  return v && !/^https?:\/\//i.test(v) ? `https://${v}` : v;
};

/**
 * Canonical URL for SEO, the sitemap and share previews. Set NEXT_PUBLIC_SITE_URL to
 * override; on Vercel it otherwise falls back to the project's production domain,
 * which follows a custom domain automatically. Only used on the server.
 */
const vercelProduction = trim(process.env.VERCEL_PROJECT_PRODUCTION_URL);
const siteUrl =
  toUrl(process.env.NEXT_PUBLIC_SITE_URL) || (vercelProduction ? `https://${vercelProduction}` : "http://localhost:3000");

export const site = {
  name: "Govindaraj M N",
  shortName: "Govindaraj",
  role: "AI Forward Deployed Engineer",
  roles: ["AI Forward Deployed Engineer", "AI Solutions Architect", "AI Systems Builder"],
  tagline: "I turn complex business problems into intelligent AI solutions.",
  description:
    "AI Forward Deployed Engineer building practical systems, intelligent agents and enterprise applications — from problem discovery to production deployment.",
  location: "Bengaluru, India",
  url: siteUrl,
  links: {
    github: "https://github.com/govindaraj-mn",
    linkedin: toUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL),
    email: trim(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  },
} as const;

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/work" },
  { label: "Ask", href: "/#ask" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
] as const;
