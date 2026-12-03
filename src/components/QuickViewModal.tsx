"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ShoppingBag, Heart, Star, Check, Loader2 } from "lucide-react";
import type { Product } from "@/lib/data";
import { useCart } from "./CartContext";
import { useWishlist } from "./WishlistContext";
import { useToast } from "./Toast";

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const [isAdding, setIsAdding] = useState(false);
  const { addItem: addToCart, items } = useCart();
  const { isInWishlist, toggleItem } = useWishlist();
  const { showToast } = useToast();

  useEffect(() => {
    if (product) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [product]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (product) {
      document.addEventListener("keydown", handleEscape);
    }
    return () => document.removeEventListener("keydown", handleEscape);
  }, [product, onClose]);

  if (!product) return null;

  const isWishlisted = isInWishlist(product.id);
  const isInCart = items.some((item) => item.product_id === product.id);
  const isOutOfStock = product.in_stock === false;

  const handleAddToCart = async () => {
    if (isAdding || isOutOfStock) return;

    setIsAdding(true);
    try {
      await addToCart(product);
      showToast(`${product.name} added to cart`, "success");
      onClose();
    } catch {
      showToast("Failed to add to cart", "error");
    } finally {
      setIsAdding(false);
    }
  };

  const handleToggleWishlist = () => {
    toggleItem(product);
    showToast(
      isWishlisted ? "Removed from wishlist" : "Added to wishlist",
      "info"
    );
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/45 z-[100]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-3xl md:max-h-[90vh] bg-[var(--surface)] border border-[var(--border-strong)] rounded-2xl shadow-[0_12px_32px_rgba(0,0,0,0.12)] z-[101] overflow-hidden flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 h-9 w-9 inline-flex items-center justify-center rounded-lg bg-[var(--surface)]/95 border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors duration-150"
          aria-label="Close quick view"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>

        <div className="flex flex-col md:flex-row overflow-y-auto md:overflow-hidden">
          <div className="relative w-full md:w-1/2 aspect-[4/3] md:aspect-auto md:min-h-[380px] bg-[var(--surface-raised)]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>

          <div className="flex-1 p-6 md:p-8 flex flex-col">
            <span className="text-xs text-[var(--ink-muted)] mb-2">
              {product.category}
            </span>

            <h2
              id="quick-view-title"
              className="font-serif text-2xl font-medium text-[var(--ink)] leading-snug mb-3"
            >
              {product.name}
            </h2>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < 4
                        ? "text-[var(--accent)] fill-[var(--accent)]"
                        : "text-[var(--border-strong)]"
                    }`}
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                128 reviews
              </span>
            </div>

            <p className="font-mono text-xl font-medium text-[var(--ink)] tabular-nums mb-4">
              ₹{product.price.toLocaleString("en-IN")}
            </p>

            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed mb-6 flex-1">
              {product.description}
            </p>

            <div className="flex items-center gap-3">
              <button
                onClick={handleAddToCart}
                disabled={isAdding || isOutOfStock}
                className={`flex-1 h-11 px-5 inline-flex items-center justify-center gap-2 text-sm font-medium rounded-lg transition-colors duration-150 disabled:cursor-not-allowed ${
                  isOutOfStock
                    ? "bg-[var(--surface-raised)] text-[var(--ink-muted)] border border-[var(--border)]"
                    : isInCart
                      ? "bg-[var(--surface-raised)] text-[var(--positive)] border border-[var(--border)]"
                      : "bg-[var(--ink)] text-[var(--surface)] hover:bg-[var(--ink)]/90"
                }`}
              >
                {isOutOfStock ? (
                  "Unavailable"
                ) : isAdding ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} />
                    Adding
                  </>
                ) : isInCart ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={1.5} />
                    In cart
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
                    Add to cart
                  </>
                )}
              </button>
              <button
                onClick={handleToggleWishlist}
                className={`h-11 w-11 inline-flex items-center justify-center rounded-lg border transition-colors duration-150 ${
                  isWishlisted
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--surface)]"
                    : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                }`}
                aria-label={
                  isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
              >
                <Heart
                  className="w-4 h-4"
                  strokeWidth={1.5}
                  fill={isWishlisted ? "currentColor" : "none"}
                />
              </button>
            </div>

            <Link
              href={`/products/${product.id}`}
              onClick={onClose}
              className="mt-4 text-center text-sm text-[var(--ink-secondary)] hover:text-[var(--ink)] underline underline-offset-4 decoration-[var(--border-strong)] transition-colors duration-150 font-medium"
            >
              View full details
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
