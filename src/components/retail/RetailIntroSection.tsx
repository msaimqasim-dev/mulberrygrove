import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Container } from "@/components/ui/Container";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { content } from "@/data/content";
import { siteImages } from "@/data/siteImages";

export function RetailIntroSection() {
  const { intro } = content.retailPage;
  const image = siteImages.retailPage.businessCenter;

  return (
    <section className="retail-section bg-white" aria-labelledby="retail-intro-heading">
      <Container>
        <div className="retail-intro-grid">
          <div className="retail-intro-heading">
            <SectionHeading id="retail-intro-heading" className="text-navy">
              {intro.heading}
            </SectionHeading>
            <AnimatedReveal delay={0.12} className="mt-6">
              <span aria-hidden="true" className="block h-px w-12 bg-gold" />
            </AnimatedReveal>
          </div>
          <div className="retail-intro-body">
            <AnimatedReveal delay={0.16}>
              <p className="body-lg text-ink/80">{intro.body}</p>
            </AnimatedReveal>
            <ImageReveal
              image={image}
              sizes="(min-width: 1024px) 52vw, 92vw"
              from="top"
              delay={0.24}
              className="retail-intro-photo"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
