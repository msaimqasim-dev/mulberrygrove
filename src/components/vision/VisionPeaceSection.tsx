import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Container } from "@/components/ui/Container";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { content } from "@/data/content";
import { siteImages } from "@/data/siteImages";

/**
 * VISION 02 — PEACE OF PLACE
 * Halston + Avéon asymmetric two-column editorial composition:
 * heading, complete approved paragraph, one large landscape photograph,
 * and one smaller supporting nature photograph revealed through vertical masks.
 */
export function VisionPeaceSection() {
  const { peaceOfPlace } = content.visionPage;
  const images = siteImages.visionPage.peace;

  return (
    <section className="vision-section bg-white" aria-labelledby="vision-peace-heading">
      <Container>
        <div className="grid items-center gap-y-10 lg:grid-cols-12 lg:gap-x-10">
          {/* Editorial column + smaller supporting nature frame */}
          <div className="lg:col-span-5">
            <SectionHeading id="vision-peace-heading" className="text-navy">
              {peaceOfPlace.heading}
            </SectionHeading>
            <AnimatedReveal delay={0.12} className="mt-6 flex items-center">
              <span aria-hidden="true" className="h-px w-12 bg-gold" />
            </AnimatedReveal>
            <AnimatedReveal delay={0.18} className="mt-6 max-w-[33rem]">
              <p className="body-lg text-ink/80">{peaceOfPlace.body}</p>
            </AnimatedReveal>

            <div className="mt-7 hidden lg:block lg:w-[58%]">
              <ImageReveal
                image={images.secondary}
                sizes="22vw"
                from="top"
                delay={0.24}
                className="aspect-[16/10] w-full"
              />
            </div>
          </div>

          {/* Dominant landscape photograph (+ asymmetric mobile supporting inset) */}
          <div className="lg:col-span-7 lg:pl-6">
            <ImageReveal
              image={images.primary}
              sizes="(min-width: 1024px) 54vw, 92vw"
              from="bottom"
              delay={0.1}
              className="aspect-[3/2] w-full"
            />
            <div className="ml-auto mt-4 w-[58%] sm:w-[46%] lg:hidden">
              <ImageReveal
                image={images.secondary}
                sizes="52vw"
                from="top"
                delay={0.2}
                className="aspect-[16/10] w-full"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
