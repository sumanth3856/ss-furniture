"use client";

import Image from "next/image";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Interior Designer",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    rating: 5,
    text: "SS Furniture has transformed every project I have worked on. The finish is consistent, and the joinery in each piece holds up cleanly. My clients are always pleased with the result.",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Homeowner",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    rating: 5,
    text: "We furnished our living room with SS Furniture pieces. The Milano Sofa is deeply comfortable and the delivery team handled setup with care.",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    role: "Real Estate Developer",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    rating: 5,
    text: "For our residential projects, SS Furniture is a dependable partner. Their proportions and materials suit modern apartments without feeling overstated.",
  },
  {
    id: 4,
    name: "David Thompson",
    role: "Restaurant Owner",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    rating: 5,
    text: "The dining tables and chairs from SS Furniture have anchored our dining room for years. Guests notice the woodwork immediately, and they handle daily service well.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 px-6 lg:px-8 bg-[var(--surface)] border-t border-[var(--border)]">
      <div className="max-w-[1440px] mx-auto">
        <div className="max-w-xl mb-12">
          <p className="text-xs font-medium text-[var(--accent)] mb-2">
            Client notes
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-[var(--ink)] leading-[1.15] mb-3">
            From homes and studios we have furnished
          </h2>
          <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
            Rated 4.9 out of 5 across 12,500+ customers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-[var(--bg)] rounded-xl p-6 border border-[var(--border)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < testimonial.rating
                          ? "text-[var(--accent)] fill-[var(--accent)]"
                          : "text-[var(--border-strong)]"
                      }`}
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed mb-6">
                  {testimonial.text}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[var(--border)]">
                <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-[var(--surface-raised)] shrink-0">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[var(--ink)]">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs text-[var(--ink-muted)]">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
