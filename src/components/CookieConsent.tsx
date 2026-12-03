"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function CookieConsent() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setIsVisible(false);
  };

  if (pathname.startsWith("/admin") || !isVisible) return null;

  return (
    <div className="fixed bottom-24 md:bottom-6 left-4 right-4 md:right-auto md:left-6 md:w-[360px] z-[90]">
      <div className="bg-[var(--surface)] rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] p-5 border border-[var(--border-strong)]">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-medium text-[var(--ink)] mb-1">
              Cookie preferences
            </h3>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
              We use essential cookies to keep your cart and saved pieces intact.{" "}
              <Link
                href="/privacy"
                className="text-[var(--ink)] underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--ink)]"
              >
                Privacy policy
              </Link>
            </p>
          </div>
          <button
            onClick={handleDecline}
            className="p-1 rounded-md text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-raised)] transition-colors duration-150 shrink-0"
            aria-label="Close"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleDecline}
            className="flex-1 h-9 px-3 bg-[var(--surface-raised)] text-[var(--ink)] text-xs font-medium border border-[var(--border)] rounded-lg hover:border-[var(--border-strong)] transition-colors duration-150"
          >
            Decline
          </button>
          <button
            onClick={handleAccept}
            className="flex-1 h-9 px-3 bg-[var(--ink)] text-[var(--surface)] text-xs font-medium rounded-lg hover:bg-[var(--ink)]/90 transition-colors duration-150"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
