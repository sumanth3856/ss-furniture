"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  RefreshCw,
  Headphones,
  Star,
  MapPin,
  Mail,
  Clock,
  Phone,
} from "lucide-react";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { products } from "@/lib/data";
import { siteConfig } from "@/lib/config";

const showcaseCollections = [
  {
    name: "Sofas",
    categoryQuery: "Sofas",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1400&q=85",
    count: 12,
    note: "Full-grain leather and deep-seated sectionals",
  },
  {
    name: "Dining",
    categoryQuery: "Tables",
    image:
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1400&q=85",
    count: 8,
    note: "Hand-finished walnut and solid oak tables",
  },
  {
    name: "Seating",
    categoryQuery: "Chairs",
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=1400&q=85",
    count: 15,
    note: "Accent armchairs, dining chairs, and studio seating",
  },
  {
    name: "Bedroom",
    categoryQuery: "Bedroom",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1400&q=85",
    count: 10,
    note: "Low-profile platform beds and wardrobe systems",
  },
  {
    name: "Lighting",
    categoryQuery: "Lighting",
    image:
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=1400&q=85",
    count: 20,
    note: "Sculptural brass floor lamps and pendant clusters",
  },
];

const features = [
  {
    icon: Truck,
    title: "Free delivery",
    desc: "Complimentary delivery on orders above ₹15,000",
  },
  {
    icon: ShieldCheck,
    title: "10-year warranty",
    desc: "Full structural and joinery coverage included",
  },
  {
    icon: RefreshCw,
    title: "Easy returns",
    desc: "30-day return window from delivery",
  },
  {
    icon: Headphones,
    title: "Expert support",
    desc: "One-on-one guidance from showroom consultants",
  },
];

const stats = [
  { value: "25+", label: "Years experience" },
  { value: "50K+", label: "Happy customers" },
  { value: "500+", label: "Products" },
  { value: "4.9", label: "Average rating" },
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Interior Designer, Mumbai",
    text: "SS Furniture has transformed my clients' homes with their collections. Exceptional quality and attentive service from start to finish.",
    rating: 5,
    initials: "PS",
  },
  {
    name: "Rajesh Kumar",
    role: "Homeowner, Bangalore",
    text: "The craftsmanship is outstanding. Every piece feels grounded in solid material, and the delivery crew handled installation cleanly.",
    rating: 5,
    initials: "RK",
  },
  {
    name: "Anita Desai",
    role: "Architect, Hyderabad",
    text: "I have recommended SS Furniture to over 50 clients. Their attention to proportion, finish, and detail is consistently reliable.",
    rating: 5,
    initials: "AD",
  },
];

const featuredProducts = products.slice(0, 6);

