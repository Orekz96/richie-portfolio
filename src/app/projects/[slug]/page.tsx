import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/data/projects";
import { siteUrl } from "@/data/personal";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} — Richard Orekoya`,
      description: project.description,
      url: `${siteUrl}/projects/${project.slug}`,
      images: project.image ? [{ url: project.image.src, alt: project.imageAlt }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <main id="main-content" className="project-detail-page">
      <div className="container">
        <Link className="back-link" href="/#projects">
          <ArrowLeft size={16} aria-hidden="true" /> Back to selected work
        </Link>
        <section className="project-detail-hero">
          <div className="project-detail-copy">
            <p className="eyebrow">{project.subtitle}</p>
            <h1>{project.title}</h1>
            <p className="project-detail-lead">{project.description}</p>
            <span className="status-pill">{project.status}</span>
            <div className="project-detail-actions">
              <a href={project.repositoryUrl} target="_blank" rel="noreferrer" className="button button-primary">
                <FaGithub size={17} aria-hidden="true" /> View source
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              {project.liveUrl ? (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="button button-quiet">
                  Live demo <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
          <div className={`project-detail-art${project.image ? "" : " project-art-generated"}`}>
            {project.image ? (
              <Image
                src={project.image}
                alt={project.imageAlt ?? ""}
                sizes="(max-width: 760px) 100vw, 55vw"
                priority
              />
            ) : (
              <div className="project-art-type" aria-hidden="true">
                <span>{project.slug === "product-store" ? "PRODUCT" : "JAVA / API"}</span>
                <strong>{project.slug === "product-store" ? "STORE" : "SPRING"}</strong>
                <span>{project.slug === "product-store" ? "A MINI E-COMMERCE APP" : "LIBRARY BACKEND"}</span>
              </div>
            )}
          </div>
        </section>

        <section className="project-detail-overview">
          <article>
            <p className="eyebrow">OVERVIEW</p>
            <p>{project.overview}</p>
          </article>
          <article>
            <p className="eyebrow">PROBLEM</p>
            <p>{project.problem}</p>
          </article>
          <article>
            <p className="eyebrow">SOLUTION</p>
            <p>{project.solution}</p>
          </article>
        </section>

        <section className="project-implementation">
          <div>
            <p className="eyebrow">ARCHITECTURE & IMPLEMENTATION</p>
            <h2>How it comes together.</h2>
            <p className="body-copy project-architecture">{project.architecture}</p>
          </div>
          <ul>
            {project.implementation.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section className="project-stack">
          <p className="eyebrow">TECHNOLOGY</p>
          <ul className="tag-list">
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </section>
      </div>
    </main>
  );
}
