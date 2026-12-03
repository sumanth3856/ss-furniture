"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Heart,
  Users,
  Leaf,
  ArrowRight,
  Check,
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { siteConfig } from "@/lib/config";

const values = [
  {
    icon: Award,
    title: "Material integrity",
    description:
      "Every piece undergoes inspection across joinery, kiln-dried timber, and upholstery before leaving the workshop.",
  },
  {
    icon: Heart,
    title: "Enduring proportions",
    description:
      "Forms shaped to live comfortably in a room for decades rather than chasing seasonal novelty.",
  },
  {
    icon: Users,
    title: "Guided service",
    description:
      "From swatch selection in Vijayawada to in-room assembly, our consultants stay with your order.",
  },
  {
    icon: Leaf,
    title: "Responsible sourcing",
    description:
      "We prioritize certified hardwoods, low-VOC finishes, and repairable construction.",
  },
];

const milestones = [
  {
    year: "1999",
    event: "Founded in Vijayawada",
    description:
      "Started as a family woodworking shop with a focus on solid timber joinery.",
  },
  {
    year: "2005",
    event: "First flagship showroom",
    description:
      "Opened our 10,000 sq ft MG Road showroom so families could inspect finishes in person.",
  },
  {
    year: "2010",
    event: "Online catalog",
    description:
      "Expanded beyond Andhra Pradesh with a digital catalog and pan-India delivery.",
  },
  {
    year: "2015",
    event: "Workshop expansion",
    description:
      "Surpassed 1,000 custom home installations and grew our upholstery and finishing team.",
  },
  {
    year: "2020",
    event: "Low-impact finishes",
    description:
      "Introduced water-based wood sealants and sustainably harvested ash and walnut lines.",
  },
  {
    year: "2024",
    event: "25 years of craft",
    description:
      "A quarter-century of building sofas, dining tables, and bedroom systems.",
  },
];

const stats = [
  { value: "25+", label: "Years experience" },
  { value: "50K+", label: "Happy customers" },
  { value: "500+", label: "Products" },
  { value: "4.9", label: "Average rating" },
];

const promises = [
  "Handcrafted with precision",
  "Selected timber and leather",
  "Free delivery above ₹15,000",
  "10-year structural warranty",
  "30-day return window",
  "Showroom design consultations",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <section className="bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8 py-4">
          <Breadcrumbs />
        </div>
      </section>

      {/* INTRO */}
      <section className="py-12 lg:py-20 px-6 lg:px-8 border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs text-[var(--accent)]">Since 1999</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[var(--ink)] leading-[1.08] tracking-[-0.02em]">
              A Vijayawada workshop built on fine carpentry
            </h1>
            <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
              SS Furniture began as a family woodworking studio in Vijayawada, driven by a straightforward belief: everyday rooms deserve furniture built with honest materials and calm proportions.
            </p>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              Our craftsmen pair traditional mortise-and-tenon joinery with contemporary upholstery, creating sofas, dining tables, and bedroom pieces designed for decades of daily use.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {promises.map((promise) => (
                <div
                  key={promise}
                  className="flex items-center gap-2.5 text-sm text-[var(--ink)]"
                >
                  <Check
                    className="w-4 h-4 text-[var(--accent)] shrink-0"
                    strokeWidth={1.5}
                  />
                  <span>{promise}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--surface-raised)]">
              <Image
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=85"
                alt="SS Furniture craftsmanship"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="py-12 px-6 lg:px-8 bg-[var(--surface-dark)] text-[var(--ink-on-dark)]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-mono text-3xl lg:text-4xl font-medium text-[var(--ink-on-dark)] tabular-nums">
                {stat.value}
              </p>
              <p className="text-xs text-[var(--ink-on-dark-muted)] mt-1.5">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className="py-16 lg:py-20 px-6 lg:px-8 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto">
          <div className="max-w-xl mb-10">
            <p className="text-xs font-medium text-[var(--accent)] mb-2">
              Principles
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--ink)]">
              What guides our workshop
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="bg-[var(--bg)] rounded-xl p-6 border border-[var(--border)]"
                >
                  <Icon
                    className="w-4 h-4 text-[var(--ink-secondary)] mb-4"
                    strokeWidth={1.5}
                  />
                  <h3 className="text-base font-medium text-[var(--ink)] mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-16 lg:py-20 px-6 lg:px-8 border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[var(--accent)] mb-2">
              Timeline
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--ink)] mb-3">
              25 years in the making
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              Key milestones from our first workshop on MG Road to our current showroom.
            </p>
          </div>

          <div className="lg:col-span-8 bg-[var(--surface)] rounded-2xl border border-[var(--border)] divide-y divide-[var(--border)]">
            {milestones.map((item) => (
              <div
                key={item.year}
                className="p-5 sm:p-6 grid sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-2 font-mono text-sm font-medium text-[var(--accent)] tabular-nums">
                  {item.year}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="text-base font-medium text-[var(--ink)] mb-1">
                    {item.event}
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHOWROOM */}
      <section className="py-16 px-6 lg:px-8 bg-[var(--surface)]">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-[var(--accent)] mb-2">
                Showroom
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--ink)]">
                Visit us in Vijayawada
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/products"
                className="h-10 px-4 inline-flex items-center gap-2 rounded-lg bg-[var(--ink)] text-[var(--surface)] text-sm font-medium hover:bg-[var(--ink)]/90 transition-colors duration-150"
              >
                Explore collection
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
              <Link
                href="/contact"
                className="h-10 px-4 inline-flex items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-raised)] transition-colors duration-150"
              >
                Contact us
              </Link>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: MapPin,
                title: "Address",
                lines: [
                  siteConfig.address.street,
                  `${siteConfig.address.city}, ${siteConfig.address.region}`,
                ],
              },
              {
                icon: Phone,
                title: "Phone",
                lines: [siteConfig.contact.phone],
              },
              {
                icon: Mail,
                title: "Email",
                lines: [siteConfig.contact.email],
              },
              {
                icon: Clock,
                title: "Hours",
                lines: ["Mon–Sat: 10:00 AM – 8:00 PM", "Sun: 11:00 AM – 6:00 PM"],
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[var(--bg)] rounded-xl p-5 border border-[var(--border)]"
                >
                  <Icon
                    className="w-4 h-4 text-[var(--ink-muted)] mb-3"
                    strokeWidth={1.5}
                  />
                  <h3 className="text-sm font-medium text-[var(--ink)] mb-1">
                    {item.title}
                  </h3>
                  {item.lines.map((line, j) => (
                    <p
                      key={j}
                      className="text-sm text-[var(--ink-secondary)] tabular-nums"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
