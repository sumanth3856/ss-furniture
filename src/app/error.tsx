"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import Link from "next/link";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("Application Error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-8 text-center">
        <AlertTriangle
          className="w-7 h-7 text-[var(--negative)] mx-auto mb-4"
          strokeWidth={1.5}
        />

        <h1 className="font-serif text-2xl font-medium text-[var(--ink)] mb-2">
          Something went wrong
        </h1>

        <p className="text-sm text-[var(--ink-secondary)] mb-6">
          An unexpected error occurred. Try reloading this view or returning home.
        </p>

        {process.env.NODE_ENV === "development" && (
          <div className="bg-[var(--bg)] border border-[var(--border)] rounded-lg p-3 mb-6 text-left">
            <p className="text-xs font-mono text-[var(--ink-secondary)] break-all">
              {error.message}
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={reset}
            className="flex-1 h-10 inline-flex items-center justify-center gap-2 px-4 bg-[var(--ink)] text-[var(--surface)] text-sm font-medium rounded-lg hover:bg-[var(--ink)]/90 transition-colors duration-150"
          >
            <RefreshCw className="w-4 h-4" strokeWidth={1.5} />
            Try again
          </button>
          <Link
            href="/"
            className="flex-1 h-10 inline-flex items-center justify-center gap-2 px-4 border border-[var(--border-strong)] bg-[var(--surface-raised)] text-[var(--ink)] text-sm font-medium rounded-lg hover:bg-[var(--border)] transition-colors duration-150"
          >
            <Home className="w-4 h-4" strokeWidth={1.5} />
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
