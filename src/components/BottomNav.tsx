"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, Search, Info, MapPin, ShoppingBag, Heart } from "lucide-react";
import { useCart } from "./CartContext";
import { useWishlist } from "./WishlistContext";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/products", label: "Catalog", icon: Search },
  { href: "/about", label: "About", icon: Info },
  { href: "/contact", label: "Showroom", icon: MapPin },
];

export default function BottomNav() {
  const pathname = usePathname();
  const { itemCount: cartCount } = useCart();
  const { itemCount: wishlistCount } = useWishlist();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const isCartActive = pathname === "/cart";
  const isWishlistActive = pathname === "/wishlist";

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 md:hidden z-50 bg-[var(--surface)] border-t border-[var(--border-strong)] safe-area-bottom"
    >
      <div className="flex items-center justify-between px-2 py-1.5">
        {navItems.map((item) => {
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 flex flex-col items-center justify-center py-1.5 px-1 rounded-lg transition-colors duration-150 ${
                isActive
                  ? "text-[var(--ink)] bg-[var(--surface-raised)]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              <Icon className="w-[18px] h-[18px]" strokeWidth={1.5} />
              <span className="text-[11px] mt-1 font-medium leading-none">
                {item.label}
              </span>
            </Link>
          );
        })}

        <Link
          href="/wishlist"
          className={`flex-1 flex flex-col items-center justify-center py-1.5 px-1 rounded-lg transition-colors duration-150 ${
            isWishlistActive
              ? "text-[var(--ink)] bg-[var(--surface-raised)]"
              : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
          }`}
        >
          <div className="relative">
            <Heart
              className="w-[18px] h-[18px]"
              strokeWidth={1.5}
              fill={isWishlistActive ? "currentColor" : "none"}
            />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 font-mono text-[11px] leading-none tabular-nums text-[var(--accent)] font-medium">
                {wishlistCount > 99 ? "99+" : wishlistCount}
              </span>
            )}
          </div>
          <span className="text-[11px] mt-1 font-medium leading-none">Saved</span>
        </Link>

        <Link
          href="/cart"
          className={`flex-1 flex flex-col items-center justify-center py-1.5 px-1 rounded-lg transition-colors duration-150 ${
            isCartActive
              ? "text-[var(--ink)] bg-[var(--surface-raised)]"
              : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
          }`}
        >
          <div className="relative">
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 font-mono text-[11px] leading-none tabular-nums text-[var(--accent)] font-medium">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </div>
          <span className="text-[11px] mt-1 font-medium leading-none">Cart</span>
        </Link>
      </div>

      <style jsx global>{`
        .safe-area-bottom {
          padding-bottom: env(safe-area-inset-bottom, 4px);
        }
        @supports (padding-bottom: env(safe-area-inset-bottom)) {
          .safe-area-bottom {
            padding-bottom: max(env(safe-area-inset-bottom), 4px);
          }
        }
      `}</style>
    </nav>
  );
}
