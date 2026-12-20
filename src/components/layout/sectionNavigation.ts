import { createContext, type ReactNode } from "react";

export const portfolioSections = [
  "home",
  "about",
  "experience",
  "projects",
  "skills",
  "contact",
] as const;

export type PortfolioSection = (typeof portfolioSections)[number];
export type PortfolioPanels = Record<PortfolioSection, ReactNode>;

export const SectionNavigationContext = createContext<
  ((section: PortfolioSection) => void) | null
>(null);
