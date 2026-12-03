"use client";

import Link from "next/link";
import { ArrowLeft, MapPin, Phone, Mail } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { siteConfig } from "@/lib/config";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <section className="bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8 py-4">
          <Breadcrumbs />
          <div className="pt-4 pb-2">
            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--ink)]">
              Privacy policy
            </h1>
            <p className="font-mono text-xs text-[var(--ink-muted)] mt-1.5">
              Last updated: March 2026
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-[var(--surface)] rounded-2xl border border-[var(--border)] p-6 sm:p-10 space-y-8">
          <section className="space-y-3">
            <h2 className="text-lg font-medium text-[var(--ink)]">
              Information we collect
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              At SS Furniture, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or place an order.
            </p>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              We collect personal information you voluntarily provide when you register an account, place an order, subscribe to updates, or contact our team—including your name, email address, phone number, postal address, payment details, and order preferences.
            </p>
          </section>

          <section className="pt-6 border-t border-[var(--border)] space-y-3">
            <h2 className="text-lg font-medium text-[var(--ink)]">
              How we use your information
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[var(--ink-secondary)]">
              <li>Process and fulfill furniture orders and delivery scheduling</li>
              <li>Send order confirmations and service updates</li>
              <li>Respond to inquiries and provide design consultations</li>
              <li>Improve our website, catalog, and showroom support</li>
              <li>Detect and prevent fraud and comply with legal obligations</li>
            </ul>
          </section>

          <section className="pt-6 border-t border-[var(--border)] space-y-3">
            <h2 className="text-lg font-medium text-[var(--ink)]">
              Information sharing
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              We do not sell or rent your personal information. We share details only with payment and delivery partners needed to fulfill your order, or with legal authorities when required by law.
            </p>
          </section>

          <section className="pt-6 border-t border-[var(--border)] space-y-3">
            <h2 className="text-lg font-medium text-[var(--ink)]">
              Data retention and security
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              We retain personal information only as long as needed to fulfill orders and support warranties, or as required by law. You may request deletion of your data at any time by contacting us.
            </p>
          </section>

          <section className="pt-6 border-t border-[var(--border)] space-y-4">
            <h2 className="text-lg font-medium text-[var(--ink)]">
              Contact us
            </h2>
            <div className="bg-[var(--bg)] rounded-xl p-5 border border-[var(--border)] space-y-2.5 text-sm text-[var(--ink)]">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[var(--ink-muted)]" strokeWidth={1.5} />
                <span>
                  {siteConfig.address.street}, {siteConfig.address.city},{" "}
                  {siteConfig.address.region} {siteConfig.address.postalCode}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[var(--ink-muted)]" strokeWidth={1.5} />
                <span className="font-mono tabular-nums">
                  {siteConfig.contact.phone}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[var(--ink-muted)]" strokeWidth={1.5} />
                <span>privacy@ssfurniture.in</span>
              </div>
            </div>
          </section>

          <div className="pt-6 border-t border-[var(--border)]">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors duration-150"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              Back to home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
