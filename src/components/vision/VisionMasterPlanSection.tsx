import { useState, type CSSProperties } from "react";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { ExpandIcon } from "@/components/ui/Icons";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { Lightbox } from "@/components/ui/Lightbox";
import { PrimaryLink } from "@/components/ui/PrimaryLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { content } from "@/data/content";
import { siteImages } from "@/data/siteImages";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/utils/cn";

/**
 * VISION 03 — MASTER PLAN
 * Halston-inspired architectural presentation on warm off-white paper.
 * Displays the complete Mulberry Grove Master Plan prominently alongside
 * the three approved statistics and opens an accessible enlarged viewer.
 */
export function VisionMasterPlanSection() {
  const { masterPlan } = content.visionPage;
  const plan = siteImages.visionPage.masterplan;
  const [open, setOpen] = useState(false);
  const stats = useInView<HTMLDListElement>({ threshold: 0.25 });

  return (
    <section className="vision-section bg-paper" aria-labelledby="vision-masterplan-heading">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--rule)] pb-7 lg:pb-8">
          <SectionHeading id="vision-masterplan-heading" className="text-navy">
            {masterPlan.heading}
          </SectionHeading>
          <AnimatedReveal delay={0.15}>
            <PrimaryLink variant="navy" onClick={() => setOpen(true)}>
              {masterPlan.cta.label}
            </PrimaryLink>
          </AnimatedReveal>
        </div>

        <div className="mt-10 grid items-center gap-y-12 lg:mt-12 lg:grid-cols-12 lg:gap-x-10">
          {/* Complete Mulberry Grove Master Plan sheet */}
          <div className="lg:col-span-7">
            <AnimatedReveal>
              <button
                type="button"
                className="vision-plan-sheet group"
                aria-haspopup="dialog"
                aria-label={`${masterPlan.cta.label} — ${masterPlan.planTitle}`}
                onClick={() => setOpen(true)}
              >
                <ImageReveal
                  image={plan}
                  sizes="(min-width: 1024px) 34vw, 82vw"
                  from="bottom"
                  className="vision-plan-sheet__frame"
                />
                <span
                  aria-hidden="true"
                  className="vision-plan-sheet__badge"
                >
                  <ExpandIcon />
                </span>
              </button>
            </AnimatedReveal>
          </div>

          {/* Three approved development statistics */}
          <div className="lg:col-span-5 lg:col-start-8">
            <dl
              ref={stats.ref}
              className={cn("rg divide-y divide-[var(--rule)] border-y border-[var(--rule)]", stats.inView && "is-visible")}
            >
              {masterPlan.stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="relative flex items-baseline justify-between gap-6 py-6 lg:py-7"
                  style={{ "--d": `${0.12 + i * 0.14}s` } as CSSProperties}
                >
                  <span aria-hidden="true" className="rg-line absolute inset-x-0 -top-px h-px bg-navy/35" />
                  <dd className="rg-rise flex items-baseline gap-3 font-display text-[clamp(2.75rem,4.4vw,4.25rem)] leading-none text-navy">
                    {stat.prefix && (
                      <span className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-ink/65">
                        {stat.prefix}
                      </span>
                    )}
                    <CountUp value={stat.value} />
                  </dd>
                  <dt className="rg-rise rg-late text-right text-xs font-medium uppercase tracking-[0.18em] text-ink/75">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>

      <Lightbox open={open} onClose={() => setOpen(false)} image={plan} label={masterPlan.planTitle} />
    </section>
  );
}
