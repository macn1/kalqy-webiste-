import { Slide, Tap, Words } from "@/components/motion/playful";
import Link from "@/components/common/Link";
import { HowBg, light } from "@/components/how-it-works/HowBg";
import { CONTACT_IMG } from "./contactData";

/** Figma "Contact validation and confirmation": a preview of what the form shows when a field needs attention, and after a send. */
export function ContactStates() {
  return (
    <section className="hw-sec ct-states" aria-labelledby="ct-states-title">
      <HowBg base={CONTACT_IMG} wave="states-wave.svg" lights={[light("../how/light-faq.svg", -200, -260, 620, 0.2742)]} />
      <Words as="h2" id="ct-states-title" className="hw-h2 ct-h2--36">
        Clarity at every step.
      </Words>
      <div className="ct-states__cols">
        <Slide from="left" className="ct-states__slot">
          <div className="hw-card fs-form ct-state" role="group" aria-label="Example: form with fields to check">
            <h3 className="ct-state__title">Check your details</h3>
            <p className="fs-form__note">Please review the highlighted fields before continuing.</p>
            <div className="fs-field">
              <label>Name</label>
              <input readOnly tabIndex={-1} placeholder="Enter name" aria-invalid="true" />
              <p className="fs-field__error">Enter your name.</p>
            </div>
            <div className="fs-field">
              <label>Email</label>
              <input readOnly tabIndex={-1} defaultValue="school@" aria-invalid="true" />
              <p className="fs-field__error">Enter a complete email address, such as name@school.org.</p>
            </div>
            <span className="rd-btn rd-btn--primary hw-btn fs-form__submit" aria-hidden="true">
              Send enquiry <span>↗</span>
            </span>
          </div>
        </Slide>
        <Slide from="right" className="ct-states__slot">
          <div className="hw-card fs-form fs-done ct-state" role="group" aria-label="Example: confirmation after sending">
            <span className="fs-done__mark" aria-hidden="true">
              ✓
            </span>
            <h3>Thank you for getting in touch.</h3>
            <p className="fs-form__note">Your enquiry has been received. Keep a copy of the contact details if you need to follow up.</p>
            <Tap>
              <Link href="/games" className="rd-btn rd-btn--outline hw-btn hw-btn--line">
                Back to Explore
              </Link>
            </Tap>
          </div>
        </Slide>
      </div>
    </section>
  );
}
