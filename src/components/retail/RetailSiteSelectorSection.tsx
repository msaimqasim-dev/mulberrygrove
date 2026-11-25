import { useState } from "react";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Container } from "@/components/ui/Container";
import { ExpandIcon } from "@/components/ui/Icons";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { Lightbox } from "@/components/ui/Lightbox";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { content } from "@/data/content";
import { siteImages } from "@/data/siteImages";

export function RetailSiteSelectorSection() {
  const { selector } = content.retailPage;
  const image = siteImages.retailPage.siteSelector;
  const [open, setOpen] = useState(false);

  return (
    <section className="retail-section bg-paper" aria-labelledby="retail-selector-heading">
      <Container>
        <div className="retail-selector-heading flex items-end justify-between gap-6 border-b border-[var(--rule)] pb-7 lg:pb-8">
          <SectionHeading id="retail-selector-heading" className="text-navy">
            {selector.heading}
          </SectionHeading>
          <AnimatedReveal delay={0.12} className="hidden lg:block">
            <span aria-hidden="true" className="block h-px w-[5.5rem] bg-navy/40" />
          </AnimatedReveal>
        </div>

        <AnimatedReveal className="mt-9 lg:mt-10">
          <button
            type="button"
            className="retail-selector"
            aria-label="Commercial Site Selector — enlarge"
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
          >
            <ImageReveal
              image={image}
              sizes="(min-width: 1024px) 100vw, 92vw"
              from="bottom"
              className="retail-selector__frame"
            />
            <span aria-hidden="true" className="retail-selector__control">
              <ExpandIcon />
            </span>
          </button>
        </AnimatedReveal>
      </Container>

      <Lightbox open={open} onClose={() => setOpen(false)} image={image} label={selector.heading} zoomWidth="min(1250px, 230vw)" />
    </section>
  );
}