export default function HomePage() {
  const [activeCollection, setActiveCollection] = useState(0);
  const current = showcaseCollections[activeCollection];

  return (
    <div className="bg-[var(--bg)] text-[var(--ink)]">
      {/* HERO */}
      <section className="pt-10 pb-16 lg:pt-16 lg:pb-24 px-6 lg:px-8 border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-medium text-[var(--accent)]">
              SS Furniture · MG Road, Vijayawada
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-medium text-[var(--ink)] leading-[1.06] tracking-[-0.025em]">
              Furniture proportioned for quiet, enduring rooms
            </h1>

            <p className="text-base text-[var(--ink-secondary)] leading-relaxed max-w-md">
              Handcrafted sofas, solid walnut dining tables, seating, bedroom frames, and architectural lighting curated for modern Indian homes.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/products"
                className="h-11 px-5 inline-flex items-center gap-2 rounded-lg bg-[var(--ink)] text-[var(--surface)] text-sm font-medium hover:bg-[var(--ink)]/90 transition-colors duration-150"
              >
                Shop catalog
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
              <Link
                href="/contact"
                className="h-11 px-5 inline-flex items-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-raised)] transition-colors duration-150"
              >
                Visit showroom
              </Link>
            </div>

            <div className="pt-6 border-t border-[var(--border)] grid grid-cols-4 gap-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-mono text-xl font-medium text-[var(--ink)] tabular-nums leading-none">
                    {stat.value}
                  </p>
                  <p className="text-xs text-[var(--ink-muted)] mt-1.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--surface-raised)]">
              <Image
                src={current.image}
                alt={`${current.name} collection`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-black/70 via-black/25 to-transparent flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-white/75 mb-1">
                    {current.count} pieces
                  </p>
                  <p className="font-serif text-xl sm:text-2xl font-medium text-white leading-tight">
                    {current.name} — {current.note}
                  </p>
                </div>
                <Link
                  href={`/products?category=${encodeURIComponent(current.categoryQuery)}`}
                  className="shrink-0 h-9 px-3.5 inline-flex items-center gap-1.5 rounded-lg bg-[var(--surface)] text-[var(--ink)] text-xs font-medium hover:bg-[var(--surface-raised)] transition-colors duration-150"
                >
                  Explore
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </div>

            <div
              className="flex items-center gap-2 overflow-x-auto pb-1"
              role="tablist"
              aria-label="Hero room categories"
            >
              {showcaseCollections.map((col, idx) => {
                const isActive = idx === activeCollection;
                return (
                  <button
                    key={col.name}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCollection(idx)}
                    className={`h-9 px-3.5 rounded-lg text-sm whitespace-nowrap transition-colors duration-150 border ${
                      isActive
                        ? "bg-[var(--ink)] text-[var(--surface)] border-[var(--ink)] font-medium"
                        : "bg-[var(--surface)] text-[var(--ink-secondary)] border-[var(--border)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {col.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* COLLECTIONS — Varied editorial rhythm */}
      <section className="py-16 lg:py-20 px-6 lg:px-8 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-[var(--accent)] mb-2">
                Collections
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--ink)] leading-[1.15]">
                Browse by room
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors duration-150"
            >
              View all pieces
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            {showcaseCollections.map((cat, idx) => {
              const spanClass =
                idx < 2 ? "md:col-span-3" : "md:col-span-2";
              const aspectClass =
                idx < 2 ? "aspect-[16/10]" : "aspect-[4/3]";
              return (
                <Link
                  key={cat.name}
                  href={`/products?category=${encodeURIComponent(cat.categoryQuery)}`}
                  className={`group block ${spanClass}`}
                >
                  <div className="bg-[var(--bg)] rounded-xl border border-[var(--border)] hover:border-[var(--border-strong)] transition-colors duration-150 overflow-hidden">
                    <div
                      className={`relative ${aspectClass} bg-[var(--surface-raised)] overflow-hidden`}
                    >
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        sizes={
                          idx < 2
                            ? "(max-width: 768px) 100vw, 50vw"
                            : "(max-width: 768px) 100vw, 33vw"
                        }
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4 flex items-center justify-between gap-4">
                      <div>
                        <h3 className="text-base font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors duration-150">
                          {cat.name}
                        </h3>
                        <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                          {cat.note}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums shrink-0">
                        {cat.count} products
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-16 lg:py-20 px-6 lg:px-8 border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-[var(--accent)] mb-2">
                Catalog highlights
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--ink)] leading-[1.15]">
                Featured pieces
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors duration-150"
            >
              Explore all products
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CRAFT & SERVICE STANDARDS */}
      <section className="py-16 lg:py-20 px-6 lg:px-8 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[var(--accent)] mb-2">
              Service & craft
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--ink)] leading-[1.15] mb-3">
              Why choose SS Furniture
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed max-w-md">
              Every piece ships with white-glove placement, straightforward returns, and long-term structural coverage.
            </p>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-[var(--bg)] rounded-xl p-5 border border-[var(--border)]"
                >
                  <Icon
                    className="w-4 h-4 text-[var(--ink-secondary)] mb-3"
                    strokeWidth={1.5}
                  />
                  <h3 className="text-base font-medium text-[var(--ink)] mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 lg:py-20 px-6 lg:px-8 border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto">
          <div className="max-w-xl mb-10">
            <p className="text-xs font-medium text-[var(--accent)] mb-2">
              Reviews
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--ink)] leading-[1.15]">
              What customers say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((item) => (
              <div
                key={item.name}
                className="bg-[var(--surface)] rounded-xl p-6 border border-[var(--border)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 text-[var(--accent)] fill-[var(--accent)]"
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed mb-6">
                    {item.text}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-[var(--border)]">
                  <div className="w-9 h-9 rounded-lg bg-[var(--surface-raised)] border border-[var(--border)] flex items-center justify-center font-mono text-xs font-medium text-[var(--ink)] shrink-0">
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[var(--ink)]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[var(--ink-muted)]">
                      {item.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHOWROOM & FIRST-ORDER OFFER */}
      <section className="py-16 lg:py-20 px-6 lg:px-8 bg-[var(--surface)]">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-[var(--surface-dark)] text-[var(--ink-on-dark)] border border-[var(--border)] p-8 lg:p-10 flex flex-col justify-between gap-8">
            <div className="max-w-lg">
              <p className="font-mono text-xs text-[var(--ink-on-dark-muted)] mb-3">
                First order · Code WELCOME10
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-medium text-[var(--ink-on-dark)] leading-[1.12] mb-3">
                Get 10% off your first order
              </h2>
              <p className="text-sm text-[var(--ink-on-dark-muted)] leading-relaxed">
                Apply <span className="font-mono text-[var(--ink-on-dark)]">WELCOME10</span> at checkout, or visit our Vijayawada showroom to inspect wood finishes and upholstery swatches in person.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 py-5 border-y border-[var(--border-dark)]">
              <div>
                <p className="font-mono text-base font-medium text-[var(--ink-on-dark)] tabular-nums">
                  10% off
                </p>
                <p className="text-xs text-[var(--ink-on-dark-muted)] mt-1">
                  First online order
                </p>
              </div>
              <div>
                <p className="font-mono text-base font-medium text-[var(--ink-on-dark)] tabular-nums">
                  ₹15,000+
                </p>
                <p className="text-xs text-[var(--ink-on-dark-muted)] mt-1">
                  Complimentary delivery
                </p>
              </div>
              <div>
                <p className="font-mono text-base font-medium text-[var(--ink-on-dark)] tabular-nums">
                  10 years
                </p>
                <p className="text-xs text-[var(--ink-on-dark-muted)] mt-1">
                  Structural warranty
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="h-11 px-5 inline-flex items-center gap-2 rounded-lg bg-[var(--ink-on-dark)] text-[var(--surface-dark)] text-sm font-medium hover:opacity-90 transition-opacity duration-150"
              >
                Shop now
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
              <Link
                href="/contact"
                className="h-11 px-5 inline-flex items-center rounded-lg border border-[var(--border-dark)] bg-[var(--surface-dark-raised)] text-sm font-medium text-[var(--ink-on-dark)] hover:border-white/25 transition-colors duration-150"
              >
                Book showroom visit
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[var(--bg)] rounded-2xl border border-[var(--border)] p-6 lg:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[var(--accent)] mb-2">
                Showroom
              </p>
              <h3 className="font-serif text-2xl font-medium text-[var(--ink)] mb-6">
                Visit us in Vijayawada
              </h3>
            </div>

            <div className="divide-y divide-[var(--border)]">
              <div className="py-3.5 flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 text-[var(--ink-muted)] mt-0.5 shrink-0"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-xs text-[var(--ink-muted)]">Address</p>
                  <p className="text-sm text-[var(--ink)] mt-0.5">
                    {siteConfig.address.street}, {siteConfig.address.city},{" "}
                    {siteConfig.address.region}
                  </p>
                </div>
              </div>
              <div className="py-3.5 flex items-start gap-3">
                <Phone
                  className="w-4 h-4 text-[var(--ink-muted)] mt-0.5 shrink-0"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-xs text-[var(--ink-muted)]">Phone</p>
                  <p className="font-mono text-sm text-[var(--ink)] tabular-nums mt-0.5">
                    {siteConfig.contact.phone}
                  </p>
                </div>
              </div>
              <div className="py-3.5 flex items-start gap-3">
                <Mail
                  className="w-4 h-4 text-[var(--ink-muted)] mt-0.5 shrink-0"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-xs text-[var(--ink-muted)]">Email</p>
                  <p className="text-sm text-[var(--ink)] mt-0.5">
                    {siteConfig.contact.email}
                  </p>
                </div>
              </div>
              <div className="pt-3.5 flex items-start gap-3">
                <Clock
                  className="w-4 h-4 text-[var(--ink-muted)] mt-0.5 shrink-0"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-xs text-[var(--ink-muted)]">Hours</p>
                  <p className="text-sm text-[var(--ink)] mt-0.5">
                    Mon–Sat: 10:00 AM – 8:00 PM · Sun: 11:00 AM – 6:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
