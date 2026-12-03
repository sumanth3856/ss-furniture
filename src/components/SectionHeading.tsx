"use client";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-8 ${centered ? "text-center" : "text-left"}`}>
      {eyebrow && (
        <p className="mb-2 text-xs font-medium text-[var(--accent)]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-2xl md:text-3xl font-medium text-[var(--ink)] leading-[1.15] tracking-[-0.015em]">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-2 text-sm text-[var(--ink-secondary)] max-w-xl leading-relaxed ${
            centered ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
