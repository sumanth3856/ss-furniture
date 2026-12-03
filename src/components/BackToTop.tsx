"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-24 md:bottom-14 right-4 md:right-6 z-40 h-10 w-10 inline-flex items-center justify-center bg-[var(--surface)] text-[var(--ink)] border border-[var(--border-strong)] rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:bg-[var(--surface-raised)] transition-colors duration-150"
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-4 h-4" strokeWidth={1.5} />
    </button>
  );
}
