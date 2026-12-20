import type { Project } from "@/types";
import duelFlixImage from "@/assets/projects/project-1.jpg";
import omniFoodImage from "@/assets/projects/project-3.jpg";

export const projects: Project[] = [
  {
    slug: "duelflix",
    title: "DuelFlix",
    subtitle: "Movie comparison website",
    description:
      "Search for two films and compare their details and statistics.",
    status: "Published",
    technologies: ["HTML", "CSS", "JavaScript", "Axios", "OMDb API"],
    image: duelFlixImage,
    imageAlt: "DuelFlix comparing two movie summaries and statistics",
    repositoryUrl: "https://github.com/Orekz96/duel-flix",
    liveUrl: "https://duelflix.netlify.app/",
    overview:
      "DuelFlix lets a visitor search for two movies and compare values including awards, box office, Metascore, IMDb rating, and votes.",
    problem:
      "Choosing between films means comparing details gathered from separate pages.",
    solution:
      "The interface presents two searchable movie panels side by side and highlights the stronger value for each comparison metric.",
    architecture:
      "A browser-rendered HTML interface uses JavaScript and Axios to call the OMDb API, then builds each movie summary and comparison in the page.",
    implementation: [
      "Built with HTML, CSS, and browser-side JavaScript.",
      "Uses Axios to request movie search and detail data from the OMDb API.",
      "Compares selected films using their returned movie statistics.",
    ],
  },
  {
    slug: "product-store",
    title: "Product Store",
    subtitle: "Mini e-commerce application",
    description:
      "A mini storefront for creating and displaying product listings.",
    status: "Repository available",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "Chakra UI"],
    repositoryUrl: "https://github.com/Orekz96/product_store",
    overview:
      "Product Store combines a React frontend with an Express backend and MongoDB-backed product records.",
    problem:
      "A lightweight storefront needs a simple way to create and display product listings.",
    solution:
      "The application provides product records with a name, price, and image URL, backed by API routes and a MongoDB model.",
    architecture:
      "A React frontend communicates with an Express backend, which uses Mongoose to connect product routes to MongoDB.",
    implementation: [
      "React frontend organized separately from the backend.",
      "Express server exposes product routes.",
      "MongoDB product model stores name, price, image URL, and timestamps.",
    ],
  },
  {
    slug: "omni-food",
    title: "Omni-Food",
    subtitle: "Healthy meal delivery website",
    description:
      "A responsive website presenting a healthy meal delivery service.",
    status: "Published",
    technologies: ["HTML", "CSS"],
    image: omniFoodImage,
    imageAlt: "Omni-Food healthy meal delivery landing page",
    repositoryUrl: "https://github.com/Orekz96/omnifood-app",
    liveUrl: "https://omnie-foodie.netlify.app/",
    overview:
      "Omni-Food presents a healthy meal delivery concept through a responsive multi-section website.",
    problem:
      "The project explores how to communicate a meal service and its value through a clear landing page.",
    solution:
      "A content-led website presents the service concept, sample meals, and supporting information in a single responsive experience.",
    architecture:
      "A static website built from HTML pages and CSS stylesheets; the repository does not establish a connected ordering backend.",
    implementation: [
      "Implemented as a static website using HTML and CSS.",
      "Includes a structured landing page with navigation, service information, and meal content.",
    ],
  },
  {
    slug: "spring-library-api",
    title: "Spring Library API",
    subtitle: "Java backend application",
    description:
      "A Spring Boot API for managing library books and users.",
    status: "Repository available",
    technologies: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "Maven"],
    repositoryUrl: "https://github.com/Orekz96/spring-library-app",
    overview:
      "The repository implements a Spring Boot API organized around controllers, services, repositories, DTOs, mappers, and JPA models.",
    problem:
      "A library application needs an API to store and manage book and user records.",
    solution:
      "The project provides book endpoints for listing, searching by title or author, creating, updating, and deleting records, plus user endpoints.",
    architecture:
      "Spring MVC controllers call service classes and repositories, with Spring Data JPA models backed by a MySQL connector.",
    implementation: [
      "Uses Spring Boot, Spring MVC, Spring Data JPA, and a MySQL connector.",
      "Separates controllers, services, repositories, DTOs, mappers, and models.",
      "Includes a global exception handler for not-found entities.",
      "Includes a process file for running the packaged JAR; no live deployment URL is claimed.",
    ],
  },
];

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);
