import { m as M } from "framer-motion";
import Image from "@/components/common/Image";
import { Words } from "@/components/motion/playful";
import { spring } from "@/components/motion/primitives";
import { HowBg, light } from "@/components/how-it-works/HowBg";
import { CONTACT_IMG } from "./contactData";

const line = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: spring } };

export function ContactIntro() {
  return (
    <section className="hw-sec ct-intro" aria-labelledby="ct-title">
      <HowBg
        base={CONTACT_IMG}
        wave="intro-wave.svg"
        clip={false}
        lights={[
          light("../how/intro-light-1.svg", 792, -220.2, 860, 0.1977),
          light("../how/intro-light-2.svg", 892.8, 73.4, 640, 0.2656),
          light("../how/intro-light-3.svg", -220, 146.8, 560, 0.2857),
        ]}
      />
      <M.div className="hw-col ct-intro__copy" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}>
        <M.p className="hw-eyebrow" variants={line}>
          GET IN TOUCH
        </M.p>
        <Words as="h1" id="ct-title" className="hw-h1 ct-h1" delay={0.1}>
          Let’s explore Kalqy together.
        </Words>
        <M.p className="hw-lead hw-lead--20" variants={line}>
          Ask a question, discuss your school or request a demonstration. We’ll start with what you’d like to understand.
        </M.p>
      </M.div>
      <span className="ct-intro__blob" aria-hidden="true" />
      <Image className="ct-intro__char" src="/images/hero/pig.png" alt="" width={508} height={814} priority />
    </section>
  );
}
