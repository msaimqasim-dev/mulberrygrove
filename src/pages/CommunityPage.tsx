import { CommunityHero } from "@/components/community/CommunityHero";
import { CommunityGatherSection } from "@/components/community/CommunityGatherSection";
import { CommunityNatureSection } from "@/components/community/CommunityNatureSection";
import { CommunityLocationSection } from "@/components/community/CommunityLocationSection";
import "@/styles/community.css";

export function CommunityPage() {
  return (
    <>
      <CommunityHero />
      <CommunityGatherSection />
      <CommunityNatureSection />
      <CommunityLocationSection />
    </>
  );
}