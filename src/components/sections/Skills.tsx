import SectionHeading from "@/components/ui/SectionHeading";
import { certifications, ongoingLearning } from "@/data/certifications";
import { skillCategories } from "@/data/skills";

export default function Skills() {
  return (
    <section className="section-panel skills-panel">
      <SectionHeading eyebrow="SKILLS" title="A toolkit in progress." />
      <div className="skills-list">
        {skillCategories.map((category) => (
          <article className="skill-row" key={category.name}>
            <h3>{category.name}</h3>
            <p>{category.skills.map((skill) => skill.name).join(" · ")}</p>
          </article>
        ))}
      </div>
      <details className="learning-details">
        <summary>Certifications & ongoing learning</summary>
        <p className="learning-summary">
          DataCamp: {certifications.map((certificate) => certificate.name).join(" · ")}.
          {" "}Currently learning: {ongoingLearning.map((item) => `${item.name} (${item.status.toLowerCase()})`).join(", ")}.
        </p>
      </details>
    </section>
  );
}
