"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import type { PortfolioSection } from "@/components/layout/sectionNavigation";

const navigation: { label: string; id: PortfolioSection }[] = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

function SectionTabs({
  activeSection,
  onNavigate,
  onSelect,
}: {
  activeSection: PortfolioSection;
  onNavigate: (section: PortfolioSection) => void;
  onSelect?: () => void;
}) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % navigation.length;
    if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + navigation.length) % navigation.length;
    }
    if (event.key === "ArrowDown" && window.matchMedia("(max-width: 700px)").matches) {
      nextIndex = (index + 2) % navigation.length;
    }
    if (event.key === "ArrowUp" && window.matchMedia("(max-width: 700px)").matches) {
      nextIndex = (index - 2 + navigation.length) % navigation.length;
    }
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = navigation.length - 1;
    if (nextIndex === undefined) return;

    event.preventDefault();
    tabRefs.current[nextIndex]?.focus();
    onNavigate(navigation[nextIndex].id);
    onSelect?.();
  };

  return (
    <div className="section-tabs" role="tablist" aria-label="Portfolio sections">
      {navigation.map((item, index) => (
        <button
          key={item.id}
          ref={(element) => {
            tabRefs.current[index] = element;
          }}
          className={`nav-link${activeSection === item.id ? " is-active" : ""}`}
          type="button"
          role="tab"
          aria-selected={activeSection === item.id}
          aria-controls="active-panel"
          tabIndex={activeSection === item.id ? 0 : -1}
          onClick={() => {
            onNavigate(item.id);
            onSelect?.();
          }}
          onKeyDown={(event) => handleKeyDown(event, index)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export default function Navbar({
  activeSection,
  onNavigate,
}: {
  activeSection: PortfolioSection;
  onNavigate: (section: PortfolioSection) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuToggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [closeMenu, menuOpen]);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <button
          className="wordmark"
          type="button"
          onClick={() => {
            onNavigate("home");
            closeMenu();
          }}
          aria-label="Richard Orekoya home"
        >
          RICHARD OREKOYA
        </button>

        <nav className="desktop-nav" aria-label="Main navigation">
          <SectionTabs activeSection={activeSection} onNavigate={onNavigate} />
        </nav>

        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Main navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
            transition={{ duration: reduceMotion ? 0 : 0.16 }}
          >
            <SectionTabs
              activeSection={activeSection}
              onNavigate={onNavigate}
              onSelect={closeMenu}
            />
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
