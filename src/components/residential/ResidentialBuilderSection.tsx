import type { CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { PrimaryLink } from "@/components/ui/PrimaryLink";
import { content } from "@/data/content";
import { siteImages } from "@/data/siteImages";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/utils/cn";

type Builder = (typeof content.residentialPage.builders)[number];

interface Props {
  builder: Builder;
  /** "image-left" (Stone Martin) or "image-right" (Greystone). */
  layout: "image-left" | "image-right";
  tone?: "white" | "paper";
}

/**
 * RESIDENTIAL 03 / 04 — COMPANY FEATURE
 * Monolith-style 55/45 image/text split. The photograph unmasks from its own
 * outer edge (left or right), the text column staggers in, the image zooms
 * gently on hover and the CTA arrow shifts. One component, mirrored, so both
 * companies share identical spacing and hierarchy.
 */
export function ResidentialBuilderSection({ builder, layout, tone = "white" }: Props) {
  const image = siteImages.residentialPage[builder.imageKey];
  const text = useInView<HTMLDivElement>({ threshold: 0.2 });
  const imageLeft = layout === "image-left";
  const headingId = `${builder.id}-heading`;

  return (
    <section
      id={builder.id}
      className={cn("residential-section", tone === "paper" ? "bg-paper" : "bg-white")}
      aria-labelledby={headingId}
    >
      <Container>
        <div className="grid items-center gap-y-10 lg:grid-cols-12 lg:gap-x-8">
          <div className={cn("lg:col-span-7", imageLeft ? "lg:order-1" : "lg:order-2")}>
            <ImageReveal
              image={image}
              sizes="(min-width: 1024px) 54vw, 92vw"
              from={imageLeft ? "left" : "right"}
              zoomOnHover
              className={cn("residential-feature__image", builder.imageKey === "stoneMartin" && "residential-feature__image--contain")}
            />
          </div>

          <div
            ref={text.ref}
            className={cn(
              "rg lg:col-span-5",
              imageLeft ? "lg:order-2 lg:pl-[clamp(1rem,3vw,3.5rem)]" : "lg:order-1 lg:pr-[clamp(1rem,3vw,3.5rem)]",
              text.inView && "is-visible",
            )}
          >
            <div className="relative pt-6">
              <span aria-hidden="true" className="rg-line absolute inset-x-0 top-0 h-px bg-navy/30" />
              <p className="rg-rise eyebrow text-navy" style={{ "--d": "0.15s" } as CSSProperties}>
                {builder.label}
              </p>
            </div>
            <h2
              id={headingId}
              className="rg-rise residential-builder-heading mt-5 text-navy"
              style={{ "--d": "0.25s" } as CSSProperties}
            >
              {builder.company}
            </h2>
            <p className="rg-rise body-lg mt-6 max-w-[34rem] text-ink/80" style={{ "--d": "0.38s" } as CSSProperties}>
              {builder.body}
            </p>
            <div className="rg-rise mt-8" style={{ "--d": "0.5s" } as CSSProperties}>
              <PrimaryLink href={builder.cta.href} variant="navy" external srSuffix={builder.company}>
                {builder.cta.label}
              </PrimaryLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
