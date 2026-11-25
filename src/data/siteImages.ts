/** Image configuration for the six site pages. */
import masterplanPreview from "@/assets/masterplan/mulberry-grove-conceptual-master-plan.webp";
import locationMap from "@/assets/maps/map-location-mulberry-grove.svg";
import visionAerialHero from "@/assets/vision/mulberry-grove-aerial-hero.webp";
import visionAerialStage01 from "@/assets/vision/mulberry-grove-aerial-stage-01.webp";
import visionAerialStage02 from "@/assets/vision/mulberry-grove-aerial-stage-02.webp";
import visionAerialStage03 from "@/assets/vision/mulberry-grove-aerial-stage-03.webp";
import visionAerialStage04 from "@/assets/vision/mulberry-grove-aerial-stage-04.webp";
import visionWaterwaySunset from "@/assets/vision/mulberry-grove-waterway-sunset.webp";
import visionWoodlandCanopy from "@/assets/vision/mulberry-grove-woodland-canopy.webp";
import residentialAerial from "@/assets/residential/mulberry-grove-residential-aerial.webp";
import stoneMartinAerial from "@/assets/residential/stone-martin-neighborhood-aerial.webp";
import greystoneExterior from "@/assets/residential/greystone-apartment-exterior.webp";

export interface SiteImage {
  /** Stable image identifier. */
  id: string;
  src: string;
  srcSet?: string;
  /** Optional higher-resolution file for enlarged views. */
  fullSrc?: string;
  /** Optional small version for thumbnails (falls back to `src`). */
  thumbSrc?: string;
  alt: string;
  /** Client filename or source URL. */
  source: string;
  credit: string;
  license: string;
  status: "client-asset";
  /** CSS object-position for cropping, e.g. "50% 70%". */
  focal?: string;
}

// Served as separate static files, like the existing Community and Contact images.
const CLIENT_IMAGE_DIR = "/images/client/";
const CLIENT_MASTERPLAN = "19-09-09-mulberry-grove-zoning-master-plan-scaled.jpg";

function clientImage(
  id: string,
  file: string,
  slug: string,
  widths: number[],
  alt: string,
  options: Pick<SiteImage, "focal" | "fullSrc" | "thumbSrc"> = {},
): SiteImage {
  const url = (width: number) => `${CLIENT_IMAGE_DIR}${slug}-${width}.webp`;
  return {
    id,
    src: url(widths[1]),
    srcSet: widths.map((width) => `${url(width)} ${width}w`).join(", "),
    alt,
    source: file,
    credit: "Client-supplied image",
    license: "Client-owned",
    status: "client-asset",
    ...options,
  };
}

