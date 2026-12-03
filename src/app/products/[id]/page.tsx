"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  ShoppingBag,
  Check,
  Loader2,
  Truck,
  Shield,
  RefreshCw,
  Star,
  Minus,
  Plus,
  ZoomIn,
  ZoomOut,
  ArrowRight,
  Package,
  Award,
  Share2,
} from "lucide-react";
import { products as staticProducts, type Product } from "@/lib/data";
import { useCart } from "@/components/CartContext";
import { useWishlist } from "@/components/WishlistContext";
import { useToast } from "@/components/Toast";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductCard from "@/components/ProductCard";

const highlights = [
  { icon: Award, title: "Crafted materials", desc: "Selected hardwoods and upholstery" },
  { icon: Truck, title: "Free delivery", desc: "On orders above ₹15,000" },
  { icon: Shield, title: "10-year warranty", desc: "Structural coverage included" },
  { icon: RefreshCw, title: "Easy returns", desc: "30-day return window" },
];

export default function ProductDetailPage() {
  const params = useParams();
  const productId = Number(params.id);

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [copied, setCopied] = useState(false);

  const { addItem: addToCart, items } = useCart();
  const { isInWishlist, toggleItem } = useWishlist();
  const { showToast } = useToast();

  useEffect(() => {
    async function fetchProduct() {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/products/${productId}`);
        if (res.status === 404) {
          setProduct(null);
          return;
        }
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data = await res.json();
        setProduct(data);

        const allRes = await fetch("/api/products?limit=100");
        if (!allRes.ok) {
          throw new Error(`HTTP ${allRes.status}`);
        }
        const allData = await allRes.json();
        const allProducts = allData.data || [];
        const related = allProducts
          .filter(
            (p: Product) => p.category === data.category && p.id !== data.id
          )
          .slice(0, 4);
        setRelatedProducts(related);
      } catch {
        const fallback = staticProducts.find((p) => p.id === productId);
        setProduct(fallback || null);
        if (fallback) {
          const related = staticProducts
            .filter(
              (p) => p.category === fallback.category && p.id !== fallback.id
            )
            .slice(0, 4);
          setRelatedProducts(related);
        }
      } finally {
        setIsLoading(false);
      }
    }

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg)]">
        <div className="flex items-center gap-3 text-sm text-[var(--ink-secondary)]">
          <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} />
          <span>Loading piece</span>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg)] px-6">
        <div className="text-center max-w-md bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-8">
          <Package
            className="w-8 h-8 text-[var(--ink-muted)] mx-auto mb-4"
            strokeWidth={1.5}
          />
          <h1 className="font-serif text-2xl font-medium text-[var(--ink)] mb-2">
            Product not found
          </h1>
          <p className="text-sm text-[var(--ink-secondary)] mb-6">
            This piece is no longer in the catalog or the link is incorrect.
          </p>
          <Link
            href="/products"
            className="h-10 px-5 inline-flex items-center gap-2 bg-[var(--ink)] text-[var(--surface)] text-sm font-medium rounded-lg hover:bg-[var(--ink)]/90 transition-colors duration-150"
          >
            Browse catalog
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const cartItem = items.find((item) => item.product_id === product.id);
  const isInCart = !!cartItem;
  const isOutOfStock = product.in_stock === false;

  const handleAddToCart = async () => {
    if (isAdding || isOutOfStock) return;

    setIsAdding(true);
    try {
      for (let i = 0; i < quantity; i++) {
        await addToCart(product);
      }
      showToast(
        `${quantity > 1 ? `${quantity} x ` : ""}${product.name} added to cart`,
        "success"
      );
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

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    showToast("Link copied to clipboard", "success");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };

  const images = [product.image];

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <section className="bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8 py-4">
          <Breadcrumbs />
        </div>
      </section>

      <section className="py-10 lg:py-16 px-6 lg:px-8">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* GALLERY */}
          <div className="lg:col-span-7 space-y-4">
            <div
              className={`relative aspect-[4/3] rounded-2xl overflow-hidden bg-[var(--surface-raised)] border border-[var(--border)] cursor-zoom-in group ${
                isOutOfStock ? "grayscale opacity-75" : ""
              }`}
              onClick={() => !isOutOfStock && setIsZoomed(!isZoomed)}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => {
                setZoomPosition({ x: 50, y: 50 });
                setIsZoomed(false);
              }}
            >
              {!imageLoaded && (
                <div className="absolute inset-0 bg-[var(--surface-raised)]" />
              )}
              <Image
                src={images[selectedImage]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className={`object-cover transition-[opacity,transform] duration-200 ${
                  imageLoaded ? "opacity-100" : "opacity-0"
                } ${isZoomed ? "scale-150" : ""}`}
                style={
                  isZoomed
                    ? { transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%` }
                    : undefined
                }
                onLoad={() => setImageLoaded(true)}
              />

              {!isOutOfStock && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsZoomed(!isZoomed);
                  }}
                  className="absolute top-4 right-4 h-9 w-9 inline-flex items-center justify-center rounded-lg bg-[var(--surface)]/95 border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors duration-150"
                  aria-label={isZoomed ? "Zoom out" : "Zoom in"}
                >
                  {isZoomed ? (
                    <ZoomOut className="w-4 h-4" strokeWidth={1.5} />
                  ) : (
                    <ZoomIn className="w-4 h-4" strokeWidth={1.5} />
                  )}
                </button>
              )}

              {isOutOfStock && (
                <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-lg bg-[var(--surface)]/95 border border-[var(--border)] text-xs font-medium text-[var(--ink)]">
                  Currently out of stock
                </div>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border transition-colors duration-150 ${
                      selectedImage === idx
                        ? "border-[var(--ink)]"
                        : "border-[var(--border)] opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* DETAILS */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-[var(--accent)]">
                {product.category}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors duration-150"
                  aria-label="Copy link"
                >
                  {copied ? (
                    <Check
                      className="w-4 h-4 text-[var(--positive)]"
                      strokeWidth={1.5}
                    />
                  ) : (
                    <Share2 className="w-4 h-4" strokeWidth={1.5} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleToggleWishlist}
                  className={`h-9 w-9 inline-flex items-center justify-center rounded-lg border transition-colors duration-150 ${
                    isWishlisted
                      ? "bg-[var(--ink)] border-[var(--ink)] text-[var(--surface)]"
                      : "bg-[var(--surface)] border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)]"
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
            </div>

            <div>
              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--ink)] leading-[1.12] tracking-[-0.015em] mb-3">
                {product.name}
              </h1>

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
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
                <span
                  className={`font-mono text-xs ${
                    isOutOfStock
                      ? "text-[var(--negative)]"
                      : "text-[var(--positive)]"
                  }`}
                >
                  {isOutOfStock ? "Out of stock" : "In stock"}
                </span>
              </div>
            </div>

            <div className="py-4 border-y border-[var(--border)] flex items-baseline justify-between gap-4">
              <span className="font-mono text-2xl sm:text-3xl font-medium text-[var(--ink)] tabular-nums">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-xs text-[var(--ink-muted)]">
                Taxes included
              </span>
            </div>

            <div>
              <p
                className={`text-sm text-[var(--ink-secondary)] leading-relaxed ${
                  !showFullDesc ? "line-clamp-3" : ""
                }`}
              >
                {product.description}
              </p>
              {product.description && product.description.length > 150 && (
                <button
                  onClick={() => setShowFullDesc(!showFullDesc)}
                  className="text-xs font-medium text-[var(--ink)] underline underline-offset-4 mt-2"
                >
                  {showFullDesc ? "Show less" : "Read more"}
                </button>
              )}
            </div>

            {/* QUANTITY & ACTION */}
            <div className="space-y-3">
              {!isOutOfStock && (
                <div className="flex items-center gap-4">
                  <span className="text-sm text-[var(--ink-secondary)]">
                    Quantity
                  </span>
                  <div className="inline-flex items-center border border-[var(--border-strong)] rounded-lg bg-[var(--surface)]">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="h-9 w-9 inline-flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors duration-150"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                    <span className="w-10 text-center font-mono text-sm font-medium text-[var(--ink)] tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="h-9 w-9 inline-flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors duration-150"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isAdding || isOutOfStock}
                className={`w-full h-11 px-5 inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors duration-150 disabled:cursor-not-allowed ${
                  isOutOfStock
                    ? "bg-[var(--surface-raised)] text-[var(--ink-muted)] border border-[var(--border)]"
                    : isInCart
                      ? "bg-[var(--surface)] text-[var(--positive)] border border-[var(--border-strong)]"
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
                    In cart{" "}
                    {cartItem &&
                      cartItem.quantity > 1 &&
                      `(${cartItem.quantity})`}
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
                    Add to cart
                  </>
                )}
              </button>
            </div>

            {/* HIGHLIGHTS */}
            <div className="bg-[var(--surface)] rounded-xl border border-[var(--border)] divide-y divide-[var(--border)]">
              {highlights.map((highlight) => {
                const Icon = highlight.icon;
                return (
                  <div
                    key={highlight.title}
                    className="px-4 py-3.5 flex items-center gap-3"
                  >
                    <Icon
                      className="w-4 h-4 text-[var(--ink-muted)] shrink-0"
                      strokeWidth={1.5}
                    />
                    <div className="flex-1 flex items-baseline justify-between gap-4">
                      <span className="text-sm font-medium text-[var(--ink)]">
                        {highlight.title}
                      </span>
                      <span className="text-xs text-[var(--ink-secondary)] text-right">
                        {highlight.desc}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="py-16 px-6 lg:px-8 bg-[var(--surface)] border-t border-[var(--border)]">
          <div className="max-w-[1440px] mx-auto">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-medium text-[var(--accent)] mb-1">
                  Related
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--ink)]">
                  More from {product.category}
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors duration-150"
              >
                View all
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p, index) => (
                <ProductCard key={p.id} product={p} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
