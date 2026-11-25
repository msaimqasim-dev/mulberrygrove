import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Container } from "@/components/ui/Container";
import { SiteImg } from "@/components/ui/SiteImg";
import { content } from "@/data/content";
import { siteImages } from "@/data/siteImages";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * CONTACT 01 — HERO
 * One client aerial photograph (~50vh desktop), restrained overlay and the
 * single approved heading. Entrance: image settles from a soft zoom, a gold
 * rule draws, the heading rises, then a hairline fades in. No subheading.
 */
export function ContactHero() {
  const { hero } = content.contactPage;
  const image = siteImages.contactPage.hero;
  const rootRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;
    let revealed = false;
    let fallback = 0;

    const ctx = gsap.context(() => {
      gsap.set("[data-cho-media]", { opacity: 0, scale: 1.07 });
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .fromTo("[data-cho-rule]", { scaleX: 0 }, { scaleX: 1, duration: 1.05 }, 0.1)
        .fromTo("[data-cho-heading]", { yPercent: 112 }, { yPercent: 0, duration: 1.1 }, 0.25)
        .fromTo("[data-cho-line]", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 1.1 }, 0.55);
    }, root);

    // The text never waits for the photograph; only the media reveal does.
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      window.clearTimeout(fallback);
      ctx.add(() => {
        gsap.to("[data-cho-media]", { opacity: 1, scale: 1, duration: 1.8, ease: "power2.out" });
      });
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
    <section ref={rootRef} className="contact-hero on-dark" aria-labelledby="contact-page-heading">
      <div ref={mediaRef} data-cho-media className="absolute inset-0">
        <SiteImg
          image={image}
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          width={1920}
          height={1280}
          className="h-full w-full object-cover"
        />
      </div>
      <div aria-hidden="true" className="contact-hero__overlay" />
      <Container className="relative z-10 flex h-full flex-col justify-end pb-[clamp(2.25rem,6vh,3.5rem)] pt-28">
        <span data-cho-rule aria-hidden="true" className="hero-rule" />
        <h1 id="contact-page-heading" className="display-hero">
          <span className="hero-line-mask">
            <span data-cho-heading className="block">
              {hero.heading}
            </span>
          </span>
        </h1>
        <div data-cho-line aria-hidden="true" className="mt-6 h-px w-full origin-left bg-white/25 md:mt-8" />
      </Container>
    </section>
  );
}
