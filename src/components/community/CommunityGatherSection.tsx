import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Container } from "@/components/ui/Container";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { content } from "@/data/content";
import { siteImages } from "@/data/siteImages";

export function CommunityGatherSection() {
  const { welcome, communityPage } = content;
  const paragraph = communityPage.gatherExcerpt.join(" ");

  return (
    <section className="community-page-section bg-white" aria-labelledby="community-gather-heading">
      <Container>
        <div className="community-gather-layout">
          <div className="community-gather-heading">
            <SectionHeading id="community-gather-heading" className="text-navy">
              {welcome.heading}
            </SectionHeading>
            <AnimatedReveal delay={0.1} className="mt-6">
              <span aria-hidden="true" className="block h-px w-12 bg-gold" />
            </AnimatedReveal>
          </div>

          <AnimatedReveal delay={0.18} className="community-gather-copy">
            <p className="body-lg text-ink/80">{paragraph}</p>
          </AnimatedReveal>

          <ImageReveal
            image={siteImages.communityPage.gather}
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 80vw"
            from="top"
            delay={0.15}
            className="community-gather-photo"
          />
        </div>
      </Container>
    </section>
  );
}