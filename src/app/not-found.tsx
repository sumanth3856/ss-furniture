"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  useEffect(() => {
    document.title = "404 - Page Not Found | SS Furniture";
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-[var(--bg)]">
      <div className="text-center max-w-md bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-8">
        <p className="font-mono text-xs text-[var(--ink-muted)] mb-2">
          Error 404
        </p>
        <h1 className="font-serif text-3xl font-medium text-[var(--ink)] mb-3">
          Page not found
        </h1>
        <p className="text-sm text-[var(--ink-secondary)] mb-6 leading-relaxed">
          The page you are looking for does not exist or has moved.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto h-10 px-4 inline-flex items-center justify-center gap-2 bg-[var(--ink)] text-[var(--surface)] text-sm font-medium rounded-lg hover:bg-[var(--ink)]/90 transition-colors duration-150"
          >
            <Home className="w-4 h-4" strokeWidth={1.5} />
            Go home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="w-full sm:w-auto h-10 px-4 inline-flex items-center justify-center gap-2 bg-[var(--surface-raised)] text-[var(--ink)] text-sm font-medium border border-[var(--border-strong)] rounded-lg hover:bg-[var(--border)] transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            Go back
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-center gap-2">
          {["Products", "About", "Contact"].map((page) => (
            <Link
              key={page}
              href={`/${page.toLowerCase()}`}
              className="px-3 py-1.5 text-xs text-[var(--ink-secondary)] bg-[var(--bg)] border border-[var(--border)] rounded-md hover:border-[var(--border-strong)] hover:text-[var(--ink)] transition-colors duration-150"
            >
              {page}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
