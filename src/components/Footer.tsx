"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/config";
import Logo from "./Logo";

const footerLinks = {
  quickLinks: [
    { label: "Products", href: "/products" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Showroom", href: "/contact" },
  ],
  categories: [
    { label: "Sofas", href: "/products?category=Sofas" },
    { label: "Tables", href: "/products?category=Tables" },
    { label: "Chairs", href: "/products?category=Chairs" },
    { label: "Bedroom", href: "/products?category=Bedroom" },
    { label: "Lighting", href: "/products?category=Lighting" },
  ],
  support: [
    { label: "Shipping & delivery", href: "/contact" },
    { label: "Returns policy", href: "/contact" },
    { label: "10-year warranty", href: "/contact" },
    { label: "Design consultation", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[var(--surface-dark)] text-[var(--ink-on-dark)] pt-16 pb-8 px-6 lg:px-8 border-t border-[var(--border-dark)]">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-[var(--border-dark)]">
          <div className="col-span-2 lg:col-span-3 max-w-sm">
            <div className="mb-4">
              <Logo size="lg" variant="light" />
            </div>
            <p className="text-sm text-[var(--ink-on-dark-muted)] leading-relaxed mb-6">
              Crafted sofas, dining tables, seating, bedroom furniture, and lighting from our Vijayawada showroom.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="h-10 px-4 inline-flex items-center gap-2 rounded-lg bg-[var(--ink-on-dark)] text-[var(--surface-dark)] text-sm font-medium hover:opacity-90 transition-opacity duration-150"
              >
                Browse catalog
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
              <Link
                href="/contact"
                className="h-10 px-4 inline-flex items-center rounded-lg border border-[var(--border-dark)] bg-[var(--surface-dark-raised)] text-sm text-[var(--ink-on-dark)] hover:border-white/25 transition-colors duration-150"
              >
                Book showroom visit
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-medium text-[var(--ink-on-dark)] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)] transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-medium text-[var(--ink-on-dark)] mb-4">
              Collections
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.categories.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)] transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-medium text-[var(--ink-on-dark)] mb-4">
              Support
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)] transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <h4 className="text-sm font-medium text-[var(--ink-on-dark)] mb-4">
              Showroom
            </h4>
            <ul className="space-y-3 text-sm text-[var(--ink-on-dark-muted)]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.5} />
                <span>
                  {siteConfig.address.street}, {siteConfig.address.city}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[var(--ink-on-dark)] transition-colors duration-150 tabular-nums"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-[var(--ink-on-dark)] transition-colors duration-150 break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--ink-on-dark-muted)]">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="hover:text-[var(--ink-on-dark)] transition-colors duration-150"
            >
              Privacy policy
            </Link>
            <Link
              href="/contact"
              className="hover:text-[var(--ink-on-dark)] transition-colors duration-150"
            >
              Terms of service
            </Link>
            <Link
              href="/contact"
              className="hover:text-[var(--ink-on-dark)] transition-colors duration-150"
            >
              Refund policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
