import { experiences } from "@/data/experience";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Experience() {
  return (
    <section className="section-panel">
      <SectionHeading eyebrow="EXPERIENCE" title="Experience & practice." />
      <div className="experience-list">
        {experiences.map((experience) => (
          <article
            className="experience-row"
            key={`${experience.organisation}-${experience.period}`}
          >
            <p className="experience-period">{experience.period}</p>
            <div className="experience-details">
              <h3>{experience.title}</h3>
              <p className="experience-organisation">
                {experience.organisation}
                {experience.location ? ` · ${experience.location}` : ""}
              </p>
              {experience.description ? (
                <p className="experience-description">{experience.description}</p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
