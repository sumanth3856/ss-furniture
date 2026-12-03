"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, ShoppingBag, Heart, X } from "lucide-react";
import { useCart } from "./CartContext";
import { useWishlist } from "./WishlistContext";
import Logo from "./Logo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { itemCount: cartCount } = useCart();
  const { itemCount: wishlistCount } = useWishlist();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <header
      className={`hidden md:block sticky top-0 z-40 border-b transition-colors duration-150 ${
        isScrolled
          ? "bg-[var(--surface)] border-[var(--border-strong)]"
          : "bg-[var(--bg)] border-[var(--border)]"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Logo size="md" />

          <nav className="flex items-center gap-1" role="menubar" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  role="menuitem"
                  aria-current={isActive ? "page" : undefined}
                  className={`px-3.5 py-2 text-sm rounded-lg transition-colors duration-150 ${
                    isActive
                      ? "bg-[var(--surface-raised)] text-[var(--ink)] font-medium"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--surface-raised)]/60"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--surface-raised)] transition-colors duration-150"
              aria-label="Search"
              aria-expanded={isSearchOpen}
            >
              <Search className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <Link
              href="/wishlist"
              className="h-9 px-2.5 inline-flex items-center gap-1.5 rounded-lg text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--surface-raised)] transition-colors duration-150"
              aria-label={`Wishlist, ${wishlistCount} items`}
            >
              <Heart className="w-4 h-4" strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="font-mono text-xs tabular-nums text-[var(--ink)]">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              className="h-9 px-2.5 inline-flex items-center gap-1.5 rounded-lg text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--surface-raised)] transition-colors duration-150"
              aria-label={`Cart, ${cartCount} items`}
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="font-mono text-xs tabular-nums text-[var(--ink)]">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              href="/contact"
              className="ml-2 h-9 px-4 inline-flex items-center justify-center rounded-lg bg-[var(--ink)] text-[var(--surface)] text-sm font-medium hover:bg-[var(--ink)]/90 transition-colors duration-150"
            >
              Visit showroom
            </Link>
          </div>
        </div>

        {isSearchOpen && (
          <div className="py-3 border-t border-[var(--border)]">
            <form onSubmit={handleSearch} className="max-w-xl mx-auto">
              <div className="relative flex items-center">
                <Search
                  className="absolute left-3.5 w-4 h-4 text-[var(--ink-muted)] pointer-events-none"
                  strokeWidth={1.5}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search"
                  className="w-full h-10 pl-10 pr-10 bg-[var(--surface)] rounded-lg border border-[var(--border-strong)] focus:border-[var(--ink)] focus:outline-none text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors duration-150"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  className="absolute right-2 p-1.5 rounded-md text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-raised)] transition-colors duration-150"
                  aria-label="Close search"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </header>
  );
}
