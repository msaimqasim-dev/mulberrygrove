import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { content } from "@/data/content";

/**
 * RESIDENTIAL 02 — COME HOME
 * Halston-style editorial split: large serif heading left, the approved
 * paragraph right. Heading rises from a mask; paragraph fades in after it.
 */
export function ResidentialIntroSection() {
  const { intro } = content.residentialPage;

  return (
    <section className="residential-section bg-white" aria-labelledby="residential-intro-heading">
      <Container>
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5">
            <SectionHeading id="residential-intro-heading" className="text-navy">
              {intro.heading}
            </SectionHeading>
            <AnimatedReveal delay={0.1} className="mt-6">
              <span aria-hidden="true" className="block h-px w-12 bg-gold" />
            </AnimatedReveal>
          </div>
          <AnimatedReveal delay={0.2} className="lg:col-span-6 lg:col-start-7 lg:pt-3">
            <p className="lead text-ink">{intro.body}</p>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  );
}
