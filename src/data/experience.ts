import type { ExperienceEntry } from "@/types";

export const experiences: ExperienceEntry[] = [
  {
    organisation: "Zidio Development",
    title: "Java Full-Stack Engineer (Intern)",
    period: "August 2026 – October 2026",
    technologies: ["Java"],
  },
  {
    organisation: "Infotact Solutions",
    title: "Full-stack Developer",
    period: "December 2024 – March 2025",
    location: "India",
    technologies: ["React", "JavaScript", "REST APIs"],
  },
  {
    organisation: "Zidio Development",
    title: "Web Developer",
    period: "February 2024 – June 2024",
    technologies: ["HTML", "CSS", "JavaScript"],
  },
];

export const experienceNeedsReview = [
  {
    organisation: "Freelance",
    title: "Full Stack Developer",
    period: "2025 – Present",
    source: "Existing repository",
    published: false,
  },
  {
    organisation: "Freelance",
    title: "Frontend Developer",
    period: "February 2024 – Present",
    source: "Previously supplied professional information",
    published: false,
  },
  {
    organisation: "Infotact Solutions",
    title: "Frontend Developer Intern",
    period: "2024 – 2025",
    source: "Existing repository",
    published: false,
  },
  {
    organisation: "Zidio Development",
    title: "Web Developer Intern",
    period: "2024",
    source: "Existing repository",
    published: false,
  },
  {
    organisation: "Zidio Development",
    title: "Web Developer",
    period: "September – November 2024",
    source: "Previously supplied professional information",
    published: false,
  },
  {
    organisation: "Lagos Food Bank Initiative",
    title: "Volunteer Web Developer",
    period: "April 2024 – Present",
    source: "Previously supplied professional information",
    published: false,
  },
] as const;
