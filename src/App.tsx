import { useEffect } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CommunityLocationSection } from "@/components/sections/CommunityLocationSection";
import { Hero } from "@/components/sections/Hero";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { ResidentialSection } from "@/components/sections/ResidentialSection";
import { RetailSection } from "@/components/sections/RetailSection";
import { VisionSection } from "@/components/sections/VisionSection";
import { WelcomeSection } from "@/components/sections/WelcomeSection";
import { pageMetadata, canonicalUrl } from "@/data/pageMetadata";
import { routes } from "@/data/siteConfig";
import { useRoute } from "@/hooks/useRoute";
import { CommunityPage } from "@/pages/CommunityPage";
import { ContactPage } from "@/pages/ContactPage";
import { RetailPage } from "@/pages/RetailPage";
import { ResidentialPage } from "@/pages/ResidentialPage";
import { VisionPage } from "@/pages/VisionPage";

function setMeta(selector: string, key: string, value: string, attribute: "name" | "property" = "name") {
  let node = document.head.querySelector<HTMLMetaElement>(selector);
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute(attribute, key);
    document.head.append(node);
  }
  node.content = value;
}

/**
 * MULBERRY GROVE — APPLICATION ENTRY
 *  • "/"       → Approved Homepage (unchanged)
 *  • "/vision" → Vision Page (4 approved sections)
 *  • "/residential" → Residential Page (4 approved sections)
 *  • "/retail" → Retail Page (4 approved sections)
 *  • "/community" -> Community Page (4 approved sections)
 *  • "/contact" -> Contact Page (3 approved sections)
 * Shared Header and Footer are reused across routes. Only implemented
 * destinations are active navigation links.
 */
export default function App() {
  const route = useRoute();

  useEffect(() => {
    const meta = pageMetadata[route];
    const canonical = canonicalUrl(route);
    document.title = meta.title;
    setMeta('meta[name="description"]', "description", meta.description);
    setMeta('meta[property="og:title"]', "og:title", meta.title, "property");
    setMeta('meta[property="og:description"]', "og:description", meta.description, "property");
    setMeta('meta[property="og:url"]', "og:url", canonical, "property");
    setMeta('meta[name="twitter:title"]', "twitter:title", meta.title);
    setMeta('meta[name="twitter:description"]', "twitter:description", meta.description);

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.append(link);
    }
    link.href = canonical;
  }, [route]);

  useEffect(() => {
    // Honour a deep link such as /#masterplan on first load of the homepage.
    if (route === routes.home && window.location.hash.length > 1) {
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      target?.scrollIntoView();
    }
  }, [route]);

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        {route === routes.vision ? (
          <VisionPage />
        ) : route === routes.residential ? (
          <ResidentialPage />
        ) : route === routes.community ? (
          <CommunityPage />
        ) : route === routes.retail ? (
          <RetailPage />
        ) : route === routes.contact ? (
          <ContactPage />
        ) : (
          <>
            <Hero />
            <WelcomeSection />
            <VisionSection />
            <ResidentialSection />
            <CommunityLocationSection />
            <RetailSection />
            <PartnersSection />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
