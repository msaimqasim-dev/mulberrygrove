import { useState } from "react";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Container } from "@/components/ui/Container";
import { ExpandIcon } from "@/components/ui/Icons";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { Lightbox } from "@/components/ui/Lightbox";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { content } from "@/data/content";
import { siteImages } from "@/data/siteImages";

export function CommunityLocationSection() {
  const { location, communityPage, a11y } = content;
  const map = siteImages.communityPage.locationMap;
  const [open, setOpen] = useState(false);

  return (
    <section className="community-page-section bg-white" aria-labelledby="community-location-heading">
      <Container>
        <div className="grid items-center gap-y-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-6">
            <SectionHeading id="community-location-heading" className="text-navy">
              {location.heading}
            </SectionHeading>
            <AnimatedReveal delay={0.15} className="mt-7 lg:mt-8">
              <p className="body-lg max-w-[36rem] text-ink/80">{location.body}</p>
            </AnimatedReveal>
            <AnimatedReveal delay={0.25} className="mt-8 lg:mt-9">
              <ul className="grid grid-cols-2 gap-x-6 border-t border-[var(--rule)]">
                {communityPage.locationDetails.map((detail) => (
                  <li key={detail} className="border-b border-[var(--rule)] py-4 font-display text-xl leading-snug text-navy">
                    {detail}
                  </li>
                ))}
              </ul>
            </AnimatedReveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <button
              type="button"
              className="community-map-button"
              aria-label={`${location.mapTitle}: ${a11y.zoom}`}
              aria-haspopup="dialog"
              onClick={() => setOpen(true)}
            >
              <ImageReveal
                image={map}
                sizes="(min-width: 1024px) 38vw, 92vw"
                from="right"
                className="community-page-map-frame aspect-[695/915] w-full"
              />
              <span aria-hidden="true" className="community-map-button__control">
                <ExpandIcon />
              </span>
            </button>
          </div>
        </div>
      </Container>

      <Lightbox open={open} onClose={() => setOpen(false)} image={map} label={location.mapTitle} zoomWidth="min(1390px, 220vw)" />
    </section>
  );
}