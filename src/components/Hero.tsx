"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="py-16 lg:py-24 px-6 lg:px-8 border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs font-medium text-[var(--accent)]">
            Vijayawada Showroom · MG Road
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[var(--ink)] leading-[1.06] tracking-[-0.025em]">
            Furniture built in walnut, leather, and honest joinery
          </h1>
          <p className="text-base text-[var(--ink-secondary)] leading-relaxed max-w-md">
            Sofas, dining tables, seating, and lighting proportioned for daily living and lasting comfort.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/products"
              className="h-11 px-5 inline-flex items-center gap-2 rounded-lg bg-[var(--ink)] text-[var(--surface)] text-sm font-medium hover:bg-[var(--ink)]/90 transition-colors duration-150"
            >
              Browse catalog
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
            <Link
              href="/contact"
              className="h-11 px-5 inline-flex items-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-raised)] transition-colors duration-150"
            >
              Visit showroom
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--surface-raised)]">
            <Image
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1600&q=85"
              alt="Milano Leather Sofa in natural showroom light"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
