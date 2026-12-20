import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    name: "Backend development",
    skills: [
      { name: "Java", context: "Object-oriented programming and backend coursework" },
      { name: "Spring Boot", context: "REST API development in a library application" },
      { name: "Spring Data JPA", context: "Persistence in the Spring library project" },
      { name: "REST APIs", context: "Spring MVC controllers and application integrations" },
      { name: "Node.js", context: "Runtime for Express-based applications" },
      { name: "Express.js", context: "Backend routes and API development" },
    ],
  },
  {
    name: "Frontend development",
    skills: [
      { name: "JavaScript", context: "Interactive web applications" },
      { name: "React", context: "Product Store and job board interfaces" },
      { name: "HTML5", context: "Semantic web page structure" },
      { name: "CSS3", context: "Responsive styling and layouts" },
    ],
  },
  {
    name: "Databases and data engineering",
    skills: [
      { name: "SQL", context: "Relational database coursework" },
      { name: "MySQL", context: "Spring Boot library application" },
      { name: "MongoDB", context: "Product Store backend" },
      { name: "Relational database design", context: "Data persistence and entity modeling" },
      { name: "Data warehousing", context: "DataCamp coursework" },
    ],
  },
  {
    name: "Programming and data",
    skills: [
      { name: "Python", context: "Programming and file-processing exercises" },
      { name: "Object-oriented programming", context: "Java and Python classes and objects" },
      { name: "File handling", context: "Python file-processing practice" },
    ],
  },
  {
    name: "Tools and development",
    skills: [
      { name: "Git", context: "Version control" },
      { name: "GitHub", context: "Source control and project hosting" },
      { name: "Maven", context: "Build and dependency configuration in Spring Boot" },
      { name: "Postman", context: "API development and testing practice" },
      { name: "Netlify", context: "Hosting for the existing static project demos" },
    ],
  },
];
