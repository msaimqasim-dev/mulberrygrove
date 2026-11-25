import { useEffect, useRef, type CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { ArrowUpRight } from "@/components/ui/Icons";
import { content } from "@/data/content";
import { contact } from "@/data/siteConfig";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function RetailContactSection() {
  const { contact: section } = content.retailPage;
  const { a11y } = content;
  const rootRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        root.classList.add("is-shown");
        observer.disconnect();
      }
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.15 });
    observer.observe(root);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <section ref={rootRef} className="retail-section retail-contacts on-dark bg-navy text-white" aria-labelledby="retail-contacts-heading">
      <Container>
        <div className="retail-contacts__heading">
          <h2 id="retail-contacts-heading" className="retail-contacts__title display-md">{section.heading}</h2>
          <span aria-hidden="true" className="retail-contacts__rule" />
          <p className="retail-contacts__company mt-4 font-display text-xl leading-snug text-white/95">{contact.company}</p>
        </div>

        <div className="retail-contacts__grid">
          {contact.people.map((person, index) => (
            <div key={person.email} className="retail-contact-person" style={{ "--d": `${(index + 1) * 0.16}s` } as CSSProperties}>
              <h3 className="retail-contact-person__name display-md">{person.name}</h3>
              <p className="retail-contact-person__role eyebrow mt-3 text-gold">{person.title}</p>
              <div className="retail-contact-person__lines">
                <a href={person.phoneHref} className="retail-contact-line">
                  <span className="retail-contact-line__label">Phone</span>
                  <span>{person.phoneDisplay}</span>
                </a>
                <a href={`mailto:${person.email}`} className="retail-contact-line retail-contact-line--email">
                  <span className="retail-contact-line__label">Email</span>
                  <span className="break-all">{person.email}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <a href={contact.website} target="_blank" rel="noopener noreferrer" className="retail-contact-website">
          Website<ArrowUpRight size={18} className="text-gold" />
          <span className="sr-only"> {a11y.newTab}</span>
        </a>
      </Container>
    </section>
  );
}
