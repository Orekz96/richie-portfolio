import type { Certification } from "@/types";

export const certifications: Certification[] = [
  { name: "Data Warehousing Concepts", issuer: "DataCamp" },
  { name: "Java Developer", issuer: "DataCamp" },
  { name: "Introduction to Relational Databases in SQL", issuer: "DataCamp" },
  { name: "Introduction to Object-Oriented Programming in Java", issuer: "DataCamp" },
  { name: "Intermediate Java", issuer: "DataCamp" },
];

export const ongoingLearning = [
  { name: "Associate Data Engineer track", issuer: "DataCamp", status: "In progress" },
] as const;
