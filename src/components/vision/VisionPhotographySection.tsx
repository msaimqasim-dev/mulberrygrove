import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Container } from "@/components/ui/Container";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";
import { SiteImg } from "@/components/ui/SiteImg";
import { content } from "@/data/content";
import { siteImages } from "@/data/siteImages";
import { cn } from "@/utils/cn";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * VISION 04 — DEVELOPMENT PHOTOGRAPHY
 * Compact selected-work gallery presenting authentic Mulberry Grove aerial
 * photographs from earlier groundwork through recent construction:
 *  • One large featured aerial stage with smooth crossfade + gentle zoom
 *  • Accompanying thumbnail frames showing all stages simultaneously
 *  • Subtle progress line, previous/next buttons, keyboard arrows, and touch swipe
 *  • Zero invented dates, captions, phases, or unapproved headlines
 */
export function VisionPhotographySection() {
  const slides = siteImages.visionPage.photography;
  const { photography } = content.visionPage;
  const [active, setActive] = useState(0);
  const swipeRef = useRef<{ x: number; y: number } | null>(null);

  const count = slides.length;
  const goTo = (target: number) => {
    setActive(((target % count) + count) % count);
  };
  const next = () => goTo(active + 1);
  const previous = () => goTo(active - 1);

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      previous();
    }
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    swipeRef.current = e.pointerType === "mouse" ? null : { x: e.clientX, y: e.clientY };
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const start = swipeRef.current;
    swipeRef.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      if (dx < 0) next();
      else previous();
    }
  };

  return (
    <section
      className="vision-section bg-white"
      aria-labelledby="vision-photography-heading"
      onKeyDown={onKeyDown}
    >
      <Container>
        <h2 id="vision-photography-heading" className="sr-only">
          {photography.srHeading}
        </h2>

        <AnimatedReveal>
          <div
            role="group"
            aria-roledescription="carousel"
            aria-label={photography.galleryLabel}
            className="grid gap-3.5 lg:grid-cols-12 lg:gap-5"
          >
            {/* Featured large aerial image */}
            <div
              className="vision-gallery-stage lg:col-span-9"
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={() => {
                swipeRef.current = null;
              }}
            >
              {slides.map((slide, i) => (
                <figure
                  key={slide.id}
                  aria-hidden={i !== active}
                  className={cn("vision-gallery-stage__slide", i === active && "is-active")}
                >
                  <SiteImg
                    image={slide}
                    sizes="(min-width: 1024px) 70vw, 94vw"
                    loading={i === 0 ? "eager" : "lazy"}
                  />
                </figure>
              ))}
            </div>

            {/* Accompanying aerial photographs (thumbnails) */}
            <ul className="grid grid-cols-4 gap-2.5 sm:gap-3.5 lg:col-span-3 lg:grid-cols-1 lg:grid-rows-4 lg:gap-3.5">
              {slides.map((slide, i) => {
                const isCurrent = i === active;
                return (
                  <li key={slide.id} className="min-h-0">
                    <button
                      type="button"
                      className={cn("vision-gallery-thumb", isCurrent && "is-active")}
                      aria-label={`${content.a11y.slideOf(i + 1, count)}: ${slide.alt}`}
                      aria-current={isCurrent ? "true" : undefined}
                      onClick={() => goTo(i)}
                    >
                      <img
                        src={slide.thumbSrc ?? slide.src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                      />
                      <span aria-hidden="true" className="vision-gallery-thumb__num">
                        {pad(i + 1)}
                      </span>
                      <span aria-hidden="true" className="vision-gallery-thumb__bar" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Minimal interface bar: counter, subtle progress line, prev/next */}
          <div className="mt-6 flex items-center gap-5 md:mt-7 md:gap-8">
            <p className="shrink-0 font-display text-2xl leading-none text-navy tabular-nums" aria-live="polite">
              <span className="sr-only">
                {content.a11y.slideOf(active + 1, count)}: {slides[active].alt}
              </span>
              <span aria-hidden="true">
                {pad(active + 1)}
                <span className="mx-2 text-ink/35">/</span>
                <span className="text-ink/50">{pad(count)}</span>
              </span>
            </p>

            <div className="gallery__progress flex-1" aria-hidden="true">
              <span style={{ transform: `scaleX(${(active + 1) / count})` }} />
            </div>

            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                className="icon-btn"
                aria-label={content.a11y.previous}
                onClick={previous}
              >
                <ArrowLeft />
              </button>
              <button
                type="button"
                className="icon-btn"
                aria-label={content.a11y.next}
                onClick={next}
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </AnimatedReveal>
      </Container>
    </section>
  );
}
