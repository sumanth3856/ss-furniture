"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Check, Loader2, Bell, X } from "lucide-react";
import type { Product } from "@/lib/data";
import { useCart } from "./CartContext";
import { useWishlist } from "./WishlistContext";
import { useToast } from "./Toast";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [showNotifyModal, setShowNotifyModal] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notifySubmitted, setNotifySubmitted] = useState(false);

  const { addItem, items: cartItems } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const isInCart = cartItems.some((item) => item.product_id === product.id);
  const isLiked = isInWishlist(product.id);
  const isOutOfStock = product.in_stock === false;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isAdding || isInCart || isOutOfStock) return;

    setIsAdding(true);
    try {
      await addItem(product);
      showToast(`${product.name} added to cart`, "success");
    } catch {
      showToast("Failed to add to cart", "error");
    } finally {
      setIsAdding(false);
    }
  };

  const handleToggleLike = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      await toggleItem(product);
      showToast(
        isLiked ? "Removed from wishlist" : "Added to wishlist",
        "info"
      );
    } catch {
      showToast("Failed to update wishlist", "error");
    }
  };

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotifySubmitted(true);
    showToast("We will notify you when this piece is back in stock", "success");
    setTimeout(() => {
      setShowNotifyModal(false);
      setNotifySubmitted(false);
      setNotifyEmail("");
    }, 1800);
  };

  return (
    <>
      <article className="group bg-[var(--surface)] rounded-xl border border-[var(--border)] hover:border-[var(--border-strong)] transition-colors duration-150 overflow-hidden flex flex-col">
        <div className="relative aspect-[4/3] bg-[var(--surface-raised)] overflow-hidden">
          <Link href={`/products/${product.id}`} className="block w-full h-full">
            {!imageLoaded && (
              <div className="absolute inset-0 bg-[var(--surface-raised)]" />
            )}
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={`object-cover transition-opacity duration-300 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              } ${isOutOfStock ? "grayscale opacity-65" : ""}`}
              onLoad={() => setImageLoaded(true)}
            />
          </Link>

          <button
            type="button"
            onClick={handleToggleLike}
            className={`absolute top-3 right-3 h-8 w-8 rounded-lg border flex items-center justify-center transition-colors duration-150 ${
              isLiked
                ? "bg-[var(--ink)] border-[var(--ink)] text-[var(--surface)]"
                : "bg-[var(--surface)]/95 border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)]"
            }`}
            aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart
              className="w-4 h-4"
              strokeWidth={1.5}
              fill={isLiked ? "currentColor" : "none"}
            />
          </button>

          {isOutOfStock && (
            <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-[var(--surface)]/95 border border-[var(--border)] text-xs font-medium text-[var(--ink-secondary)]">
              Out of stock
            </div>
          )}
        </div>

        <div className="p-5 flex-1 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs text-[var(--ink-muted)]">
              {product.category}
            </span>
            <span
              className={`font-mono text-xs ${
                isOutOfStock
                  ? "text-[var(--negative)]"
                  : "text-[var(--ink-muted)]"
              }`}
            >
              {isOutOfStock ? "Unavailable" : "In stock"}
            </span>
          </div>

          <Link href={`/products/${product.id}`} className="block">
            <h3 className="text-base font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors duration-150 line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <p className="mt-1.5 text-sm text-[var(--ink-secondary)] line-clamp-2 leading-relaxed flex-1">
            {product.description}
          </p>

          <div className="mt-4 pt-4 border-t border-[var(--border)] flex items-center justify-between gap-3">
            <span className="font-mono text-base font-medium text-[var(--ink)] tabular-nums whitespace-nowrap">
              ₹{product.price.toLocaleString("en-IN")}
            </span>

            {isOutOfStock ? (
              <button
                type="button"
                onClick={() => setShowNotifyModal(true)}
                className="h-9 px-3.5 inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-raised)] text-sm font-medium text-[var(--ink)] hover:bg-[var(--border)] transition-colors duration-150"
              >
                <Bell className="w-4 h-4" strokeWidth={1.5} />
                Notify me
              </button>
            ) : (
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isAdding || isInCart}
                className={`h-9 px-3.5 inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                  isInCart
                    ? "bg-[var(--surface-raised)] text-[var(--positive)] border border-[var(--border)]"
                    : "bg-[var(--ink)] text-[var(--surface)] hover:bg-[var(--ink)]/90 active:scale-[0.98]"
                } disabled:cursor-default`}
              >
                {isAdding ? (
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
            )}
          </div>
        </div>
      </article>

      {showNotifyModal && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-50"
            onClick={() => setShowNotifyModal(false)}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby={`notify-title-${product.id}`}
              className="pointer-events-auto bg-[var(--surface)] border border-[var(--border-strong)] rounded-2xl p-6 w-full max-w-md shadow-[0_8px_24px_rgba(0,0,0,0.08)] relative"
            >
              <button
                type="button"
                onClick={() => setShowNotifyModal(false)}
                className="absolute top-4 right-4 h-8 w-8 inline-flex items-center justify-center rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-raised)] transition-colors duration-150"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>

              <div className="mb-5 pr-8">
                <h3
                  id={`notify-title-${product.id}`}
                  className="text-lg font-medium text-[var(--ink)] mb-1"
                >
                  Stock notification
                </h3>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  Leave your email and we will let you know when{" "}
                  <span className="font-medium text-[var(--ink)]">
                    {product.name}
                  </span>{" "}
                  returns to the showroom.
                </p>
              </div>

              {notifySubmitted ? (
                <div className="py-4 px-4 rounded-lg bg-[var(--surface-raised)] border border-[var(--border)] flex items-center gap-3 text-sm text-[var(--ink)]">
                  <Check
                    className="w-4 h-4 text-[var(--positive)] shrink-0"
                    strokeWidth={1.5}
                  />
                  <span>Request saved. We will email you once it is available.</span>
                </div>
              ) : (
                <form onSubmit={handleNotifySubmit} className="space-y-4">
                  <input
                    type="email"
                    required
                    placeholder="Email address"
                    value={notifyEmail}
                    onChange={(e) => setNotifyEmail(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[var(--bg)] border border-[var(--border-strong)] rounded-lg focus:border-[var(--ink)] focus:outline-none text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors duration-150"
                  />
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setShowNotifyModal(false)}
                      className="flex-1 h-10 px-4 border border-[var(--border-strong)] bg-[var(--surface-raised)] text-[var(--ink)] text-sm font-medium rounded-lg hover:bg-[var(--border)] transition-colors duration-150"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 h-10 px-4 bg-[var(--ink)] text-[var(--surface)] text-sm font-medium rounded-lg hover:bg-[var(--ink)]/90 transition-colors duration-150"
                    >
                      Notify me
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
