import { Slide } from "@/components/motion/playful";
import { Reveal } from "@/components/motion/primitives";
import { HowBg, light } from "@/components/how-it-works/HowBg";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { site } from "@/data/site";
import { CONTACT_IMG } from "./contactData";

export function ContactMain() {
  return (
    <section className="hw-sec ct-main" aria-labelledby="ct-main-title">
      <HowBg
        base={CONTACT_IMG}
        wave="form-wave.svg"
        lights={[light("../how/light-close-1.svg", 960, -260, 700, 0.2571), light("../how/light-close-2.svg", -200, 541, 560, 0.3036)]}
      />
      <div className="hw-split hw-split--center ct-split">
        <div className="hw-col ct-info">
          <p className="hw-eyebrow">A DIRECT CONVERSATION</p>
          <Reveal as="div">
            <h2 id="ct-main-title" className="hw-h2 ct-h2">
              <span>Your questions.</span> <span>A clear starting point.</span>
            </h2>
          </Reveal>
          <Reveal as="div" className="ct-info__item" delay={0.1}>
            <h3>Email</h3>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </Reveal>
          <Reveal as="div" className="ct-info__item" delay={0.15}>
            <h3>Phone</h3>
            <p>
              <a href={site.phoneHref}>{site.phone}</a>
            </p>
          </Reveal>
          <hr className="ct-info__rule" />
          <Reveal as="div" className="ct-info__item" delay={0.1}>
            <h3>Visit / correspondence</h3>
            <address>{site.address}</address>
          </Reveal>
          <p className="ct-info__legal">{site.legalName}</p>
          <p className="ct-info__note">To protect children’s privacy, please leave out their personal details, photos and recordings.</p>
        </div>
        <Slide from="right">
          <EnquiryForm heading="Start a conversation" type="contact" />
        </Slide>
      </div>
    </section>
  );
}
