"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface AnnouncementBannerProps {
  message?: string;
  linkText?: string;
  linkHref?: string;
}

export default function AnnouncementBanner({
  message = "Complimentary delivery on orders above ₹15,000 · Code WELCOME10 for 10% off your first order",
  linkText = "Browse catalog",
  linkHref = "/products",
}: AnnouncementBannerProps) {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("announcement-dismissed");
    if (!dismissed) {
      const timer = setTimeout(() => setIsVisible(true), 0);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem("announcement-dismissed", "true");
  };

  if (pathname.startsWith("/admin") || !isVisible) return null;

  return (
    <div className="bg-[var(--surface-dark)] text-[var(--ink-on-dark)] border-b border-[var(--border-dark)]">
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-center gap-3">
        <p className="text-xs text-[var(--ink-on-dark-muted)] truncate pr-6">
          <span className="text-[var(--ink-on-dark)]">{message}</span>
          {linkText && (
            <>
              <span className="mx-2 text-white/30">·</span>
              <Link
                href={linkHref}
                className="text-[var(--ink-on-dark)] underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors duration-150"
              >
                {linkText}
              </Link>
            </>
          )}
        </p>
        <button
          onClick={handleDismiss}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)] hover:bg-white/5 transition-colors duration-150"
          aria-label="Dismiss announcement"
        >
          <X className="w-3.5 h-3.5" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
