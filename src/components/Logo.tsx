"use client";

import Link from "next/link";

interface LogoProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  variant?: "dark" | "light" | "admin";
  className?: string;
}

const logoConfig = {
  xs: { icon: 20, text: "text-sm", gap: "gap-2" },
  sm: { icon: 24, text: "text-base", gap: "gap-2" },
  md: { icon: 28, text: "text-[17px]", gap: "gap-2.5" },
  lg: { icon: 32, text: "text-lg", gap: "gap-3" },
  xl: { icon: 36, text: "text-xl", gap: "gap-3" },
};

const LogoIcon = ({
  size = "md",
  className = "text-current",
}: {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
}) => {
  const iconSize = logoConfig[size].icon;

  return (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="SS Furniture mark"
      className={className}
      style={{ display: "block", flexShrink: 0 }}
    >
      {/* Sculpted architectural lounge chair side-profile */}
      <path
        d="M8.5 7L12 18.5L9.5 25.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 18.5H22.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M22.5 25.5V14.5C22.5 13.6716 21.8284 13 21 13H10.3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 22H22.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
};

export default function Logo({
  size = "md",
  showText = true,
  variant = "dark",
  className = "",
}: LogoProps) {
  const config = logoConfig[size];
  const textColor =
    variant === "light"
      ? "text-[var(--ink-on-dark)]"
      : variant === "admin"
        ? "text-[var(--admin-ink)]"
        : "text-[var(--ink)]";

  return (
    <Link
      href="/"
      className={`inline-flex items-center ${config.gap} ${textColor} transition-opacity duration-150 hover:opacity-80 ${className}`}
      style={{ textDecoration: "none" }}
    >
      <LogoIcon size={size} />
      {showText && (
        <span
          className={`${config.text} font-semibold tracking-[-0.02em] leading-none whitespace-nowrap`}
        >
          SS{" "}
          <span className="font-normal opacity-80">Furniture</span>
        </span>
      )}
    </Link>
  );
}

export { LogoIcon };
