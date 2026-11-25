/**
 * CLIENT-APPROVED COPY — single source of truth for all visible homepage text.
 *
 * Every string below is taken from client material (live site, test site or
 * the client's written instructions). Nothing here is invented marketing copy.
 *
 * Do not change wording in this file without client approval.
 */
import { anchors, partners } from "./siteConfig";
export const content = {
  brand: {
    name: "Mulberry Grove",
    tagline: "Simply Beautiful Living.",
  },

  /* 01 — Hero ------------------------------------------------------------ */
  hero: {
    /** "Simply Beautiful Living." — split only for the line-by-line reveal. */
    headlineLines: ["Simply Beautiful", "Living."],
    /** "Thoughtfully Planned - Ideally Located - Naturally Inspired" */
    supportingParts: ["Thoughtfully Planned", "Ideally Located", "Naturally Inspired"],
    supportingSeparator: " - ",
    cta: { label: "View Masterplan", href: anchors.masterplan },
  },

  /* 03 — Welcome ---------------------------------------------------------
     One client paragraph, typeset in three tiers. Read in order
     (lead + body + closing) it is the exact, complete client text. */
  welcome: {
    heading: "Gather Together.",
    lead: "Discover a small-town setting designed to connect nature and community like never before.",
    body: "A place where living simply and beautifully is inevitable. Where new homes are built with an appreciation for the land and your fellow neighbors. Where local shops are right around the corner and the shopkeeper knows you by name. And where spaces are created for family and friends to gather, learn and grow.",
    closing: "Welcome to Mulberry Grove.",
  },

  /* 04 — Vision / master plan ------------------------------------------- */
  vision: {
    heading: "Peace of Place.",
    /** Homepage excerpt: the first two sentences of the approved paragraph, verbatim. */
    summary:
      "Just north of Columbus, GA and encompassing over 1,000 acres, Mulberry Grove introduces a thoughtfully planned community that is worlds away from the hustle and bustle of everyday life. Nestled among 30 acres of lakes and 138 acres of greenway, our community will offer a neighborhood environment complete with beautiful residences, convenient retail, community spaces and abundant greenspace.",
    /** The three approved figures, counted once on the homepage. */
    stats: [
      { prefix: "Over", value: 1000, label: "acres" },
      { prefix: "", value: 30, label: "acres of lakes" },
      { prefix: "", value: 138, label: "acres of greenway" },
    ],
    cta: { label: "View Masterplan" },
    /** Image description (alt/dialog label) — from the plan's own title block. */
    planTitle: "Mulberry Grove Master Plan",
  },

  /* 05 — Residential ---------------------------------------------------- */
  residential: {
    heading: "Come Home.",
    intro:
      "From residences to own to apartments for lease, Mulberry Grove is creating dwelling places designed with your unique needs in mind. With classic, traditional and craftsman-style architecture, each new home provides a warm and welcoming lifestyle that connects to the surrounding community. Whether you’re a young family searching for a first home or an empty nester looking for a simpler way of life, look no further than Mulberry Grove.",
    cards: [
      {
        id: "single-family-homes",
        title: "Single-Family Homes",
        company: partners.stoneMartin.name,
        description:
          "Proudly delivering exquisite homes across the southeast. Your one-of-a-kind design is nestled into a neighborhood with stunning scenery, a functional layout and premier amenities. Celebrate life in a community that fits your unique style of living. Discover your ideal home today.",
        cta: { label: "Learn More", href: partners.stoneMartin.mulberryGroveUrl },
        imageKey: "singleFamily",
      },
      {
        id: "apartment-homes",
        title: "Apartment Homes",
        company: partners.greystone.name,
        description:
          "Our mission is to provide superior apartment communities where living is a pleasure. Anticipating and exceeding your expectations, all of our communities are convenient to all of the attractions, shopping, restaurants, great schools and much more. Experience the Greystone Properties difference.",
        cta: { label: "Learn More", href: partners.greystone.mulberryGroveUrl },
        imageKey: "apartments",
      },
    ],
  },

  /* 06 — The companies involved -----------------------------------------
     Role wording follows the client's (Angela's) simple role distinctions.
     Category labels are the live site's contact-group labels.
     NOTE: no "property manager" claim is made for Greystone, and no legal
     ownership structure is stated. */
  partners: {
    /** Not displayed — screen-reader section name only (pending approval). */
    srHeading: "The companies involved",
    linkLabel: "Website",
    items: [
      {
        category: "General Inquiries",
        name: partners.woodruff.name,
        role: "Landowner and the contact associated with property, commercial land, and lots.",
        href: partners.woodruff.website,
        imageKey: "woodruff",
      },
      {
        category: "Single-Family Homes",
        name: partners.stoneMartin.name,
        role: "Builder/developer partner for single-family homes.",
        href: partners.stoneMartin.website,
        imageKey: "stoneMartin",
      },
      {
        category: "Apartment Homes",
        name: partners.greystone.name,
        role: "Apartment community at Mulberry Grove.",
        href: partners.greystone.website,
        imageKey: "greystone",
      },
    ],
  },

  /* 07 — Community / lifestyle ------------------------------------------
     Heading = third phrase of the approved supporting line.
     Text = excerpts of the approved "Peace of Place" paragraph. */
  community: {
    heading: "Naturally Inspired",
    lead: "Paths and trails for hiking and biking. Lakes and parks for relaxation and recreation.",
    body: "All of it perfectly suited to its natural surroundings, allowing for a slower pace and a true sense of place.",
  },

  /* 08 — Retail --------------------------------------------------------- */
  retail: {
    heading: "Experiences Every Day.",
    body: "Mulberry Grove is a master planned community that sits ready to serve its residents by providing development opportunities for a mix of local, regional and national brands. By offering a wide range of services and amenities all within walking distance, Mulberry Grove is ready to make life easier and just a little bit sweeter.",
  },

  /* 09 — Location ------------------------------------------------------- */
  location: {
    heading: "Idyllically Located.",
    /** Homepage excerpt: one sentence of the approved location paragraph, verbatim. */
    summary:
      "Surrounded by local farms and hamlets, our community sits right off Highway 185 with a dedicated exit, making access to nearby cities and employment centers a breeze.",
    body: "At home in Harris County, Mulberry Grove’s location is the perfect mix of laid-back living and modern conveniences. Surrounded by local farms and hamlets, our community sits right off Highway 185 with a dedicated exit, making access to nearby cities and employment centers a breeze. A quick 20 minutes to the south, Columbus offers an abundance of great local shopping and dining options. And with a strong public school system in Harris County, nearby universities and an abundance of recreational amenities, the quality of life makes for the perfect base.",
    /** Client-supplied location details. Drive-time table intentionally omitted. */
    facts: [
      "Harris County, Georgia",
      "Interstate I-185",
      "Exit 19",
      "Intersection of I-185 and Georgia Highway 315",
    ],
    mapTitle: "Mulberry Grove location map",
  },

  /* VISION PAGE (/vision) — 4 approved sections ------------------------- */
  visionPage: {
    hero: {
      heading: "Vision",
      supportingParts: ["Thoughtfully Planned", "Ideally Located", "Naturally Inspired"],
      supportingSeparator: " - ",
    },
    peaceOfPlace: {
      heading: "Peace of Place.",
      body: "Just north of Columbus, GA and encompassing over 1,000 acres, Mulberry Grove introduces a thoughtfully planned community that is worlds away from the hustle and bustle of everyday life. Nestled among 30 acres of lakes and 138 acres of greenway, our community will offer a neighborhood environment complete with beautiful residences, convenient retail, community spaces and abundant greenspace. Paths and trails for hiking and biking. Lakes and parks for relaxation and recreation. All of it perfectly suited to its natural surroundings, allowing for a slower pace and a true sense of place.",
    },
    masterPlan: {
      /** Wording from the client's Mulberry Grove Presentation (Slide 03). */
      heading: "Master Plan",
      stats: [
        { prefix: "Over", value: 1000, label: "acres" },
        { prefix: "", value: 30, label: "acres of lakes" },
        { prefix: "", value: 138, label: "acres of greenway" },
      ],
      cta: { label: "View Masterplan" },
      planTitle: "Mulberry Grove Master Plan",
    },
    photography: {
      /** Screen-reader section landmark only — no unapproved visible headline, dates or captions. */
      srHeading: "Mulberry Grove",
      galleryLabel: "Mulberry Grove aerial photography",
    },
  },

  /* RESIDENTIAL PAGE (/residential) — 4 approved sections ---------------
     All wording is the client's own (live site). Company texts are the same
     approved paragraphs used on the homepage cards. */
  residentialPage: {
    hero: { heading: "Residential" },
    intro: {
      heading: "Come Home.",
      body: "From residences to own to apartments for lease, Mulberry Grove is creating dwelling places designed with your unique needs in mind. With classic, traditional and craftsman-style architecture, each new home provides a warm and welcoming lifestyle that connects to the surrounding community. Whether you’re a young family searching for a first home or an empty nester looking for a simpler way of life, look no further than Mulberry Grove.",
    },
    builders: [
      {
        id: "single-family-homes",
        label: "Single-Family Homes",
        company: partners.stoneMartin.name,
        body: "Proudly delivering exquisite homes across the southeast. Your one-of-a-kind design is nestled into a neighborhood with stunning scenery, a functional layout and premier amenities. Celebrate life in a community that fits your unique style of living. Discover your ideal home today.",
        cta: { label: "Learn More", href: partners.stoneMartin.mulberryGroveUrl },
        imageKey: "stoneMartin",
      },
      {
        id: "apartment-homes",
        label: "Apartment Homes",
        company: partners.greystone.name,
        body: "Our mission is to provide superior apartment communities where living is a pleasure. Anticipating and exceeding your expectations, all of our communities are convenient to all of the attractions, shopping, restaurants, great schools and much more. Experience the Greystone Properties difference.",
        cta: { label: "Learn More", href: partners.greystone.mulberryGroveUrl },
        imageKey: "greystone",
      },
    ],
  },

  // Community sections reuse the complete welcome, nature and location copy above.
  communityPage: {
    hero: { heading: "Community" },
    // Harris County and I-185 already appear in the approved paragraph above.
    // Retain only the distinct client-supplied location details here.
    locationDetails: ["Exit 19", "Georgia Highway 315"],
    // Exact consecutive sentences excerpted from the approved Gather Together copy.
    gatherExcerpt: [
      "Discover a small-town setting designed to connect nature and community like never before.",
      "A place where living simply and beautifully is inevitable.",
    ],
  },

  /* RETAIL PAGE (/retail) — four approved sections ------------------------
     The Site Selector is a provided February 14, 2025 client image. It is shown
     unchanged, without restating availability or parcel status. */
  retailPage: {
    hero: { heading: "Retail" },
    intro: {
      heading: "Experiences Every Day.",
      body: "Mulberry Grove is a master planned community that sits ready to serve its residents by providing development opportunities for a mix of local, regional and national brands. By offering a wide range of services and amenities all within walking distance, Mulberry Grove is ready to make life easier and just a little bit sweeter.",
    },
    selector: { heading: "Commercial Site Selector" },
    contact: { heading: "For Commercial Land Sale:" },
  },

  /* CONTACT PAGE (/contact) — three approved sections -------------------
     Contact details below are the client-verified details from the build
     brief (live site is the source of truth for spellings). */
  contactPage: {
    hero: { heading: "Contact Us" },
    directory: {
      groups: [
        {
          id: "general-commercial",
          category: "General Inquiries",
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
          ],
          generalEmail: "info@woodruffrealestateservices.com",
          website: partners.woodruff.website,
        },
        {
          id: "single-family",
          category: "Single-Family Homes",
          company: partners.stoneMartin.name,
          people: [
            {
              name: "Stone Martin – Builder",
              title: "",
              phoneDisplay: "706.801.4265",
              phoneHref: "tel:+17068014265",
              email: "mulberrygrove@stonemartinbuilders.com",
            },
          ],
          website: partners.stoneMartin.website,
        },
        {
          id: "apartments",
          category: "Apartment Homes",
          company: partners.greystone.name,
          people: [
            {
              name: "April Durham",
              title: "",
              phoneDisplay: "706.221.7175",
              phoneHref: "tel:+17062217175",
              email: "mail@greystoneproperties.net",
            },
          ],
          website: partners.greystone.mulberryGroveUrl,
        },
      ],
    },
    connect: {
      heading: "Get Connected.",
      subheading: "Join our email list for community updates:",
      firstNameLabel: "First Name",
      lastNameLabel: "Last Name",
      emailLabel: "Email Address",
      commentsLabel: "Comments",
      commentsOptional: "optional",
      requiredNote: "Required fields are marked with an asterisk (*).",
      submitLabel: "Sign Up",
      errors: {
        firstName: "Please enter your first name.",
        lastName: "Please enter your last name.",
        emailEmpty: "Please enter your email address.",
        emailInvalid: "Please enter a valid email address, such as name@example.com.",
      },
    },
  },

  /* Route metadata. Every description is an exact, client-approved excerpt or
     the approved contact categories; the public site origin is in siteConfig.ts. */
  seo: {
    home: {
      title: "Mulberry Grove – Simply Beautiful Living",
      description: "Discover a small-town setting designed to connect nature and community like never before. A place where living simply and beautifully is inevitable.",
    },
    vision: {
      title: "Vision – Mulberry Grove",
      description: "Just north of Columbus, GA and encompassing over 1,000 acres, Mulberry Grove introduces a thoughtfully planned community that is worlds away from the hustle and bustle of everyday life.",
    },
    residential: {
      title: "Residential – Mulberry Grove",
      description: "From residences to own to apartments for lease, Mulberry Grove is creating dwelling places designed with your unique needs in mind.",
    },
    community: {
      title: "Community – Mulberry Grove",
      description: "Discover a small-town setting designed to connect nature and community like never before.",
    },
    retail: {
      title: "Retail – Mulberry Grove",
      description: "Mulberry Grove is a master planned community that sits ready to serve its residents by providing development opportunities for a mix of local, regional and national brands.",
    },
    contact: {
      title: "Contact Us – Mulberry Grove",
      description: "General Inquiries. Single-Family Homes. Apartment Homes.",
    },
  },

  /* Footer — group labels are the live site's own footer labels --------- */
  footer: {
    generalLabel: "General Inquiries",
    singleFamilyLabel: "Single Family Homes",
    apartmentLabel: "Apartment Homes",
    websiteLabel: "Website",
  },

  /* Non-visible accessibility labels (screen readers / focus only).
     These are functional UI strings, not marketing content. */
  a11y: {
    skipToContent: "Skip to content",
    home: "Mulberry Grove — Home",
    primaryNav: "Primary",
    footerNav: "Footer",
    menu: "Menu",
    heroSlides: "Choose a hero image",
    heroSlidesHelp: "Choose a photograph to stop automatic rotation and change slides. You can also use the arrow keys.",
    heroSlidesHelpReduced: "Choose a photograph to change slides. You can also use the arrow keys.",
    previous: "Previous",
    next: "Next",
    close: "Close",
    zoom: "Zoom",
    newTab: "(opens in a new tab)",
    slideOf: (current: number, total: number) => `${current} / ${total}`,
  },
} as const;
