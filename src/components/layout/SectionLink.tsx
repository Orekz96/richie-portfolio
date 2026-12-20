"use client";

import { useContext, type AnchorHTMLAttributes } from "react";
import {
  SectionNavigationContext,
  type PortfolioSection,
} from "@/components/layout/sectionNavigation";

interface SectionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  section: PortfolioSection;
}

export default function SectionLink({
  section,
  onClick,
  ...props
}: SectionLinkProps) {
  const navigate = useContext(SectionNavigationContext);

  return (
    <a
      href={`#${section}`}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (
          !event.defaultPrevented &&
          event.button === 0 &&
          !event.metaKey &&
          !event.ctrlKey &&
          !event.shiftKey &&
          !event.altKey
        ) {
          event.preventDefault();
          if (!navigate) {
            throw new Error("SectionLink must be rendered inside PortfolioSwitcher.");
          }
          navigate(section);
          window.requestAnimationFrame(() => {
            document.getElementById("active-panel")?.focus();
          });
        }
      }}
    />
  );
}
