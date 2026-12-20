"use client";

import { House } from "lucide-react";

export default function HomeButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      className="home-button"
      type="button"
      aria-label="Return to home"
      onClick={onClick}
    >
      <House size={16} aria-hidden="true" />
    </button>
  );
}
