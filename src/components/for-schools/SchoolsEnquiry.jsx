import { Slide, Words } from "@/components/motion/playful";
import { Reveal } from "@/components/motion/primitives";
import { HowBg, light } from "@/components/how-it-works/HowBg";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { site } from "@/data/site";
import { SCHOOLS_IMG } from "./schoolsData";

export function SchoolsEnquiry() {
  return (
    <section id="demo" className="hw-sec fs-enquiry" aria-labelledby="fs-enquiry-title">
      <HowBg
        base={SCHOOLS_IMG}
        wave="enquiry-wave.svg"
        lights={[light("../how/light-close-1.svg", 980, -200, 560, 0.3036), light("../how/light-close-2.svg", -160, 601, 460, 0.3478)]}
      />
      <div className="hw-split hw-split--center">
        <div className="hw-col">
          <p className="hw-eyebrow">LET’S EXPLORE THE FIT</p>
          <Words as="h2" id="fs-enquiry-title" className="hw-h2">
            Tell us about your school.
          </Words>
          <Reveal as="p" className="hw-lead hw-lead--18" delay={0.15}>
            Ask about a demonstration, installation requirements or supervised use. Please don’t share student personal data.
          </Reveal>
          <p className="fs-contact">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.phoneHref}>{site.phone}</a>
          </p>
        </div>
        <Slide from="right">
          <EnquiryForm heading="Tell us about your school" type="school" />
        </Slide>
      </div>
    </section>
  );
}
