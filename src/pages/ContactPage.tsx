import "@/styles/contact.css";
import { ContactDirectory } from "@/components/contact/ContactDirectory";
import { ContactFormSection } from "@/components/contact/ContactFormSection";
import { ContactHero } from "@/components/contact/ContactHero";

export function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactDirectory />
      <ContactFormSection />
    </>
  );
}
