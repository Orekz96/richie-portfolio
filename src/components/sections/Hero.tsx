import Image from "next/image";
import SectionLink from "@/components/layout/SectionLink";
import profilePhoto from "@/assets/Photo KU.jpg";

export default function Hero() {
  return (
    <section className="home-section" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="section-kicker">COMPUTER SCIENCE STUDENT · LEUVEN, BELGIUM</p>
        <h1 id="hero-title">
          Richard
          <br />
          <span>Orekoya</span>
        </h1>
        <p className="hero-role">Backend Developer</p>
        <p className="hero-tagline">Building software, exploring data and AI.</p>
        <div className="hero-actions">
          <SectionLink className="button button-primary" section="projects">
            View Projects
          </SectionLink>
          <SectionLink className="button button-quiet" section="contact">
            Contact Me
          </SectionLink>
        </div>
      </div>
      <Image
        className="hero-portrait"
        src={profilePhoto}
        alt="Portrait of Richard Orekoya"
        sizes="(max-width: 700px) 96px, 190px"
      />
    </section>
  );
}
