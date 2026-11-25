import { Fragment, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Container } from "@/components/ui/Container";
import { SiteImg } from "@/components/ui/SiteImg";
import { content } from "@/data/content";
import { siteImages } from "@/data/siteImages";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * VISION 01 — HERO
 * Single authentic Mulberry Grove aerial development photograph (~78vh desktop),
 * minimal Halston-inspired editorial framing, and Brixsa-inspired zoom-out entrance.
 */
export function VisionHero() {
  const { hero } = content.visionPage;
  const image = siteImages.visionPage.hero;
  const rootRef = useRef<HTMLElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;

    let revealed = false;
    let fallback = 0;

    const ctx = gsap.context(() => {
      gsap.set("[data-vhero-media]", { autoAlpha: 0, scale: 1.07 });
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo("[data-vhero-rule]", { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "expo.out" }, 0.1)
        .fromTo("[data-vhero-heading]", { yPercent: 112 }, { yPercent: 0, duration: 1.1, ease: "expo.out" }, 0.25)
        .fromTo("[data-vhero-divider]", { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "expo.out" }, 0.55)
        .fromTo("[data-vhero-sub]", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.85 }, 0.75);
    }, root);

    const revealMedia = () => {
      if (revealed) return;
      revealed = true;
      window.clearTimeout(fallback);
      ctx.add(() => {
        gsap.to("[data-vhero-media]", { autoAlpha: 1, scale: 1, duration: 1.9, ease: "power2.out" });
      });
    };

    const img = imgWrapRef.current?.querySelector("img");
    if (img && img.complete && img.naturalWidth > 0) {
      revealMedia();
    } else {
      img?.addEventListener("load", revealMedia, { once: true });
      fallback = window.setTimeout(revealMedia, 1400);
    }

    return () => {
      window.clearTimeout(fallback);
      img?.removeEventListener("load", revealMedia);
      ctx.revert();
    };
  }, [reduced]);

  return (
    <section ref={rootRef} className="vision-hero on-dark" aria-labelledby="vision-page-heading">
      <div ref={imgWrapRef} data-vhero-media className="absolute inset-0">
        <SiteImg
          image={image}
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
      </div>
      <div aria-hidden="true" className="vision-hero__overlay" />

      <Container className="relative z-10 flex h-full flex-col justify-end pb-[clamp(2.25rem,5vh,3.75rem)] pt-28">
        <span data-vhero-rule aria-hidden="true" className="hero-rule" />
        <h1 id="vision-page-heading" className="display-hero">
          <span className="hero-line-mask">
            <span data-vhero-heading className="block">
              {hero.heading}
            </span>
          </span>
        </h1>

        <div
          data-vhero-divider
          aria-hidden="true"
          className="mt-6 h-px w-full origin-left bg-white/25 md:mt-8"
        />

        <p data-vhero-sub className="hero-sub mt-4 max-w-[60rem] text-white/90 md:mt-5">
          {hero.supportingParts.map((part, i) => (
            <Fragment key={part}>
              {i > 0 && (
                <>
                  {" "}
                  <span className="hero-sub__sep">{hero.supportingSeparator.trim()}</span>{" "}
                </>
              )}
              <span className="whitespace-nowrap">{part}</span>
            </Fragment>
          ))}
        </p>
      </Container>
    </section>
  );
}
