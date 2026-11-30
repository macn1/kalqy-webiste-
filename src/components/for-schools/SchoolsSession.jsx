import { m as M } from "framer-motion";
import { Words } from "@/components/motion/playful";
import { Reveal } from "@/components/motion/primitives";
import { HowBg, light } from "@/components/how-it-works/HowBg";
import { SCHOOLS_IMG, sessionSteps } from "./schoolsData";

const list = { hidden: {}, show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } } };
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 16 } },
};

export function SchoolsSession() {
  return (
    <section className="hw-sec fs-session" aria-labelledby="fs-session-title">
      <HowBg
        base={SCHOOLS_IMG}
        wave="session-wave.svg"
        lights={[light("../how/light-close-1.svg", 960, -260, 700, 0.2571), light("../how/light-close-2.svg", -200, 180, 560, 0.3036)]}
      />
      <div className="hw-col fs-session__intro">
        <p className="hw-eyebrow">A TYPICAL SESSION</p>
        <Words as="h2" id="fs-session-title" className="hw-h2">
          How might movement fit your setting?
        </Words>
        <Reveal as="p" className="hw-lead hw-lead--18" delay={0.15}>
          A session opens with a short introduction, children take turns moving and playing with adult guidance, and the class ends by talking about what they learned. We shape the format around your classroom.
        </Reveal>
      </div>
      <M.ol className="fs-steps" variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
        {sessionSteps.map((s) => (
          <M.li key={s.n} variants={item}>
            <span className="hw-step__n" aria-hidden="true">
              {s.n}
            </span>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </M.li>
        ))}
      </M.ol>
    </section>
  );
}
