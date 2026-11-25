/**
 * SITE CONFIGURATION — implemented routes, homepage anchors, partner URLs and
 * verified contact details.
 */

export const routes = {
  home: "/",
  vision: "/vision",
  residential: "/residential",
  community: "/community",
  retail: "/retail",
  contact: "/contact",
} as const;

/** Official Mulberry Grove site origin, used to generate canonical page URLs. */
export const siteOrigin = "https://experiencemulberrygrove.com";

/** Homepage section anchors. Navigation labels do NOT link to these. */
export const anchors = {
  main: "#main",
  masterplan: "#masterplan",
} as const;

export interface NavItem {
  label: string;
  /** Internal path for the implemented page. */
  href: string;
  enabled?: boolean;
  emphasised?: boolean;
}

/** All six implemented destinations in the client's navigation order. */
export const navigation: NavItem[] = [
  { label: "Vision", href: routes.vision, enabled: true },
  { label: "Residential", href: routes.residential, enabled: true },
  { label: "Community", href: routes.community, enabled: true },
  { label: "Retail", href: routes.retail, enabled: true },
  { label: "Contact Us", href: routes.contact, enabled: true, emphasised: true },
];

/* --------------------------------------------------------------------------
   Partner companies
   Residential contact details are defined in the client-verified contact-page
   copy in content.ts; the shared configuration preserves the general contacts.
   -------------------------------------------------------------------------- */
export const partners = {
  woodruff: {
    name: "Woodruff Real Estate Services, LLC",
    website: "https://www.woodruffrealestateservices.com/",
  },
  stoneMartin: {
    name: "Stone Martin Builders",
    website: "https://www.stonemartinbuilders.com/",
    /** Mulberry Grove community page — used by the Single-Family "Learn More" CTA. */
    mulberryGroveUrl: "https://www.stonemartinbuilders.com/find-my-home/harris-county/mulberry-grove",
  },
  greystone: {
    name: "Greystone Properties",
    /** REQUIRED apartment link supplied by the client. */
    website: "https://greystoneproperties.net/mulberry-grove",
    mulberryGroveUrl: "https://greystoneproperties.net/mulberry-grove",
  },
} as const;

/* --------------------------------------------------------------------------
   Contact details — copied from the LIVE site (experiencemulberrygrove.com),
   which the client confirmed is correct. Do NOT use the test-site footer
   (misspelled name, truncated phone numbers).
   -------------------------------------------------------------------------- */
export interface ContactPerson {
  name: string;
  title: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
}

export const contact = {
  company: partners.woodruff.name,
  people: [
    {
      name: "Tra Dykes",
      title: "Broker",
      phoneDisplay: "706.221.3632",
      phoneHref: "tel:+17062213632",
      email: "TDykes@thewoodruffco.com",
    },
    {
      name: "Julie Quigley",
      title: "Associate Broker",
      phoneDisplay: "706.786.6700",
      phoneHref: "tel:+17067866700",
      email: "julieq@thewoodruffco.com",
    },
  ] satisfies ContactPerson[],
  generalEmail: "info@woodruffrealestateservices.com",
  website: partners.woodruff.website,
} as const;

/** Live-site footer reads "© {year} Woodruff Real Estate Services, LLC". */
export const copyright = {
  holder: partners.woodruff.name,
} as const;

/** Existing official privacy policy (valid destination; no new policy page is created). */
export const privacyPolicyUrl = `${siteOrigin}/privacy-policy`;
