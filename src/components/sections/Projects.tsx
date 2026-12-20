import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

const featuredSlugs = [
  "spring-library-api",
  "duelflix",
  "product-store",
  "omni-food",
];
const featuredProjects = featuredSlugs.flatMap((slug) => {
  const project = projects.find((item) => item.slug === slug);
  return project ? [project] : [];
});

export default function Projects() {
  return (
    <section className="section-panel projects-panel">
      <SectionHeading eyebrow="SELECTED WORK" title="Projects, built to learn." />
      <div className="project-list">
        {featuredProjects.map((project) => (
          <article className="project-row" key={project.slug}>
            <Link
              className="project-preview"
              href={`/projects/${project.slug}`}
              aria-label={`View ${project.title} project details`}
            >
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.imageAlt ?? ""}
                  sizes="76px"
                />
              ) : (
                <span aria-hidden="true">
                  {project.slug === "product-store" ? "STORE" : "API"}
                </span>
              )}
            </Link>
            <div className="project-copy">
              <div className="project-copy-main">
                <h3>
                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>
                <p>{project.description}</p>
                <p className="project-technologies">
                  {project.technologies.slice(0, 4).join(" · ")}
                </p>
              </div>
              <div className="project-links">
                <a href={project.repositoryUrl} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                {project.liveUrl ? (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    Live
                  </a>
                ) : (
                  <Link href={`/projects/${project.slug}`}>Details</Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
