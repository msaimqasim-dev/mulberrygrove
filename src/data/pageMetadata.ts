import { routes, siteOrigin } from "./siteConfig";

/** Route-specific descriptions are exact client-copy excerpts or approved labels. */
export const pageMetadata = {
  [routes.home]: {
    title: "Mulberry Grove – Simply Beautiful Living",
    description:
      "Discover a small-town setting designed to connect nature and community like never before. A place where living simply and beautifully is inevitable.",
  },
  [routes.vision]: {
    title: "Vision – Mulberry Grove",
    description:
      "Just north of Columbus, GA and encompassing over 1,100 acres, Mulberry Grove introduces a thoughtfully planned community that is worlds away from the hustle and bustle of everyday life.",
  },
  [routes.residential]: {
    title: "Residential – Mulberry Grove",
    description:
      "From residences to own to apartments for lease, Mulberry Grove is creating dwelling places designed with your unique needs in mind.",
  },
  [routes.community]: {
    title: "Community – Mulberry Grove",
    description: "Discover a small-town setting designed to connect nature and community like never before.",
  },
  [routes.retail]: {
    title: "Retail – Mulberry Grove",
    description:
      "Mulberry Grove is a master planned community that sits ready to serve its residents by providing development opportunities for a mix of local, regional and national brands.",
  },
  [routes.contact]: {
    title: "Contact Us – Mulberry Grove",
    description: "General Inquiries. Single-Family Homes. Apartment Homes.",
  },
} as const;

export const canonicalUrl = (route: string) => new URL(route, siteOrigin).toString();
