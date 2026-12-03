"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Loader2,
  X,
  Check,
  Package,
  Image as ImageIcon,
  AlertCircle,
  RefreshCw,
  Filter,
  Grid3X3,
  List,
  ChevronDown,
} from "lucide-react";
import Image from "next/image";
import ErrorBoundary from "@/components/ErrorBoundary";
import { products as staticProducts } from "@/lib/data";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  in_stock: boolean;
  created_at: string;
}

const categories = [
  "Sofas",
  "Tables",
  "Chairs",
  "Bedroom",
  "Lighting",
  "Storage",
  "Outdoor",
];

function StockToggle({
  inStock,
  onChange,
  disabled,
}: {
  inStock: boolean;
  onChange: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      disabled={disabled}
      role="switch"
      aria-checked={inStock}
      className={`relative w-10 h-6 rounded-full transition-colors duration-150 ${
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
      } ${inStock ? "bg-[#16a34a]" : "bg-[#d4d4d8]"}`}
      title={inStock ? "Mark as out of stock" : "Mark as in stock"}
    >
      <span
        className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-150 ${
          inStock ? "left-[18px]" : "left-0.5"
        }`}
      />
    </button>
  );
}

function ProductCard({
  product,
  onEdit,
  onDelete,
  onToggleStock,
}: {
  product: Product;
  onEdit: () => void;
  onDelete: () => void;
  onToggleStock: () => void;
}) {
  return (
    <div className="bg-[var(--admin-surface)] rounded-xl border border-[var(--admin-border)] overflow-hidden flex flex-col">
      <div className="relative aspect-[4/3] bg-[var(--admin-raised)] overflow-hidden">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className={`object-cover ${
              !product.in_stock ? "grayscale opacity-60" : ""
            }`}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Package
              className="w-8 h-8 text-[var(--admin-muted)]"
              strokeWidth={1.5}
            />
          </div>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs text-[var(--admin-muted)]">
            {product.category}
          </span>
          <StockToggle
            inStock={product.in_stock}
            onChange={onToggleStock}
          />
        </div>

        <h3 className="text-sm font-medium text-[var(--admin-ink)] line-clamp-1 mb-1">
          {product.name}
        </h3>

        {product.description && (
          <p className="text-xs text-[var(--admin-secondary)] line-clamp-2 mb-3 flex-1">
            {product.description}
          </p>
        )}

        <div className="flex items-center justify-between pt-3 border-t border-[var(--admin-border)] mt-auto">
          <span className="font-mono text-sm font-medium text-[var(--admin-ink)] tabular-nums">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={onEdit}
              className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-[var(--admin-border)] text-[var(--admin-secondary)] hover:text-[var(--admin-ink)] hover:bg-[var(--admin-raised)] transition-colors duration-150"
              aria-label={`Edit ${product.name}`}
            >
              <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
            </button>
            <button
              onClick={onDelete}
              className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-[var(--admin-border)] text-[var(--admin-secondary)] hover:text-[#dc2626] hover:bg-red-50 transition-colors duration-150"
              aria-label={`Delete ${product.name}`}
            >
              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function DeleteConfirmation({
  productName,
  onConfirm,
  onCancel,
}: {
  productName: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="bg-[var(--admin-surface)] rounded-2xl p-6 shadow-[0_12px_32px_rgba(0,0,0,0.12)] border border-[var(--admin-border)] max-w-md w-full">
      <h3 className="text-base font-medium text-[var(--admin-ink)] mb-2">
        Delete product
      </h3>
      <p className="text-sm text-[var(--admin-secondary)] mb-6 leading-relaxed">
        Are you sure you want to remove{" "}
        <span className="font-medium text-[var(--admin-ink)]">
          {productName}
        </span>
        ? This cannot be undone.
      </p>
      <div className="flex gap-3">
        <button
          onClick={onCancel}
          className="flex-1 h-10 bg-[var(--admin-raised)] text-[var(--admin-ink)] text-sm font-medium rounded-lg border border-[var(--admin-border)] hover:bg-[#e4e4e7] transition-colors duration-150"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className="flex-1 h-10 bg-[#dc2626] text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors duration-150"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteProduct, setDeleteProduct] = useState<Product | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const categoryMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        categoryMenuRef.current &&
        !categoryMenuRef.current.contains(e.target as Node)
      ) {
        setCategoryMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    in_stock: true as boolean,
  });

  const fetchProducts = useCallback(async () => {
    try {
      const res = await fetch("/admin/api/products");
      if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setProducts(Array.isArray(data) ? data : []);
    } catch {
      setProducts(
        staticProducts.map((p) => ({
          ...p,
          in_stock: p.in_stock ?? true,
          created_at: new Date().toISOString(),
        }))
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      !categoryFilter || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const stats = {
    total: products.length,
    inStock: products.filter((p) => p.in_stock).length,
    outOfStock: products.filter((p) => !p.in_stock).length,
  };

  const toggleStockStatus = async (product: Product) => {
    const newStockStatus = !product.in_stock;

    setProducts((prev) =>
      prev.map((p) =>
        p.id === product.id ? { ...p, in_stock: newStockStatus } : p
      )
    );

    try {
      const res = await fetch(`/admin/api/products/${product.id}/stock`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ in_stock: newStockStatus }),
      });

      if (!res.ok) throw new Error("Failed to update stock status");
    } catch (err) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === product.id ? { ...p, in_stock: !newStockStatus } : p
        )
      );
      setError(
        err instanceof Error ? err.message : "Failed to update stock status"
      );
      setTimeout(() => setError(""), 3000);
    }
  };

  function openModal(product?: Product) {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        description: product.description || "",
        price: product.price.toString(),
        category: product.category,
        image: product.image || "",
        in_stock: product.in_stock ?? true,
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: "",
        description: "",
        price: "",
        category: "",
        image: "",
        in_stock: true,
      });
    }
    setError("");
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingProduct(null);
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const url = editingProduct
        ? `/admin/api/products/${editingProduct.id}`
        : "/admin/api/products";

      const method = editingProduct ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to save product");
      }

      await fetchProducts();
      closeModal();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save product");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    try {
      const res = await fetch(`/admin/api/products/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete product");

      await fetchProducts();
      setDeleteProduct(null);
    } catch (err) {
      console.error("Failed to delete:", err);
      setError("Failed to delete product");
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-sm text-[var(--admin-muted)]">
        Loading products
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="space-y-6">
        {error && (
          <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-sm text-[#dc2626]">
            <AlertCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            <span className="flex-1">{error}</span>
            <button
              onClick={() => setError("")}
              className="p-1 hover:bg-red-100 rounded-md"
              aria-label="Dismiss error"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-medium text-[var(--admin-ink)] tracking-tight">
              Products
            </h1>
            <p className="text-sm text-[var(--admin-secondary)] mt-0.5">
              Manage catalog items and stock availability
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => fetchProducts()}
              className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[var(--admin-border)] bg-[var(--admin-surface)] text-[var(--admin-secondary)] hover:text-[var(--admin-ink)] transition-colors duration-150"
              title="Refresh"
              aria-label="Refresh products"
            >
              <RefreshCw className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <div className="flex bg-[var(--admin-surface)] border border-[var(--admin-border)] rounded-lg p-0.5">
              <button
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
                className={`h-8 w-8 inline-flex items-center justify-center rounded-md transition-colors duration-150 ${
                  viewMode === "grid"
                    ? "bg-[var(--admin-ink)] text-white"
                    : "text-[var(--admin-muted)] hover:text-[var(--admin-ink)]"
                }`}
              >
                <Grid3X3 className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                aria-label="List view"
                className={`h-8 w-8 inline-flex items-center justify-center rounded-md transition-colors duration-150 ${
                  viewMode === "list"
                    ? "bg-[var(--admin-ink)] text-white"
                    : "text-[var(--admin-muted)] hover:text-[var(--admin-ink)]"
                }`}
              >
                <List className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
            <button
              onClick={() => openModal()}
              className="h-9 px-3.5 inline-flex items-center gap-2 bg-[var(--admin-ink)] text-white text-sm font-medium rounded-lg hover:bg-black transition-colors duration-150"
            >
              <Plus className="w-4 h-4" strokeWidth={1.5} />
              <span>Add product</span>
            </button>
          </div>
        </div>

        {/* Stat Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[var(--admin-surface)] rounded-xl p-5 border border-[var(--admin-border)]">
            <p className="text-xs text-[var(--admin-secondary)] mb-2">
              Total products
            </p>
            <p className="font-mono text-3xl font-medium text-[var(--admin-ink)] tabular-nums">
              {stats.total}
            </p>
          </div>
          <div className="bg-[var(--admin-surface)] rounded-xl p-5 border border-[var(--admin-border)]">
            <p className="text-xs text-[var(--admin-secondary)] mb-2">
              In stock
            </p>
            <p className="font-mono text-3xl font-medium text-[#16a34a] tabular-nums">
              {stats.inStock}
            </p>
          </div>
          <div className="bg-[var(--admin-surface)] rounded-xl p-5 border border-[var(--admin-border)]">
            <p className="text-xs text-[var(--admin-secondary)] mb-2">
              Out of stock
            </p>
            <p className="font-mono text-3xl font-medium text-[var(--admin-ink)] tabular-nums">
              {stats.outOfStock}
            </p>
          </div>
          <div className="bg-[var(--admin-surface)] rounded-xl p-5 border border-[var(--admin-border)]">
            <p className="text-xs text-[var(--admin-secondary)] mb-2">
              Availability
            </p>
            <p className="font-mono text-3xl font-medium text-[var(--admin-ink)] tabular-nums">
              {stats.total > 0
                ? Math.round((stats.inStock / stats.total) * 100)
                : 0}
              %
            </p>
          </div>
        </div>

        {/* Catalog Table / Grid Container */}
        <div className="bg-[var(--admin-surface)] rounded-xl border border-[var(--admin-border)]">
          <div className="p-4 border-b border-[var(--admin-border)] flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--admin-muted)]"
                strokeWidth={1.5}
              />
              <input
                type="text"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-10 pl-10 pr-3.5 bg-[var(--admin-bg)] border border-[var(--admin-border)] rounded-lg text-sm text-[var(--admin-ink)] placeholder:text-[var(--admin-muted)] focus:border-[var(--admin-ink)] focus:outline-none transition-colors duration-150"
              />
            </div>
            <div className="relative" ref={categoryMenuRef}>
              <button
                type="button"
                onClick={() => setCategoryMenuOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={categoryMenuOpen}
                className="w-full sm:w-48 h-10 px-3.5 bg-[var(--admin-bg)] border border-[var(--admin-border)] rounded-lg text-sm text-[var(--admin-ink)] flex items-center justify-between gap-2 hover:border-[#d4d4d8] transition-colors duration-150"
              >
                <span className="inline-flex items-center gap-2 truncate">
                  <Filter
                    className="w-4 h-4 text-[var(--admin-muted)] shrink-0"
                    strokeWidth={1.5}
                  />
                  <span className="truncate">
                    {categoryFilter || "All categories"}
                  </span>
                </span>
                <ChevronDown
                  className="w-4 h-4 text-[var(--admin-muted)] shrink-0"
                  strokeWidth={1.5}
                />
              </button>

              {categoryMenuOpen && (
                <div
                  role="listbox"
                  className="absolute top-full right-0 mt-1.5 w-full sm:w-48 bg-[var(--admin-surface)] border border-[var(--admin-border)] rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] p-1.5 z-30"
                >
                  <button
                    type="button"
                    role="option"
                    aria-selected={categoryFilter === ""}
                    onClick={() => {
                      setCategoryFilter("");
                      setCategoryMenuOpen(false);
                    }}
                    className={`w-full h-8 px-2.5 rounded-lg text-left text-xs flex items-center justify-between ${
                      categoryFilter === ""
                        ? "bg-[var(--admin-raised)] text-[var(--admin-ink)] font-medium"
                        : "text-[var(--admin-secondary)] hover:bg-[var(--admin-bg)]"
                    }`}
                  >
                    <span>All categories</span>
                    {categoryFilter === "" && (
                      <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                    )}
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="option"
                      aria-selected={categoryFilter === cat}
                      onClick={() => {
                        setCategoryFilter(cat);
                        setCategoryMenuOpen(false);
                      }}
                      className={`w-full h-8 px-2.5 rounded-lg text-left text-xs flex items-center justify-between ${
                        categoryFilter === cat
                          ? "bg-[var(--admin-raised)] text-[var(--admin-ink)] font-medium"
                          : "text-[var(--admin-secondary)] hover:bg-[var(--admin-bg)]"
                      }`}
                    >
                      <span>{cat}</span>
                      {categoryFilter === cat && (
                        <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 px-4">
              <Package
                className="w-7 h-7 text-[var(--admin-muted)] mx-auto mb-3"
                strokeWidth={1.5}
              />
              <h3 className="text-sm font-medium text-[var(--admin-ink)] mb-1">
                No products found
              </h3>
              <p className="text-xs text-[var(--admin-secondary)]">
                {searchTerm || categoryFilter
                  ? "Try clearing your search or category filter."
                  : "Add your first product to populate the catalog."}
              </p>
            </div>
          ) : viewMode === "grid" ? (
            <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onEdit={() => openModal(product)}
                  onDelete={() => setDeleteProduct(product)}
                  onToggleStock={() => toggleStockStatus(product)}
                />
              ))}
            </div>
          ) : (
            <>
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[var(--admin-bg)] border-b border-[var(--admin-border)]">
                    <tr>
                      <th className="px-5 py-3 text-left text-xs font-medium text-[var(--admin-muted)]">
                        Product
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-medium text-[var(--admin-muted)]">
                        Category
                      </th>
                      <th className="px-5 py-3 text-right text-xs font-medium text-[var(--admin-muted)]">
                        Price
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-medium text-[var(--admin-muted)]">
                        Stock
                      </th>
                      <th className="px-5 py-3 text-right text-xs font-medium text-[var(--admin-muted)]">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--admin-border)]">
                    {filteredProducts.map((product) => (
                      <tr
                        key={product.id}
                        className="hover:bg-[var(--admin-bg)] transition-colors duration-150"
                      >
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-[var(--admin-raised)] border border-[var(--admin-border)] shrink-0">
                              {product.image ? (
                                <Image
                                  src={product.image}
                                  alt={product.name}
                                  fill
                                  sizes="40px"
                                  className="object-cover"
                                />
                              ) : (
                                <div className="flex items-center justify-center w-full h-full">
                                  <ImageIcon
                                    className="w-4 h-4 text-[var(--admin-muted)]"
                                    strokeWidth={1.5}
                                  />
                                </div>
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-[var(--admin-ink)] truncate">
                                {product.name}
                              </p>
                              <p className="text-xs text-[var(--admin-secondary)] line-clamp-1 max-w-xs">
                                {product.description || "No description"}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="text-xs text-[var(--admin-secondary)]">
                            {product.category}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <span className="font-mono text-sm font-medium text-[var(--admin-ink)] tabular-nums">
                            ₹{product.price.toLocaleString("en-IN")}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <StockToggle
                            inStock={product.in_stock}
                            onChange={() => toggleStockStatus(product)}
                          />
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => openModal(product)}
                              className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-[var(--admin-border)] text-[var(--admin-secondary)] hover:text-[var(--admin-ink)] hover:bg-[var(--admin-raised)] transition-colors duration-150"
                              title="Edit"
                            >
                              <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
                            </button>
                            <button
                              onClick={() => setDeleteProduct(product)}
                              className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-[var(--admin-border)] text-[var(--admin-secondary)] hover:text-[#dc2626] hover:bg-red-50 transition-colors duration-150"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="lg:hidden divide-y divide-[var(--admin-border)]">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="p-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-[var(--admin-raised)] border border-[var(--admin-border)] shrink-0">
                        {product.image ? (
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex items-center justify-center w-full h-full">
                            <ImageIcon
                              className="w-5 h-5 text-[var(--admin-muted)]"
                              strokeWidth={1.5}
                            />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[var(--admin-ink)] truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-[var(--admin-secondary)] mt-0.5">
                          {product.category}
                        </p>
                        <p className="font-mono text-sm font-medium text-[var(--admin-ink)] tabular-nums mt-1">
                          ₹{product.price.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-[var(--admin-border)]">
                      <StockToggle
                        inStock={product.in_stock}
                        onChange={() => toggleStockStatus(product)}
                      />
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => openModal(product)}
                          className="h-8 px-3 rounded-lg border border-[var(--admin-border)] text-xs font-medium text-[var(--admin-ink)] hover:bg-[var(--admin-raised)]"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteProduct(product)}
                          className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-[var(--admin-border)] text-[#dc2626]"
                          aria-label="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Add / Edit Modal */}
        {showModal && (
          <>
            <div
              className="fixed inset-0 bg-black/40 z-50"
              onClick={closeModal}
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
              <div className="bg-[var(--admin-surface)] rounded-2xl shadow-[0_12px_32px_rgba(0,0,0,0.12)] w-full max-w-xl max-h-[90vh] overflow-hidden pointer-events-auto border border-[var(--admin-border)] flex flex-col">
                <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--admin-border)]">
                  <div>
                    <h2 className="text-base font-medium text-[var(--admin-ink)]">
                      {editingProduct ? "Edit product" : "Add product"}
                    </h2>
                    <p className="text-xs text-[var(--admin-muted)] mt-0.5">
                      {editingProduct
                        ? "Update catalog details"
                        : "Enter details for the new catalog item"}
                    </p>
                  </div>
                  <button
                    onClick={closeModal}
                    className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-[var(--admin-muted)] hover:text-[var(--admin-ink)] hover:bg-[var(--admin-raised)]"
                    aria-label="Close modal"
                  >
                    <X className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="p-6 overflow-y-auto space-y-4"
                >
                  <div>
                    <label className="block text-xs font-medium text-[var(--admin-secondary)] mb-1.5">
                      Product name <span className="text-[#dc2626]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full h-10 px-3.5 bg-[var(--admin-bg)] border border-[var(--admin-border)] rounded-lg text-sm text-[var(--admin-ink)] focus:border-[var(--admin-ink)] focus:outline-none"
                      placeholder="Milano Leather Sofa"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[var(--admin-secondary)] mb-1.5">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          description: e.target.value,
                        })
                      }
                      className="w-full p-3.5 bg-[var(--admin-bg)] border border-[var(--admin-border)] rounded-lg text-sm text-[var(--admin-ink)] focus:border-[var(--admin-ink)] focus:outline-none resize-none"
                      placeholder="Materials, upholstery, and dimensions"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[var(--admin-secondary)] mb-1.5">
                        Price (₹) <span className="text-[#dc2626]">*</span>
                      </label>
                      <input
                        type="number"
                        required
                        min="0"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) =>
                          setFormData({ ...formData, price: e.target.value })
                        }
                        className="w-full h-10 px-3.5 bg-[var(--admin-bg)] border border-[var(--admin-border)] rounded-lg font-mono text-sm text-[var(--admin-ink)] tabular-nums focus:border-[var(--admin-ink)] focus:outline-none"
                        placeholder="0.00"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[var(--admin-secondary)] mb-1.5">
                        Category <span className="text-[#dc2626]">*</span>
                      </label>
                      <select
                        required
                        value={formData.category}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            category: e.target.value,
                          })
                        }
                        className="w-full h-10 px-3.5 bg-[var(--admin-bg)] border border-[var(--admin-border)] rounded-lg text-sm text-[var(--admin-ink)] focus:border-[var(--admin-ink)] focus:outline-none"
                      >
                        <option value="">Select category</option>
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[var(--admin-secondary)] mb-1.5">
                      Product image URL
                    </label>
                    <input
                      type="url"
                      value={formData.image}
                      onChange={(e) =>
                        setFormData({ ...formData, image: e.target.value })
                      }
                      className="w-full h-10 px-3.5 bg-[var(--admin-bg)] border border-[var(--admin-border)] rounded-lg text-sm text-[var(--admin-ink)] focus:border-[var(--admin-ink)] focus:outline-none"
                      placeholder="https://images.unsplash.com/..."
                    />
                    {formData.image && (
                      <div className="mt-3 relative w-full h-44 rounded-xl overflow-hidden bg-[var(--admin-raised)] border border-[var(--admin-border)]">
                        <Image
                          src={formData.image}
                          alt="Preview"
                          fill
                          className="object-cover"
                          onError={() =>
                            setFormData({ ...formData, image: "" })
                          }
                        />
                      </div>
                    )}
                  </div>

                  <div className="p-4 bg-[var(--admin-bg)] rounded-xl border border-[var(--admin-border)] flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-[var(--admin-ink)]">
                        Stock availability
                      </p>
                      <p className="text-xs text-[var(--admin-secondary)] mt-0.5">
                        {formData.in_stock
                          ? "Available for purchase"
                          : "Marked unavailable"}
                      </p>
                    </div>
                    <StockToggle
                      inStock={formData.in_stock}
                      onChange={() =>
                        setFormData({
                          ...formData,
                          in_stock: !formData.in_stock,
                        })
                      }
                    />
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-[var(--admin-border)]">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="flex-1 h-10 bg-[var(--admin-raised)] text-[var(--admin-ink)] text-sm font-medium rounded-lg border border-[var(--admin-border)] hover:bg-[#e4e4e7] transition-colors duration-150"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={saving}
                      className="flex-1 h-10 bg-[var(--admin-ink)] text-white text-sm font-medium rounded-lg hover:bg-black transition-colors duration-150 disabled:opacity-50 inline-flex items-center justify-center gap-2"
                    >
                      {saving ? (
                        <>
                          <Loader2
                            className="w-4 h-4 animate-spin"
                            strokeWidth={1.5}
                          />
                          Saving
                        </>
                      ) : (
                        <>
                          <Check className="w-4 h-4" strokeWidth={1.5} />
                          {editingProduct ? "Update product" : "Add product"}
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </>
        )}

        {/* Delete Modal */}
        {deleteProduct && (
          <>
            <div
              className="fixed inset-0 bg-black/40 z-50"
              onClick={() => setDeleteProduct(null)}
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
              <div className="pointer-events-auto">
                <DeleteConfirmation
                  productName={deleteProduct.name}
                  onConfirm={() => handleDelete(deleteProduct.id)}
                  onCancel={() => setDeleteProduct(null)}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </ErrorBoundary>
  );
}
