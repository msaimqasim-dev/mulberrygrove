import { ResidentialBuilderSection } from "@/components/residential/ResidentialBuilderSection";
import { ResidentialHero } from "@/components/residential/ResidentialHero";
import { ResidentialIntroSection } from "@/components/residential/ResidentialIntroSection";
import { content } from "@/data/content";
import "@/styles/residential-refinements.css";

/**
 * MULBERRY GROVE — RESIDENTIAL PAGE (/residential)
 * Exactly four sections:
 *   01 Hero · 02 Come Home · 03 Single-Family Homes (Stone Martin Builders)
 *   04 Apartment Homes (Greystone Properties)
 */
export function ResidentialPage() {
  const [stoneMartin, greystone] = content.residentialPage.builders;
  return (
    <>
      <ResidentialHero />
      <ResidentialIntroSection />
      <ResidentialBuilderSection builder={stoneMartin} layout="image-left" tone="paper" />
      <ResidentialBuilderSection builder={greystone} layout="image-right" tone="white" />
    </>
  );
}
