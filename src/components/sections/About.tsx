import { education } from "@/data/education";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  return (
    <section className="section-panel about-panel">
      <SectionHeading eyebrow="ABOUT" title="About me." />
      <div className="about-layout">
        <div className="about-introduction">
          <p className="about-lead">
            Computer Science student at UCLL, focused on backend engineering and
            exploring data and AI.
          </p>
          <p>
            I started with full-stack web development and am now building
            foundations in Java, APIs and relational databases.
          </p>
          <p>
            My Philosophy degree informs a curious, analytical approach to
            problem solving.
          </p>
        </div>
        <div className="about-education" aria-label="Education">
          {education.map((entry) => (
            <article className="education-row" key={entry.institution}>
              <p className="education-period">{entry.period}</p>
              <div>
                <h3>{entry.qualification}</h3>
                <p>{entry.institution}{entry.status ? ` · ${entry.status}` : ""}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
