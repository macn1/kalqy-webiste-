import { m as M } from "framer-motion";
import { Slide, Words } from "@/components/motion/playful";
import { Reveal } from "@/components/motion/primitives";
import { HowBg, light } from "@/components/how-it-works/HowBg";
import { SCHOOLS_IMG, checklist } from "./schoolsData";

const list = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } } };
const row = {
  hidden: { opacity: 0, x: 28 },
  show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 120, damping: 16 } },
};

export function SchoolsChecklist() {
  return (
    <section className="hw-sec fs-checklist" aria-labelledby="fs-check-title">
      <HowBg base={SCHOOLS_IMG} wave="checklist-wave.svg" lights={[light("../how/light-faq.svg", -200, -260, 620, 0.2742)]} />
      <div className="hw-split hw-split--center">
        <div className="hw-col">
          <p className="hw-eyebrow">GOOD SETUP STARTS WITH QUESTIONS</p>
          <Words as="h2" id="fs-check-title" className="hw-h2">
            Plan the practical details.
          </Words>
          <Reveal as="p" className="hw-lead hw-lead--18" delay={0.15}>
            Use these questions to plan a smooth start in your school.
          </Reveal>
        </div>
        <Slide from="right">
          <M.ul className="hw-card fs-card" variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            {checklist.map((c) => (
              <M.li key={c.t} variants={row}>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </M.li>
            ))}
          </M.ul>
        </Slide>
      </div>
    </section>
  );
}
