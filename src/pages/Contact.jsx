import { useEffect } from "react";
import { ContactIntro } from "@/components/contact/ContactIntro";
import { ContactMain } from "@/components/contact/ContactMain";
import { ContactStates } from "@/components/contact/ContactStates";
import { pageMeta } from "@/utils/metadata";

export const metadata = pageMeta(
  "Contact Kalqy",
  "Get in touch with Kalqy by email, phone or the enquiry form. Ask a question, discuss your school or request a demonstration.",
  "/contact",
);

export default function ContactPage() {
  // Same hook the home, for-parents and schools pages use: it switches the shared header and footer to their tablet / mobile layouts.
  useEffect(() => {
    document.body.classList.add("home-tablet", "fp-page", "ct-page");
    return () => document.body.classList.remove("home-tablet", "fp-page", "ct-page");
  }, []);
  return (
    <div className="hw fp ct">
      <ContactIntro />
      <ContactMain />
      <ContactStates />
    </div>
  );
}
