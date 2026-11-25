import { VisionHero } from "@/components/vision/VisionHero";
import { VisionMasterPlanSection } from "@/components/vision/VisionMasterPlanSection";
import { VisionPeaceSection } from "@/components/vision/VisionPeaceSection";
import { VisionPhotographySection } from "@/components/vision/VisionPhotographySection";
import "@/styles/vision-refinements.css";

/**
 * MULBERRY GROVE — VISION PAGE (/vision)
 * Exactly four sections:
 *   01 Hero
 *   02 Peace of Place
 *   03 Master Plan
 *   04 Development Photography
 */
export function VisionPage() {
  return (
    <>
      <VisionHero />
      <VisionPeaceSection />
      <VisionMasterPlanSection />
      <VisionPhotographySection />
    </>
  );
}
