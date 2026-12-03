"use client";

import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[var(--bg)]">
      <div className="flex items-center gap-3 text-sm text-[var(--ink-secondary)]">
        <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} />
        <span>Loading</span>
      </div>
    </div>
  );
}
