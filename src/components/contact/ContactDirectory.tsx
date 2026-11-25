import type { CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { ArrowUpRight } from "@/components/ui/Icons";
import { content } from "@/data/content";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/utils/cn";

function CompanyWebsite({ href, company }: { href: string; company: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="contact-dir__website"
    >
      <span className="text-link pb-1">
        {content.footer.websiteLabel}
        <span className="sr-only"> — {company}</span>
      </span>
      <ArrowUpRight size={16} className="text-gold" />
      <span className="sr-only"> {content.a11y.newTab}</span>
    </a>
  );
}

/**
 * CONTACT 02 — CONTACT DIRECTORY
 * Three clearly distinguished company columns using only client-verified
 * details: Woodruff (general & commercial), Stone Martin (single-family),
 * Greystone (apartments). Columns stagger in; vertical dividers draw into
 * view. All details stay readable without hover. Each company website link
 * follows its contact details.
 */
export function ContactDirectory() {
  const { directory } = content.contactPage;
  const { ref, inView } = useInView<HTMLUListElement>({ threshold: 0.12 });

  return (
    <section className="contact-section bg-white" aria-label="Contact information">
      <Container>
        <ul ref={ref} className={cn("contact-dir", inView && "is-visible")}>
          {directory.groups.map((group, i) => (
            <li
              key={group.id}
              className="contact-dir__item"
              style={{ "--d": `${0.1 + i * 0.16}s` } as CSSProperties}
            >
              <p className="contact-dir__eyebrow eyebrow text-navy">{group.category}</p>
              <h2 className="contact-dir__company display-md mt-4 text-navy">{group.company}</h2>

              <div className="contact-dir__people">
                {group.people.map((person) => (
                  <div key={person.email} className="contact-dir__person">
                    <p className="contact-dir__name">{person.name}</p>
                    {person.title && <p className="contact-dir__title">{person.title}</p>}
                    <p className="mt-2">
                      <a href={person.phoneHref} className="contact-dir__link">
                        {person.phoneDisplay}
                      </a>
                    </p>
                    <p>
                      <a href={`mailto:${person.email}`} className="contact-dir__link contact-dir__link--email">
                        {person.email}
                      </a>
                    </p>
                  </div>
                ))}
              </div>

              {"generalEmail" in group && group.generalEmail && (
                <p className="contact-dir__general">
                  <a href={`mailto:${group.generalEmail}`} className="contact-dir__link contact-dir__link--email">
                    {group.generalEmail}
                  </a>
                </p>
              )}

              <CompanyWebsite href={group.website} company={group.company} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
