"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  ShoppingBag,
  X,
  ArrowRight,
  Loader2,
  Check,
  Plus,
  Minus,
} from "lucide-react";
import { useWishlist } from "@/components/WishlistContext";
import { useCart } from "@/components/CartContext";
import { useToast } from "@/components/Toast";
import Breadcrumbs from "@/components/Breadcrumbs";

interface WishlistItemType {
  id: string;
  product_id: number;
  products?: {
    id: number;
    name: string;
    description: string;
    price: number;
    category: string;
    image: string;
  };
}

export default function WishlistPage() {
  const { items, removeItem, isLoading } = useWishlist();
  const { addItem: addToCart, items: cartItems } = useCart();
  const { showToast } = useToast();

  const [removingId, setRemovingId] = useState<string | null>(null);
  const [addingToCartId, setAddingToCartId] = useState<string | null>(null);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [showQuantityModal, setShowQuantityModal] = useState<string | null>(
    null
  );
  const [movingAllToCart, setMovingAllToCart] = useState(false);
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());

  const getQuantity = (id: string) => quantities[id] || 1;

  const handleQuantityChange = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] || 1) + delta),
    }));
  };

  const handleAddToCart = async (item: WishlistItemType) => {
    if (!item.products) return;
    const quantity = getQuantity(item.id);
    setAddingToCartId(item.id);
    setShowQuantityModal(null);

    try {
      for (let i = 0; i < quantity; i++) {
        await addToCart(item.products);
      }
      await removeItem(item.product_id);
      setSelectedItems((prev) => {
        const next = new Set(prev);
        next.delete(item.id);
        return next;
      });
      showToast(`${item.products.name} moved to cart`, "success");
    } catch {
      showToast("Failed to add to cart", "error");
    } finally {
      setAddingToCartId(null);
    }
  };

  const handleQuickAddToCart = async (item: WishlistItemType) => {
    if (!item.products) return;
    setAddingToCartId(item.id);
    try {
      await addToCart(item.products);
      await removeItem(item.product_id);
      setSelectedItems((prev) => {
        const next = new Set(prev);
        next.delete(item.id);
        return next;
      });
      showToast(`${item.products.name} moved to cart`, "success");
    } catch {
      showToast("Failed to add to cart", "error");
    } finally {
      setAddingToCartId(null);
    }
  };

  const handleRemove = async (item: WishlistItemType) => {
    setRemovingId(item.id);
    try {
      await removeItem(item.product_id);
      setSelectedItems((prev) => {
        const next = new Set(prev);
        next.delete(item.id);
        return next;
      });
      showToast(
        `${item.products?.name || "Item"} removed from wishlist`,
        "info"
      );
    } catch {
      showToast("Failed to remove", "error");
    } finally {
      setRemovingId(null);
    }
  };

  const handleMoveAllToCart = async () => {
    if (movingAllToCart || items.length === 0) return;

    const targetItems =
      selectedItems.size > 0
        ? items.filter((item) => selectedItems.has(item.id))
        : items;

    setMovingAllToCart(true);
    let addedCount = 0;

    for (const item of targetItems) {
      if (!item.products) continue;
      try {
        await addToCart(item.products);
        await removeItem(item.product_id);
        addedCount++;
      } catch {
        // Continue with remaining items
      }
    }

    setSelectedItems(new Set());
    if (addedCount > 0) {
      showToast(`${addedCount} items moved to cart`, "success");
    }
    setMovingAllToCart(false);
  };

  const toggleSelectItem = (id: string) => {
    setSelectedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectAll = () => {
    if (selectedItems.size === items.length) {
      setSelectedItems(new Set());
    } else {
      setSelectedItems(new Set(items.map((item) => item.id)));
    }
  };

  const isInCart = (productId: number) =>
    cartItems.some((item) => item.product_id === productId);
  const totalValue = items.reduce(
    (sum, item) => sum + (item.products?.price || 0),
    0
  );
  const selectedTotal = items
    .filter((item) => selectedItems.has(item.id))
    .reduce((sum, item) => sum + (item.products?.price || 0), 0);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg)]">
        <div className="flex items-center gap-3 text-sm text-[var(--ink-secondary)]">
          <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} />
          <span>Loading saved items</span>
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
            <Heart
              className="w-8 h-8 text-[var(--ink-muted)] mx-auto mb-4"
              strokeWidth={1.5}
            />
            <h1 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--ink)] mb-2">
              Your wishlist is empty
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] mb-6 leading-relaxed">
              Save furniture pieces here to compare materials, finishes, and room placement later.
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

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <section className="bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8 py-4">
          <Breadcrumbs />
          <div className="pt-4 pb-2 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--ink)]">
                Saved pieces
              </h1>
              <p className="font-mono text-xs text-[var(--ink-muted)] tabular-nums mt-1">
                {items.length} {items.length === 1 ? "item" : "items"} · Total ₹
                {totalValue.toLocaleString("en-IN")}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={selectAll}
                className="hidden sm:inline-flex items-center gap-2 h-9 px-3 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] border border-[var(--border)] bg-[var(--bg)] rounded-lg transition-colors duration-150"
              >
                <span
                  className={`w-4 h-4 rounded border flex items-center justify-center ${
                    selectedItems.size === items.length
                      ? "bg-[var(--ink)] border-[var(--ink)] text-[var(--surface)]"
                      : "border-[var(--border-strong)]"
                  }`}
                >
                  {selectedItems.size === items.length && (
                    <Check className="w-3 h-3" strokeWidth={1.5} />
                  )}
                </span>
                Select all
              </button>

              <button
                onClick={handleMoveAllToCart}
                disabled={movingAllToCart || selectedItems.size === 0}
                className="h-9 px-4 inline-flex items-center gap-2 bg-[var(--ink)] text-[var(--surface)] text-xs font-medium rounded-lg hover:bg-[var(--ink)]/90 transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {movingAllToCart ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" strokeWidth={1.5} />
                ) : (
                  <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.5} />
                )}
                Move to cart{" "}
                {selectedItems.size > 0 && `(${selectedItems.size})`}
              </button>
            </div>
          </div>
        </div>
      </section>

      {selectedItems.size > 0 && (
        <div className="sm:hidden fixed bottom-20 left-4 right-4 z-[60]">
          <div className="bg-[var(--surface-dark)] text-[var(--ink-on-dark)] rounded-xl p-4 border border-[var(--border-dark)] shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
            <div className="flex items-center justify-between mb-3 text-sm">
              <span>{selectedItems.size} selected</span>
              <span className="font-mono font-medium tabular-nums">
                ₹{selectedTotal.toLocaleString("en-IN")}
              </span>
            </div>
            <button
              onClick={handleMoveAllToCart}
              disabled={movingAllToCart}
              className="w-full h-10 bg-[var(--ink-on-dark)] text-[var(--surface-dark)] text-sm font-medium rounded-lg flex items-center justify-center gap-2"
            >
              {movingAllToCart && (
                <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} />
              )}
              Move selected to cart
            </button>
          </div>
        </div>
      )}

      <section className="py-8 lg:py-12 px-6 lg:px-8 pb-24 sm:pb-16">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items
            .filter((item) => item.products)
            .map((item) => {
              const product = item.products!;
              const inCart = isInCart(product.id);
              const isAdding = addingToCartId === item.id;
              const isRemoving = removingId === item.id;
              const showModal = showQuantityModal === item.id;
              const quantity = getQuantity(item.id);
              const isSelected = selectedItems.has(item.id);

              return (
                <article
                  key={item.id}
                  className={`bg-[var(--surface)] rounded-xl overflow-hidden border transition-colors duration-150 flex flex-col ${
                    isSelected
                      ? "border-[var(--ink)]"
                      : "border-[var(--border)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="relative aspect-[4/3] bg-[var(--surface-raised)] overflow-hidden">
                    <Link
                      href={`/products/${product.id}`}
                      className="block w-full h-full"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover"
                      />
                    </Link>

                    <button
                      onClick={() => toggleSelectItem(item.id)}
                      className="absolute top-3 left-3 h-7 w-7 rounded-md bg-[var(--surface)]/95 border border-[var(--border)] flex items-center justify-center"
                      aria-label="Select item"
                    >
                      <span
                        className={`w-4 h-4 rounded border flex items-center justify-center ${
                          isSelected
                            ? "bg-[var(--ink)] border-[var(--ink)] text-[var(--surface)]"
                            : "border-[var(--border-strong)]"
                        }`}
                      >
                        {isSelected && (
                          <Check className="w-3 h-3" strokeWidth={1.5} />
                        )}
                      </span>
                    </button>

                    <button
                      onClick={() => handleRemove(item)}
                      disabled={isRemoving || isAdding}
                      className="absolute top-3 right-3 h-7 w-7 rounded-md bg-[var(--surface)]/95 border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--negative)] flex items-center justify-center transition-colors duration-150 disabled:opacity-50"
                      aria-label="Remove from wishlist"
                    >
                      {isRemoving ? (
                        <Loader2
                          className="w-3.5 h-3.5 animate-spin"
                          strokeWidth={1.5}
                        />
                      ) : (
                        <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                      )}
                    </button>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <span className="text-xs text-[var(--ink-muted)] mb-1">
                      {product.category}
                    </span>
                    <Link href={`/products/${product.id}`}>
                      <h3 className="text-base font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors duration-150 line-clamp-1">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-sm text-[var(--ink-secondary)] mt-1.5 line-clamp-2 flex-1">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between gap-2 mt-4 pt-4 border-t border-[var(--border)]">
                      <span className="font-mono text-base font-medium text-[var(--ink)] tabular-nums">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>

                      {inCart ? (
                        <Link
                          href="/cart"
                          className="h-9 px-3 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--positive)] bg-[var(--surface-raised)] border border-[var(--border)] rounded-lg"
                        >
                          <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                          In cart
                        </Link>
                      ) : showModal ? (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleQuantityChange(item.id, -1)}
                            className="h-8 w-8 inline-flex items-center justify-center bg-[var(--surface-raised)] rounded-md disabled:opacity-40"
                            disabled={quantity <= 1}
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" strokeWidth={1.5} />
                          </button>
                          <span className="w-6 text-center font-mono text-xs font-medium tabular-nums">
                            {quantity}
                          </span>
                          <button
                            onClick={() => handleQuantityChange(item.id, 1)}
                            className="h-8 w-8 inline-flex items-center justify-center bg-[var(--surface-raised)] rounded-md"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
                          </button>
                          <button
                            onClick={() => handleAddToCart(item)}
                            disabled={isAdding}
                            className="ml-1 h-8 w-8 inline-flex items-center justify-center bg-[var(--ink)] text-[var(--surface)] rounded-md disabled:opacity-50"
                            aria-label="Confirm move to cart"
                          >
                            {isAdding ? (
                              <Loader2
                                className="w-3.5 h-3.5 animate-spin"
                                strokeWidth={1.5}
                              />
                            ) : (
                              <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                            )}
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleQuickAddToCart(item)}
                            disabled={isAdding}
                            className="h-9 px-3 inline-flex items-center gap-1.5 text-xs font-medium bg-[var(--ink)] text-[var(--surface)] rounded-lg hover:bg-[var(--ink)]/90 transition-colors duration-150 disabled:opacity-50"
                          >
                            {isAdding ? (
                              <Loader2
                                className="w-3.5 h-3.5 animate-spin"
                                strokeWidth={1.5}
                              />
                            ) : (
                              <ShoppingBag
                                className="w-3.5 h-3.5"
                                strokeWidth={1.5}
                              />
                            )}
                            Move to cart
                          </button>
                          <button
                            onClick={() => setShowQuantityModal(item.id)}
                            className="h-9 w-8 inline-flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] border border-[var(--border)] rounded-lg transition-colors duration-150"
                            aria-label="Select quantity"
                          >
                            <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
        </div>
      </section>
    </div>
  );
}
