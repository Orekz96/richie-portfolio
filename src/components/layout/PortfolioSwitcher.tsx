"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { useCallback, useSyncExternalStore } from "react";
import HomeButton from "@/components/layout/HomeButton";
import Navbar from "@/components/layout/Navbar";
import {
  portfolioSections,
  SectionNavigationContext,
  type PortfolioPanels,
  type PortfolioSection,
} from "@/components/layout/sectionNavigation";

function sectionFromHash(): PortfolioSection {
  const section = window.location.hash.slice(1);
  return portfolioSections.find((item) => item === section) ?? "home";
}

function serverSection(): PortfolioSection {
  return "home";
}

function subscribeToNavigation(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener("portfolio:sectionchange", onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("portfolio:sectionchange", onChange);
  };
}

export default function PortfolioSwitcher({
  panels,
}: {
  panels: PortfolioPanels;
}) {
  const activeSection = useSyncExternalStore(
    subscribeToNavigation,
    sectionFromHash,
    serverSection,
  );
  const reduceMotion = useReducedMotion();

  const navigate = useCallback((section: PortfolioSection) => {
    if (window.location.hash.slice(1) === section) return;

    const url = `${window.location.pathname}${window.location.search}#${section}`;
    window.history.pushState({ portfolioSection: section }, "", url);
    window.dispatchEvent(new Event("portfolio:sectionchange"));
  }, []);

  return (
    <SectionNavigationContext.Provider value={navigate}>
      <div className="portfolio-shell">
        <Navbar activeSection={activeSection} onNavigate={navigate} />
        <main id="main-content" className="section-stage">
          <div
            id="active-panel"
            className="section-stage-content"
            role="tabpanel"
            aria-label={`${activeSection} section`}
            aria-live="polite"
            tabIndex={0}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeSection}
                className="section-transition"
                initial={reduceMotion ? false : { opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -10 }}
                transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
              >
                {activeSection !== "home" ? (
                  <HomeButton
                    onClick={() => {
                      navigate("home");
                      window.requestAnimationFrame(() => {
                        document.getElementById("active-panel")?.focus();
                      });
                    }}
                  />
                ) : null}
                {panels[activeSection]}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </SectionNavigationContext.Provider>
  );
}
