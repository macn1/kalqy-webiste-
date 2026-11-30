import { useEffect } from "react";
import { SchoolsIntro } from "@/components/for-schools/SchoolsIntro";
import { SchoolsSession } from "@/components/for-schools/SchoolsSession";
import { SchoolsChecklist } from "@/components/for-schools/SchoolsChecklist";
import { SchoolsExperiences } from "@/components/for-schools/SchoolsExperiences";
import { SchoolsEnquiry } from "@/components/for-schools/SchoolsEnquiry";
import { SchoolBuddy } from "@/components/for-schools/SchoolBuddy";
import { SCHOOLS_IMG, schoolFaqs } from "@/components/for-schools/schoolsData";
import { HowFaq } from "@/components/how-it-works/HowFaq";
import { ReviewsSection } from "@/components/home/ReviewsClosing";
import { pageMeta } from "@/utils/metadata";

export const metadata = pageMeta(
  "Kalqy for schools and educators",
  "Bring movement-based learning to classrooms, preschools and early learning centers. Plan your setup, explore experiences and request a demo.",
  "/schools",
);

export default function SchoolsPage() {
  // Same hook the home and for-parents pages use: it switches the shared header and footer to their tablet / mobile layouts.
  useEffect(() => {
    document.body.classList.add("home-tablet", "fp-page", "fs-page");
    return () => document.body.classList.remove("home-tablet", "fp-page", "fs-page");
  }, []);
  return (
    <div className="hw fp fs">
      <SchoolsIntro />
      <SchoolsSession />
      <SchoolsChecklist />
      <SchoolsExperiences />
      <HowFaq faqs={schoolFaqs} title="Before we get started." wave="faq-wave.svg" bgBase={SCHOOLS_IMG} />
      <ReviewsSection />
      <SchoolsEnquiry />
      <SchoolBuddy />
    </div>
  );
}
