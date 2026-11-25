import "@/styles/retail.css";
import { RetailContactSection } from "@/components/retail/RetailContactSection";
import { RetailHero } from "@/components/retail/RetailHero";
import { RetailIntroSection } from "@/components/retail/RetailIntroSection";
import { RetailSiteSelectorSection } from "@/components/retail/RetailSiteSelectorSection";

export function RetailPage() {
  return (
    <>
      <RetailHero />
      <RetailIntroSection />
      <RetailSiteSelectorSection />
      <RetailContactSection />
    </>
  );
}