export const siteImages = {
  /* 01 — Hero slider (max. 3 slides) ------------------------------------ */
  hero: [
    clientImage(
      "hero-01",
      "MG Aerial.jpg",
      "mg-aerial",
      [768, 1280, 1920, 2560],
      "Aerial view of homes and apartments among wooded hills",
      { thumbSrc: `${CLIENT_IMAGE_DIR}mg-aerial-240.webp` },
    ),
    clientImage(
      "hero-02",
      "DJI_0390.jpg",
      "dji-0390",
      [768, 1280, 1920, 2560],
      "Aerial view of a neighborhood, wooded land and a road junction",
      { thumbSrc: `${CLIENT_IMAGE_DIR}dji-0390-240.webp` },
    ),
    clientImage(
      "hero-03",
      "poolside 3.jpg",
      "poolside-3",
      [768, 1280, 1920],
      "Swimming pool and deck with blue umbrellas beside apartment buildings",
      { thumbSrc: `${CLIENT_IMAGE_DIR}poolside-3-240.webp` },
    ),
  ],

  /* 03 — Welcome --------------------------------------------------------- */
  welcome: {
    primary: clientImage(
      "welcome-primary",
      "Family in field.jpg",
      "family-in-field",
      [360, 695],
      "A family gathered in a grassy field",
    ),
    tertiary: clientImage(
      "welcome-tertiary",
      "Girl with tomatoes.jpg",
      "girl-with-tomatoes",
      [360, 695],
      "A girl holding tomatoes",
      { focal: "50% 30%" },
    ),
    secondary: clientImage(
      "welcome-secondary",
      "Dog by window.jpg",
      "dog-by-window",
      [360, 695],
      "A dog sitting on a bed and looking out a window",
    ),
  },

  /* 04 — Vision: GENUINE client master plan ------------------------------ */
  vision: {
    masterplan: {
      id: "vision-masterplan",
      src: masterplanPreview,
      fullSrc: `${CLIENT_IMAGE_DIR}${CLIENT_MASTERPLAN}`,
      alt: "Conceptual Master Plan for Mulberry Grove, Georgia Highway 315 and Mountain Hill Road, Harris County, Georgia",
      source: "https://experiencemulberrygrove.com/ (“view masterplan” link)",
      credit: "Client asset — Conceptual Master Plan, dated March 12, 2007; revised 9/9/19",
      license: "Client-owned",
      status: "client-asset",
    } satisfies SiteImage,
  },

  /* 05 — Residential ----------------------------------------------------- */
  residential: {
    singleFamily: clientImage(
      "residential-single-family",
      "Aerial Stone Martin2.jpg",
      "aerial-stone-martin2",
      [640, 960, 1332],
      "Aerial view along a street lined with single-family homes",
    ),
    apartments: clientImage(
      "residential-apartments",
      "front image.jpg",
      "front-image",
      [640, 960, 1440],
      "Corner view of a Greystone apartment building and its landscaped lawn",
    ),
  },

  /* 07 — Development Partners: full-screen backgrounds -- */
  partners: {
    woodruff: clientImage(
      "partners-woodruff",
      "DJI_0405.jpg",
      "dji-0405",
      [768, 1280, 1920, 2560],
      "Aerial view of homes, apartment buildings and surrounding woods",
    ),
    stoneMartin: clientImage(
      "partners-stone-martin",
      "DJI_0381.jpg",
      "dji-0381",
      [768, 1280, 1920, 2560],
      "Aerial view of residential streets and apartment buildings in wooded surroundings",
    ),
    greystone: clientImage(
      "partners-greystone",
      "building ext.jpg",
      "building-ext",
      [768, 1280, 1920],
      "Greystone apartment buildings beside a sidewalk and lawn",
    ),
  },

  /* 05 — Community & Location teaser ---- */
  communityTeaser: clientImage(
    "community-teaser",
    "Sunset.png",
    "sunset-waterway",
    [640, 960, 1313],
    "A colorful sunset reflected in a wooded waterway",
  ),

  /* 08 — Retail ------------------------------------- */
  retail: {
    primary: clientImage(
      "retail-primary",
      "DJI_0175-Pano.jpg",
      "dji-0175-pano",
      [768, 1280, 1920],
      "Aerial view of cleared land, grading and surrounding woods",
    ),
  },

  /* 09 — Location: GENUINE client map ----------------------------------- */
  location: {
    map: {
      id: "location-map",
      src: locationMap,
      alt: "Map showing Mulberry Grove at Exit 19 on Interstate 185 near Highway 315, north of Columbus, Georgia",
      source: "https://experiencemulberrygrove.com/wp-content/uploads/2020/08/map-location-mulberry-grove.svg",
      credit: "Client asset — location map from the live Mulberry Grove website",
      license: "Client-owned",
      status: "client-asset",
    } satisfies SiteImage,
  },

  /* VISION PAGE (/vision) — authentic bundled client assets -------------- */
  visionPage: {
    hero: {
      id: "vision-page-hero",
      src: visionAerialHero,
      alt: "Aerial view of Mulberry Grove residences and apartment homes surrounded by forested acreage in Harris County, Georgia",
      source: "https://mulberry.business-website.com/wp-content/uploads/2025/06/DJI_0405-scaled.jpg",
      credit: "Client asset — Mulberry Grove aerial photograph (DJI_0405)",
      license: "Client-owned",
      status: "client-asset",
      focal: "50% 56%",
    } satisfies SiteImage,

    peace: {
      primary: {
        id: "vision-peace-primary",
        src: visionWaterwaySunset,
        alt: "Calm tree-lined water under a warm evening sky",
        source: "https://mulberry.business-website.com/wp-content/uploads/2026/05/Sunset.png",
        credit: "Client asset — Mulberry Grove website media library",
        license: "Client-owned",
        status: "client-asset",
      } satisfies SiteImage,

      secondary: {
        id: "vision-peace-secondary",
        src: visionWoodlandCanopy,
        alt: "Sunlight filtering through green woodland leaves",
        source: "https://experiencemulberrygrove.com/wp-content/uploads/2020/05/hero.jpg",
        credit: "Client asset — live Mulberry Grove website",
        license: "Client-owned",
        status: "client-asset",
      } satisfies SiteImage,
    },

    masterplan: {
      id: "vision-page-masterplan",
      src: `${CLIENT_IMAGE_DIR}${CLIENT_MASTERPLAN}`,
      alt: "Conceptual Master Plan for Mulberry Grove, Georgia Highway 315 and Mountain Hill Road, Harris County, Georgia",
      source: CLIENT_MASTERPLAN,
      credit: "Client asset — Conceptual Master Plan, dated March 12, 2007; revised 9/9/19",
      license: "Client-owned",
      status: "client-asset",
    } satisfies SiteImage,

    photography: [
      {
        id: "vision-aerial-01",
        src: visionAerialStage01,
        thumbSrc: visionAerialStage01,
        alt: "Aerial view of early site groundwork and entrance road surrounded by forest at Mulberry Grove",
        source: "https://mulberry.business-website.com/wp-content/uploads/2025/06/DJI_0159-Pano-scaled.jpg",
        credit: "Client asset — Mulberry Grove aerial photograph (DJI_0159-Pano)",
        license: "Client-owned",
        status: "client-asset",
      },
      {
        id: "vision-aerial-02",
        src: visionAerialStage02,
        thumbSrc: visionAerialStage02,
        alt: "Aerial view of residential construction along the main avenue at Mulberry Grove",
        source: "https://mulberry.business-website.com/wp-content/uploads/2025/06/DJI_0020-Pano-scaled-e1762361883229.jpg",
        credit: "Client asset — Mulberry Grove aerial photograph (DJI_0020-Pano)",
        license: "Client-owned",
        status: "client-asset",
      },
      {
        id: "vision-aerial-03",
        src: visionAerialStage03,
        thumbSrc: visionAerialStage03,
        alt: "Aerial view of residential streets and surrounding woodland at Mulberry Grove",
        source: "https://mulberry.business-website.com/wp-content/uploads/2025/06/3.30.22-Georgia-Trend-MG-Aerial-Photo-scaled-e1762361868335.jpg",
        credit: "Client asset — Mulberry Grove aerial photograph",
        license: "Client-owned",
        status: "client-asset",
      },
      {
        id: "vision-aerial-04",
        src: visionAerialStage04,
        thumbSrc: visionAerialStage04,
        alt: "Aerial view of single-family homes, apartment buildings, and surrounding green forest canopy at Mulberry Grove",
        source: "https://mulberry.business-website.com/wp-content/uploads/2025/06/DJI_0390-scaled.jpg",
        credit: "Client asset — Mulberry Grove aerial photograph (DJI_0390)",
        license: "Client-owned",
        status: "client-asset",
      },
    ] satisfies SiteImage[],
  },

  /* RETAIL PAGE (/retail) — centralized client assets ------------------ */
  retailPage: {
    hero: clientImage(
      "retail-page-hero",
      "DJI_0964-Pano.jpg",
      "dji-0964-pano",
      [768, 1280, 1920, 2560],
      "Aerial view of a graded commercial site and access roads amid woodland",
    ),
    businessCenter: clientImage(
      "retail-business-center",
      "DJI_0954-Pano.jpg",
      "dji-0954-pano",
      [768, 1280, 1920],
      "Aerial view of cleared land beside a highway and wooded areas",
    ),
    siteSelector: clientImage(
      "retail-site-selector",
      "Site Selector image 2.14.png",
      "site-selector-2-14",
      [768, 1440, 1920],
      "February 14, 2025 Site Selector showing outlined commercial parcels at Mulberry Grove",
      { fullSrc: `${CLIENT_IMAGE_DIR}site-selector-2-14.png` },
    ),
  },

  /* RESIDENTIAL PAGE (/residential) — client media-library assets --------
     Source: client test site media library (mulberry.business-website.com).
     Alt text describes only what is pictured. */
  residentialPage: {
    hero: {
      id: "residential-page-hero",
      src: residentialAerial,
      alt: "Aerial view of homes and apartment buildings set among wooded land at Mulberry Grove",
      source: "https://mulberry.business-website.com/wp-content/uploads/2025/06/DJI_0381-scaled.jpg",
      credit: "Client asset — Mulberry Grove aerial photograph (DJI_0381)",
      license: "Client-owned",
      status: "client-asset",
      focal: "50% 60%",
    } satisfies SiteImage,
    stoneMartin: {
      id: "residential-stone-martin",
      src: stoneMartinAerial,
      alt: "Aerial view of single-family homes along tree-lined neighborhood streets",
      source: "https://mulberry.business-website.com/wp-content/uploads/2026/05/Aerial-Stone-Martin2.png",
      credit: "Client asset — client media library (Aerial-Stone-Martin2)",
      license: "Client-owned",
      status: "client-asset",
    } satisfies SiteImage,
    greystone: {
      id: "residential-greystone",
      src: greystoneExterior,
      alt: "Exterior of a three-story apartment building with a landscaped lawn",
      source: "https://mulberry.business-website.com/wp-content/uploads/2026/05/front-ext.jpg",
      credit: "Client asset — client media library (Greystone apartment images)",
      license: "Client-owned",
      status: "client-asset",
    } satisfies SiteImage,
  },

  // Responsive files served separately so new photography does not enlarge the
  // existing single-file application bundle.
  communityPage: {
    hero: {
      id: "community-page-hero",
      src: "/images/community/lake-sunrise-1920.webp",
      srcSet: "/images/community/lake-sunrise-768.webp 768w, /images/community/lake-sunrise-1280.webp 1280w, /images/community/lake-sunrise-1920.webp 1920w",
      alt: "Golden light over a misty lake and surrounding woodland",
      source: "https://mulberry.business-website.com/wp-content/uploads/2026/05/Sunset-video.mp4",
      credit: "Client website media; still frame extracted at 00:03 from Sunset-video.mp4",
      license: "Client-published imagery; original usage rights to be confirmed before launch",
      status: "client-asset",
      focal: "54% 52%",
    } satisfies SiteImage,
    gather: {
      id: "community-gather-photo",
      src: "/images/community/parent-and-child-695.webp",
      srcSet: "/images/community/parent-and-child-420.webp 420w, /images/community/parent-and-child-695.webp 695w",
      alt: "A parent holding a young child in a sunlit meadow",
      source: "https://experiencemulberrygrove.com/wp-content/uploads/2020/08/image-overview-01.jpg",
      credit: "Client live-site lifestyle imagery; no claim about the photographed location",
      license: "Client-published imagery",
      status: "client-asset",
      focal: "50% 27%",
    } satisfies SiteImage,
    nature: {
      landscape: {
        id: "community-nature-landscape",
        src: "/images/community/woodland-and-lakes-1440.webp",
        srcSet: "/images/community/woodland-and-lakes-768.webp 768w, /images/community/woodland-and-lakes-1440.webp 1440w",
        alt: "Aerial view of wooded land and lakes beside the roads around Mulberry Grove",
        source: "https://mulberry.business-website.com/wp-content/uploads/2025/06/660A7710-scaled.jpg",
        credit: "Client website media library, photograph 660A7710",
        license: "Client-published imagery",
        status: "client-asset",
        focal: "64% 18%",
      } satisfies SiteImage,
      trail: clientImage(
        "community-nature-trail",
        "Sunset.jpeg",
        "sunset-nature",
        [480, 768, 1024],
        "Sunset over a winding waterway surrounded by trees",
        { focal: "57% 50%" },
      ),
      lifestyle: {
        id: "community-nature-lifestyle",
        src: "/images/community/family-outdoors-695.webp",
        srcSet: "/images/community/family-outdoors-420.webp 420w, /images/community/family-outdoors-695.webp 695w",
        alt: "A family spending time together outdoors in a grassy field",
        source: "https://experiencemulberrygrove.com/wp-content/uploads/2020/12/image-location-02.jpg",
        credit: "Client live-site lifestyle imagery; no claim about the photographed location",
        license: "Client-published imagery",
        status: "client-asset",
        focal: "50% 42%",
      } satisfies SiteImage,
    },

    locationMap: {
      id: "community-location-map",
      src: locationMap,
      alt: "Mulberry Grove location map showing Exit 19 on Interstate I-185 near Georgia Highway 315, north of Columbus",
      source: "https://experiencemulberrygrove.com/wp-content/uploads/2020/08/map-location-mulberry-grove.svg",
      credit: "Original location map from the live Mulberry Grove website, unchanged",
      license: "Client-owned",
      status: "client-asset",
    } satisfies SiteImage,
  },
  /* CONTACT PAGE (/contact) — client aerial hero ------------------------ */
  contactPage: {
    hero: {
      id: "contact-page-hero",
      src: "/images/contact/community-landscape-1920.webp",
      srcSet:
        "/images/contact/community-landscape-768.webp 768w, /images/contact/community-landscape-1280.webp 1280w, /images/contact/community-landscape-1920.webp 1920w",
      alt: "Aerial view of wooded land and roads around Mulberry Grove",
      source: "https://mulberry.business-website.com/wp-content/uploads/2025/06/660A7742-scaled.jpg",
      credit: "Client website media library, photograph 660A7742",
      license: "Client-published imagery",
      status: "client-asset",
      focal: "50% 42%",
    } satisfies SiteImage,
  },
} as const;
