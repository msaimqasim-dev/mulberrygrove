import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Container } from "@/components/ui/Container";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { content } from "@/data/content";
import { siteImages } from "@/data/siteImages";

export function CommunityNatureSection() {
  const { community } = content;
  const images = siteImages.communityPage.nature;

  return (
    <section className="community-page-section bg-paper" aria-labelledby="community-nature-heading">
      <Container>
        <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-8">
          <SectionHeading id="community-nature-heading" className="text-navy lg:col-span-7">
            {community.heading}
          </SectionHeading>
          <div className="lg:col-span-5 lg:pt-1">
            <AnimatedReveal delay={0.12}>
              <p className="lead text-ink">{community.lead}</p>
            </AnimatedReveal>
            <AnimatedReveal delay={0.22} className="mt-4">
              <p className="body-lg text-ink/75">{community.body}</p>
            </AnimatedReveal>
          </div>
        </div>

        <div className="community-nature-images mt-9 lg:mt-10">
          <ImageReveal
            image={images.landscape}
            sizes="(min-width: 1024px) 54vw, 92vw"
            from="bottom"
            className="community-nature-main"
          />
          <div className="community-nature-supports">
            <ImageReveal
              image={images.trail}
              sizes="(min-width: 1024px) 20vw, 44vw"
              from="top"
              delay={0.16}
              zoomOnHover
              className="community-nature-trail"
            />
            <ImageReveal
              image={images.lifestyle}
              sizes="(min-width: 1024px) 20vw, 44vw"
              from="bottom"
              delay={0.3}
              zoomOnHover
              className="community-nature-life"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}