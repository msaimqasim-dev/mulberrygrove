import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Container } from "@/components/ui/Container";
import { SiteImg } from "@/components/ui/SiteImg";
import { content } from "@/data/content";
import { siteImages } from "@/data/siteImages";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function RetailHero() {
  const { hero } = content.retailPage;
  const image = siteImages.retailPage.hero;
  const rootRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;
    let revealed = false;
    let fallback = 0;
    const ctx = gsap.context(() => {
      gsap.set("[data-rhero-media]", { opacity: 0, scale: 1.06 });
      gsap.timeline({ defaults: { ease: "expo.out" } })
        .fromTo("[data-rhero-rule]", { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0.1)
        .fromTo("[data-rhero-heading]", { yPercent: 112 }, { yPercent: 0, duration: 1.15 }, 0.25)
        .fromTo("[data-rhero-line]", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 1.1 }, 0.58);
    }, root);
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      window.clearTimeout(fallback);
      ctx.add(() => gsap.to("[data-rhero-media]", { opacity: 1, scale: 1, duration: 1.85, ease: "power2.out" }));
    };
    const img = mediaRef.current?.querySelector("img");
    if (img?.complete && img.naturalWidth > 0) reveal();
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
    <section ref={rootRef} className="retail-hero on-dark" aria-labelledby="retail-page-heading">
      <div ref={mediaRef} data-rhero-media className="absolute inset-0">
        <SiteImg image={image} sizes="max(100vw, 34rem, 86svh)" loading="eager" fetchPriority="high" width={5309} height={4103} className="h-full w-full object-cover" />
      </div>
      <div aria-hidden="true" className="retail-hero__overlay" />
      <Container className="retail-hero__content">
        <span data-rhero-rule aria-hidden="true" className="hero-rule" />
        <h1 id="retail-page-heading" className="display-hero">
          <span className="hero-line-mask">
            <span data-rhero-heading className="block">{hero.heading}</span>
          </span>
        </h1>
        <div data-rhero-line aria-hidden="true" className="mt-6 h-px w-full origin-left bg-white/25 md:mt-8" />
      </Container>
    </section>
  );
}
