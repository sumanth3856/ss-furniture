"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

const routeNames: Record<string, string> = {
  products: "Products",
  about: "About",
  contact: "Contact",
  cart: "Cart",
  wishlist: "Wishlist",
  privacy: "Privacy policy",
};

export default function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;

  const breadcrumbs = [
    { label: "Home", href: "/" },
    ...segments.map((segment, index) => ({
      label:
        routeNames[segment] ||
        segment.charAt(0).toUpperCase() + segment.slice(1),
      href: "/" + segments.slice(0, index + 1).join("/"),
    })),
  ];

  return (
    <nav aria-label="Breadcrumb" className="py-1">
      <ol className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          return (
            <li key={crumb.href} className="flex items-center gap-2">
              {index > 0 && (
                <ChevronRight
                  className="w-3.5 h-3.5 text-[var(--ink-muted)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span
                  className="text-[var(--ink)] font-medium"
                  aria-current="page"
                >
                  {crumb.label}
                </span>
              ) : (
                <Link
                  href={crumb.href}
                  className="hover:text-[var(--ink)] transition-colors duration-150"
                >
                  {crumb.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
