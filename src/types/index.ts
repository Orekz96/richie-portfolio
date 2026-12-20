import type { StaticImageData } from "next/image";

export type ProjectStatus = "Published" | "Repository available" | "In progress";

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  status: ProjectStatus;
  technologies: string[];
  image?: StaticImageData;
  imageAlt?: string;
  repositoryUrl: string;
  liveUrl?: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  implementation: string[];
}

export interface ExperienceEntry {
  organisation: string;
  title: string;
  period: string;
  location?: string;
  description?: string;
  technologies?: string[];
}

export interface EducationEntry {
  institution: string;
  qualification: string;
  period: string;
  location?: string;
  status?: "In progress";
}

export interface Certification {
  name: string;
  issuer: string;
}

export interface Skill {
  name: string;
  context: string;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}
