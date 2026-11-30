import { m as M } from "framer-motion";
import Link from "@/components/common/Link";
import Image from "@/components/common/Image";
import { Slide, Tap, Words } from "@/components/motion/playful";
import { spring } from "@/components/motion/primitives";
import { HowBg, light } from "@/components/how-it-works/HowBg";
import { SCHOOLS_IMG } from "./schoolsData";

const copy = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } };
const line = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: spring } };

export function SchoolsIntro() {
  return (
    <section className="hw-sec fp-intro fs-intro" aria-labelledby="fs-title">
      <HowBg
        base={SCHOOLS_IMG}
        wave="intro-wave.svg"
        clip={false}
        lights={[
          light("../how/intro-light-1.svg", 792, -274.8, 860, 0.1977),
          light("../how/intro-light-2.svg", 892.8, 91.6, 640, 0.2656),
          light("../how/intro-light-3.svg", -220, 183.2, 560, 0.2857),
        ]}
      />
      <div className="hw-split hw-split--center">
        <M.div className="hw-col" variants={copy} initial="hidden" animate="show">
          <Words as="h1" id="fs-title" className="hw-h1" delay={0.1}>
            A new dimension to learning.
          </Words>
          <M.p className="hw-lead hw-lead--20" variants={line}>
            Explore movement-led games for your learning setting. Start with the product, your equipment and a conversation with our team.
          </M.p>
          <M.div className="hw-actions" variants={line}>
            <Tap>
              <Link href="#demo" className="rd-btn rd-btn--primary hw-btn">
                Request a Demo <span aria-hidden="true">↗</span>
              </Link>
            </Tap>
            <Tap>
              <Link href="/games" className="rd-btn rd-btn--outline hw-btn hw-btn--line">
                Explore Experiences
              </Link>
            </Tap>
          </M.div>
        </M.div>
        <Slide from="right" className="fp-media" delay={0.2}>
          <div className="hw-media__poster">
            <Image src={`${SCHOOLS_IMG}/poster.webp`} alt="Kalqy in action at a live demonstration." width={1661} height={972} />
          </div>
          <p className="fp-media__caption">Kalqy in action at a live demonstration.</p>
        </Slide>
      </div>
    </section>
  );
}
