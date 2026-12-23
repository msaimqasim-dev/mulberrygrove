import { useEffect, useState } from "react";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Container } from "@/components/ui/Container";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { content } from "@/data/content";
import { siteImages } from "@/data/siteImages";
import { useInView } from "@/hooks/useInView";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

function LakeVideo({ src, poster }: { src: string; poster: string }) {
  const { ref, inView } = useInView<HTMLVideoElement>({ rootMargin: "0px", once: false });
  const [hasPlayed, setHasPlayed] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!inView || !video) return;
    video.play().catch(() => {
      // Keep the still frame visible when autoplay is unavailable.
    });
    return () => video.pause();
  }, [inView, ref]);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      style={{ opacity: hasPlayed ? 1 : 0 }}
      src={inView || hasPlayed ? src : undefined}
      poster={poster}
      autoPlay={inView}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      onPlaying={() => setHasPlayed(true)}
      onError={() => setHasPlayed(false)}
    />
  );
}

export function CommunityNatureSection() {
  const { community } = content;
  const images = siteImages.communityPage.nature;
  const reduced = usePrefersReducedMotion();

  return (
    <section className="community-page-section bg-paper" aria-labelledby="community-nature-heading">
      <Container>
        <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-8">
          <SectionHeading id="community-nature-heading" className="text-navy lg:col-span-7">
            {community.heading}
          </SectionHeading>
          <div className="lg:col-span-5 lg:pt-1">
            <AnimatedReveal delay={0.12}>
              <p className="lead text-ink">{community.lead}</p>
            </AnimatedReveal>
            <AnimatedReveal delay={0.22} className="mt-4">
              <p className="body-lg text-ink/75">{community.body}</p>
            </AnimatedReveal>
          </div>
        </div>

        <div className="community-nature-images mt-9 lg:mt-10">
          <ImageReveal
            image={images.video.poster}
            sizes="(min-width: 1024px) 54vw, 92vw"
            from="bottom"
            className="community-nature-main"
            mediaOverlay={!reduced && <LakeVideo src={images.video.src} poster={images.video.poster.src} />}
          />
          <div className="community-nature-supports">
            <ImageReveal
              image={images.trail}
              sizes="(min-width: 1024px) 20vw, 44vw"
              from="top"
              delay={0.16}
              zoomOnHover
              className="community-nature-trail"
            />
            <ImageReveal
              image={images.lifestyle}
              sizes="(min-width: 1024px) 20vw, 44vw"
              from="bottom"
              delay={0.3}
              zoomOnHover
              className="community-nature-life"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
