import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Container } from "@/components/ui/Container";
import { SiteImg } from "@/components/ui/SiteImg";
import { content } from "@/data/content";
import { siteImages } from "@/data/siteImages";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * RESIDENTIAL 01 — HERO
 * One client residential aerial (~70vh desktop), restrained overlay and the
 * single approved heading. Entrance: image settles from a soft zoom, a gold
 * rule draws, the heading rises, then a hairline fades in. No subheading.
 */
export function ResidentialHero() {
  const { hero } = content.residentialPage;
  const image = siteImages.residentialPage.hero;
  const rootRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;
    let started = false;
    let fallback = 0;

    const ctx = gsap.context(() => {
      gsap.set("[data-rhero-media]", { autoAlpha: 0, scale: 1.08 });
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .fromTo("[data-rhero-rule]", { scaleX: 0 }, { scaleX: 1, duration: 1.1 }, 0.1)
        .fromTo("[data-rhero-heading]", { yPercent: 112 }, { yPercent: 0, duration: 1.15 }, 0.25)
        .fromTo("[data-rhero-line]", { scaleX: 0, autoAlpha: 0 }, { scaleX: 1, autoAlpha: 1, duration: 1.2 }, 0.6);
    }, root);

    const reveal = () => {
      if (started) return;
      started = true;
      window.clearTimeout(fallback);
      ctx.add(() => gsap.to("[data-rhero-media]", { autoAlpha: 1, scale: 1, duration: 1.9, ease: "power2.out" }));
    };

    const img = mediaRef.current?.querySelector("img");
    if (img && img.complete && img.naturalWidth > 0) reveal();
    else {
      img?.addEventListener("load", reveal, { once: true });
      fallback = window.setTimeout(reveal, 1400);
    }

    return () => {
      window.clearTimeout(fallback);
      img?.removeEventListener("load", reveal);
      ctx.revert();
    };
  }, [reduced]);

  return (
    <section ref={rootRef} className="residential-hero on-dark" aria-labelledby="residential-page-heading">
      <div ref={mediaRef} data-rhero-media className="absolute inset-0">
        <SiteImg image={image} sizes="100vw" loading="eager" fetchPriority="high" className="h-full w-full object-cover" />
      </div>
      <div aria-hidden="true" className="vision-hero__overlay" />

      <Container className="relative z-10 flex h-full flex-col justify-end pb-[clamp(2.25rem,6vh,4rem)] pt-28">
        <span data-rhero-rule aria-hidden="true" className="hero-rule" />
        <h1 id="residential-page-heading" className="display-hero">
          <span className="hero-line-mask">
            <span data-rhero-heading className="block">
              {hero.heading}
            </span>
          </span>
        </h1>
        <div data-rhero-line aria-hidden="true" className="mt-6 h-px w-full origin-left bg-white/25 md:mt-8" />
      </Container>
    </section>
  );
}
