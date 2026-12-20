import SectionHeading from "@/components/ui/SectionHeading";
import { personal } from "@/data/personal";

export default function Contact() {
  return (
    <section className="section-panel contact-panel">
      <SectionHeading eyebrow="CONTACT" title="Let’s talk." />
      <div className="contact-content">
        <p>
          I’m always glad to connect about software, learning and building useful
          things.
        </p>
        <a className="contact-email" href={`mailto:${personal.email}`}>
          {personal.email}
        </a>
        <div className="contact-links">
          <a href={personal.social.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={personal.social.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
