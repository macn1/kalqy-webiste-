import { Words } from "@/components/motion/playful";
import { HowBg, light } from "@/components/how-it-works/HowBg";
import { ExploreCard } from "@/components/explore/ExploreCard";
import { experiences } from "@/components/explore/exploreData";
import { SCHOOLS_IMG, schoolExperiences } from "./schoolsData";

const cards = schoolExperiences.map((slug) => experiences.find((g) => g.slug === slug)).filter(Boolean);

export function SchoolsExperiences() {
  return (
    <section className="hw-sec fs-experiences" aria-labelledby="fs-exp-title">
      <HowBg base={SCHOOLS_IMG} wave="experiences-wave.svg" lights={[light("../how/light-steps.svg", 900, -260, 620, 0.2742)]} />
      <Words as="h2" id="fs-exp-title" className="hw-h2">
        Start with an experience.
      </Words>
      <div className="fs-grid">
        {cards.map((g, i) => (
          <ExploreCard key={g.slug} game={g} index={i} />
        ))}
      </div>
    </section>
  );
}
