"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  ArrowRight,
  Truck,
  Shield,
  RefreshCw,
  Loader2,
  Heart,
} from "lucide-react";
import { useCart } from "@/components/CartContext";
import { useWishlist } from "@/components/WishlistContext";
import { useToast } from "@/components/Toast";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function CartPage() {
  const {
    items,
    removeItem,
    updateQuantity,
    clearCart,
    subtotal,
    itemCount,
    isLoading,
  } = useCart();
  const { addItem: addToWishlist } = useWishlist();
  const { showToast } = useToast();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [savingToWishlistId, setSavingToWishlistId] = useState<string | null>(
    null
  );
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(
    null
  );

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    showToast("Redirecting to checkout", "info");
    setIsCheckingOut(false);
  };

  const handleRemove = async (id: string, name: string) => {
    setShowDeleteConfirm(null);
    setRemovingId(id);
    try {
      await removeItem(id);
      showToast(`${name} removed from cart`, "info");
    } finally {
      setRemovingId(null);
    }
  };

  const handleSaveForLater = async (item: (typeof items)[0]) => {
    if (!item.products) return;
    setSavingToWishlistId(item.id);
    try {
      await addToWishlist(item.products);
      await removeItem(item.id);
      showToast(`${item.products.name} saved to wishlist`, "success");
    } catch {
      showToast("Failed to save item", "error");
    } finally {
      setSavingToWishlistId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg)]">
        <div className="flex items-center gap-3 text-sm text-[var(--ink-secondary)]">
          <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} />
          <span>Loading cart</span>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[var(--bg)]">
        <section className="bg-[var(--surface)] border-b border-[var(--border)]">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-8 py-4">
            <Breadcrumbs />
          </div>
        </section>
        <section className="flex items-center justify-center min-h-[calc(100vh-140px)] px-6">
          <div className="max-w-md mx-auto text-center bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-8">
            <ShoppingBag
              className="w-8 h-8 text-[var(--ink-muted)] mx-auto mb-4"
              strokeWidth={1.5}
            />
            <h1 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--ink)] mb-2">
              Your cart is empty
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] mb-6 leading-relaxed">
              Browse the catalog to add sofas, tables, lighting, or bedroom pieces.
            </p>
            <Link
              href="/products"
              className="h-10 px-5 inline-flex items-center gap-2 bg-[var(--ink)] text-[var(--surface)] text-sm font-medium rounded-lg hover:bg-[var(--ink)]/90 transition-colors duration-150"
            >
              Browse catalog
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const freeDeliveryThreshold = 15000;
  const remainingForFreeDelivery = Math.max(
    0,
    freeDeliveryThreshold - subtotal
  );
  const deliveryFee = remainingForFreeDelivery > 0 ? 999 : 0;
  const total = subtotal + deliveryFee;
  const progressPct = Math.min(100, (subtotal / freeDeliveryThreshold) * 100);

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <section className="bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8 py-4">
          <Breadcrumbs />
          <div className="pt-4 pb-2 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--ink)]">
                Shopping cart
              </h1>
              <p className="font-mono text-xs text-[var(--ink-muted)] tabular-nums mt-1">
                {itemCount} {itemCount === 1 ? "item" : "items"} · ₹
                {subtotal.toLocaleString("en-IN")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 lg:py-12 px-6 lg:px-8">
        <div className="max-w-[1440px] mx-auto space-y-6">
          {remainingForFreeDelivery > 0 && (
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-4">
              <div className="flex items-center justify-between gap-4 mb-2.5">
                <div className="flex items-center gap-2.5 text-sm text-[var(--ink)]">
                  <Truck
                    className="w-4 h-4 text-[var(--ink-muted)] shrink-0"
                    strokeWidth={1.5}
                  />
                  <span>
                    Add{" "}
                    <span className="font-mono font-medium tabular-nums">
                      ₹{remainingForFreeDelivery.toLocaleString("en-IN")}
                    </span>{" "}
                    more for complimentary delivery
                  </span>
                </div>
                <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                  {Math.round(progressPct)}%
                </span>
              </div>
              <div className="h-1.5 bg-[var(--surface-raised)] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[var(--accent)] rounded-full transition-[width] duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* CART ITEMS */}
            <div className="lg:col-span-8 space-y-3">
              {items
                .filter((item) => item.products)
                .map((item) => {
                  const product = item.products;
                  if (!product) return null;
                  const isRemoving = removingId === item.id;
                  const isSaving = savingToWishlistId === item.id;
                  const showConfirm = showDeleteConfirm === item.id;

                  return (
                    <div
                      key={item.id}
                      className="bg-[var(--surface)] rounded-xl border border-[var(--border)] overflow-hidden"
                    >
                      <div className="p-4 sm:p-5 flex gap-4">
                        <Link
                          href={`/products/${product.id}`}
                          className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-lg overflow-hidden bg-[var(--surface-raised)] shrink-0 border border-[var(--border)]"
                        >
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="112px"
                            className="object-cover"
                          />
                        </Link>

                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="text-xs text-[var(--ink-muted)]">
                                {product.category}
                              </p>
                              <Link
                                href={`/products/${product.id}`}
                                className="block text-base font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors duration-150 truncate mt-0.5"
                              >
                                {product.name}
                              </Link>
                            </div>
                            <button
                              onClick={() =>
                                setShowDeleteConfirm(
                                  showConfirm ? null : item.id
                                )
                              }
                              disabled={isRemoving || isSaving}
                              className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-[var(--ink-muted)] hover:text-[var(--negative)] hover:bg-[var(--surface-raised)] transition-colors duration-150 shrink-0"
                              aria-label="Remove item options"
                            >
                              <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                            </button>
                          </div>

                          <div className="flex items-center justify-between gap-4 mt-4">
                            <div className="inline-flex items-center border border-[var(--border-strong)] rounded-lg bg-[var(--bg)]">
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity - 1)
                                }
                                disabled={item.quantity <= 1}
                                className="h-8 w-8 inline-flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink)] disabled:opacity-40 transition-colors duration-150"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3.5 h-3.5" strokeWidth={1.5} />
                              </button>
                              <span className="w-8 text-center font-mono text-sm font-medium text-[var(--ink)] tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity + 1)
                                }
                                className="h-8 w-8 inline-flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors duration-150"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
                              </button>
                            </div>

                            <div className="text-right">
                              <p className="font-mono text-base font-medium text-[var(--ink)] tabular-nums">
                                ₹
                                {(product.price * item.quantity).toLocaleString(
                                  "en-IN"
                                )}
                              </p>
                              {item.quantity > 1 && (
                                <p className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                                  ₹{product.price.toLocaleString("en-IN")} each
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {showConfirm && (
                        <div className="px-4 sm:px-5 py-3 bg-[var(--surface-raised)] border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                          <p className="text-xs text-[var(--ink-secondary)]">
                            Remove from cart or move to saved pieces?
                          </p>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleSaveForLater(item)}
                              disabled={isSaving}
                              className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink)] bg-[var(--surface)] rounded-lg border border-[var(--border-strong)] hover:bg-[var(--bg)] transition-colors duration-150 disabled:opacity-50"
                            >
                              {isSaving ? (
                                <Loader2
                                  className="w-3.5 h-3.5 animate-spin"
                                  strokeWidth={1.5}
                                />
                              ) : (
                                <Heart className="w-3.5 h-3.5" strokeWidth={1.5} />
                              )}
                              Save for later
                            </button>
                            <button
                              onClick={() =>
                                handleRemove(item.id, product.name)
                              }
                              disabled={isRemoving}
                              className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-medium text-white bg-[var(--negative)] rounded-lg hover:opacity-90 transition-opacity duration-150 disabled:opacity-50"
                            >
                              {isRemoving ? (
                                <Loader2
                                  className="w-3.5 h-3.5 animate-spin"
                                  strokeWidth={1.5}
                                />
                              ) : (
                                <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                              )}
                              Remove
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

              <div className="flex items-center justify-between pt-3">
                <button
                  onClick={() => clearCart()}
                  className="text-xs text-[var(--ink-muted)] hover:text-[var(--negative)] transition-colors duration-150 inline-flex items-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                  Clear cart
                </button>
                <Link
                  href="/products"
                  className="text-xs font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors duration-150 inline-flex items-center gap-1.5"
                >
                  Continue shopping
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </div>

            {/* ORDER SUMMARY */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 bg-[var(--surface)] rounded-2xl border border-[var(--border)] p-6 space-y-5">
                <h2 className="font-serif text-xl font-medium text-[var(--ink)]">
                  Order summary
                </h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-[var(--ink-secondary)]">
                    <span>Subtotal ({itemCount})</span>
                    <span className="font-mono font-medium text-[var(--ink)] tabular-nums">
                      ₹{subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex justify-between text-[var(--ink-secondary)]">
                    <span>Delivery</span>
                    <span
                      className={`font-mono tabular-nums ${
                        remainingForFreeDelivery === 0
                          ? "text-[var(--positive)] font-medium"
                          : "text-[var(--ink)]"
                      }`}
                    >
                      {remainingForFreeDelivery > 0 ? "₹999" : "Free"}
                    </span>
                  </div>
                  <div className="flex justify-between text-[var(--ink-secondary)]">
                    <span>Tax</span>
                    <span className="text-[var(--ink)]">Included</span>
                  </div>
                  <div className="pt-3 border-t border-[var(--border)] flex justify-between items-baseline">
                    <span className="text-base font-medium text-[var(--ink)]">
                      Total
                    </span>
                    <span className="font-mono text-xl font-medium text-[var(--ink)] tabular-nums">
                      ₹{total.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full h-11 px-5 bg-[var(--ink)] text-[var(--surface)] text-sm font-medium rounded-lg hover:bg-[var(--ink)]/90 transition-colors duration-150 disabled:opacity-50 inline-flex items-center justify-center gap-2"
                >
                  {isCheckingOut ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} />
                      Processing
                    </>
                  ) : (
                    <>
                      Proceed to checkout
                      <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                    </>
                  )}
                </button>

                <div className="space-y-2.5 pt-4 border-t border-[var(--border)] text-xs text-[var(--ink-secondary)]">
                  <div className="flex items-center gap-2.5">
                    <Truck className="w-4 h-4 text-[var(--ink-muted)] shrink-0" strokeWidth={1.5} />
                    <span>Free delivery on orders above ₹15,000</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Shield className="w-4 h-4 text-[var(--ink-muted)] shrink-0" strokeWidth={1.5} />
                    <span>10-year structural warranty included</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <RefreshCw className="w-4 h-4 text-[var(--ink-muted)] shrink-0" strokeWidth={1.5} />
                    <span>30-day return policy</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
