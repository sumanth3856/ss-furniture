"use client";

import { useState, useRef, useEffect } from "react";
import {
  ShoppingCart,
  Search,
  Filter,
  Eye,
  X,
  ChevronDown,
  RefreshCw,
  FileText,
  Phone,
  MapPin,
  Check,
} from "lucide-react";

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  items: OrderItem[];
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  createdAt: string;
  paymentMethod: string;
}

const mockOrders: Order[] = [
  {
    id: "ORD-2024-001",
    customer: {
      name: "Priya Sharma",
      email: "priya.sharma@email.com",
      phone: "+91 98765 43210",
      address: "42, MG Road, Sector 14, Gurugram, Haryana 122001",
    },
    items: [
      { name: "Milano Leather Sofa - 3 Seater", quantity: 1, price: 89999 },
      { name: "Nesting Coffee Table Set", quantity: 1, price: 24999 },
    ],
    total: 114998,
    status: "pending",
    createdAt: "2024-03-15T10:30:00",
    paymentMethod: "UPI",
  },
  {
    id: "ORD-2024-002",
    customer: {
      name: "Rahul Verma",
      email: "rahul.v@email.com",
      phone: "+91 87654 32109",
      address: "15/A, Lake View Apartments, Whitefield, Bangalore 560066",
    },
    items: [
      { name: "Ergonomic Office Chair - Premium", quantity: 2, price: 34999 },
    ],
    total: 69998,
    status: "processing",
    createdAt: "2024-03-14T14:22:00",
    paymentMethod: "Card",
  },
  {
    id: "ORD-2024-003",
    customer: {
      name: "Ananya Patel",
      email: "ananya.p@email.com",
      phone: "+91 76543 21098",
      address: "7th Floor, Sea View Residency, Juhu, Mumbai 400049",
    },
    items: [
      { name: "Walnut Finish King Bed - 6x6", quantity: 1, price: 79999 },
      { name: "Pair of Nightstands", quantity: 2, price: 12999 },
    ],
    total: 105997,
    status: "shipped",
    createdAt: "2024-03-12T09:15:00",
    paymentMethod: "Net Banking",
  },
  {
    id: "ORD-2024-004",
    customer: {
      name: "Vikram Singh",
      email: "vikram.singh@email.com",
      phone: "+91 65432 10987",
      address: "House No. 23, Green Park Extension, New Delhi 110016",
    },
    items: [{ name: "Brass Table Lamp - Royal", quantity: 3, price: 4999 }],
    total: 14997,
    status: "delivered",
    createdAt: "2024-03-08T16:45:00",
    paymentMethod: "UPI",
  },
  {
    id: "ORD-2024-005",
    customer: {
      name: "Meera Reddy",
      email: "meera.reddy@email.com",
      phone: "+91 54321 09876",
      address: "Plot 45, Banjara Hills Road No. 12, Hyderabad 500034",
    },
    items: [
      { name: "Modular Wardrobe System", quantity: 1, price: 129999 },
    ],
    total: 129999,
    status: "pending",
    createdAt: "2024-03-15T11:20:00",
    paymentMethod: "EMI",
  },
];

const statusConfig: Record<
  Order["status"],
  { label: string; dotColor: string }
> = {
  pending: { label: "Pending", dotColor: "bg-[#d97706]" },
  processing: { label: "Processing", dotColor: "bg-[#2563eb]" },
  shipped: { label: "Shipped", dotColor: "bg-[#525252]" },
  delivered: { label: "Delivered", dotColor: "bg-[#16a34a]" },
  cancelled: { label: "Cancelled", dotColor: "bg-[#dc2626]" },
};

function StatusIndicator({ status }: { status: Order["status"] }) {
  const config = statusConfig[status];
  return (
    <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--admin-ink)]">
      <span className={`w-2 h-2 rounded-full ${config.dotColor}`} />
      {config.label}
    </span>
  );
}

export default function AdminOrdersPage() {
  const [orders] = useState<Order[]>(mockOrders);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [statusMenuOpen, setStatusMenuOpen] = useState(false);
  const statusMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        statusMenuRef.current &&
        !statusMenuRef.current.contains(e.target as Node)
      ) {
        setStatusMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    all: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    processing: orders.filter((o) => o.status === "processing").length,
    shipped: orders.filter((o) => o.status === "shipped").length,
    delivered: orders.filter((o) => o.status === "delivered").length,
    cancelled: orders.filter((o) => o.status === "cancelled").length,
  };

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const openOrderDetails = (order: Order) => {
    setSelectedOrder(order);
    setShowOrderModal(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-medium text-[var(--admin-ink)] tracking-tight">
            Orders
          </h1>
          <p className="text-sm text-[var(--admin-secondary)] mt-0.5">
            Track and inspect customer orders
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[var(--admin-border)] bg-[var(--admin-surface)] text-[var(--admin-secondary)] hover:text-[var(--admin-ink)] transition-colors duration-150"
            title="Refresh"
            aria-label="Refresh orders"
          >
            <RefreshCw className="w-4 h-4" strokeWidth={1.5} />
          </button>
          <button className="inline-flex h-9 px-3.5 items-center gap-2 bg-[var(--admin-ink)] text-white text-sm font-medium rounded-lg hover:bg-black transition-colors duration-150">
            <FileText className="w-4 h-4" strokeWidth={1.5} />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[var(--admin-surface)] rounded-xl p-5 border border-[var(--admin-border)]">
          <p className="text-xs text-[var(--admin-secondary)] mb-2">
            Total orders
          </p>
          <p className="font-mono text-3xl font-medium text-[var(--admin-ink)] tabular-nums">
            {statusCounts.all}
          </p>
        </div>
        <div className="bg-[var(--admin-surface)] rounded-xl p-5 border border-[var(--admin-border)]">
          <p className="text-xs text-[var(--admin-secondary)] mb-2">
            Total revenue
          </p>
          <p className="font-mono text-3xl font-medium text-[var(--admin-ink)] tabular-nums">
            ₹{totalRevenue.toLocaleString("en-IN")}
          </p>
        </div>
        <div className="bg-[var(--admin-surface)] rounded-xl p-5 border border-[var(--admin-border)]">
          <p className="text-xs text-[var(--admin-secondary)] mb-2">
            Delivered
          </p>
          <p className="font-mono text-3xl font-medium text-[#16a34a] tabular-nums">
            {statusCounts.delivered}
          </p>
        </div>
        <div className="bg-[var(--admin-surface)] rounded-xl p-5 border border-[var(--admin-border)]">
          <p className="text-xs text-[var(--admin-secondary)] mb-2">Pending</p>
          <p className="font-mono text-3xl font-medium text-[var(--admin-ink)] tabular-nums">
            {statusCounts.pending}
          </p>
        </div>
      </div>

      {/* Status Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: "all", label: "All" },
          { key: "pending", label: "Pending" },
          { key: "processing", label: "Processing" },
          { key: "shipped", label: "Shipped" },
          { key: "delivered", label: "Delivered" },
        ].map((status) => (
          <button
            key={status.key}
            onClick={() => setStatusFilter(status.key)}
            className={`h-9 px-3.5 rounded-lg text-sm inline-flex items-center gap-2 border transition-colors duration-150 ${
              statusFilter === status.key
                ? "bg-[var(--admin-ink)] text-white border-[var(--admin-ink)] font-medium"
                : "bg-[var(--admin-surface)] text-[var(--admin-secondary)] border-[var(--admin-border)] hover:text-[var(--admin-ink)]"
            }`}
          >
            <span>{status.label}</span>
            <span className="font-mono text-xs tabular-nums opacity-75">
              {statusCounts[status.key as keyof typeof statusCounts]}
            </span>
          </button>
        ))}
      </div>

      {/* Table */}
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
          <div className="relative" ref={statusMenuRef}>
            <button
              type="button"
              onClick={() => setStatusMenuOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={statusMenuOpen}
              className="w-full sm:w-44 h-10 px-3.5 bg-[var(--admin-bg)] border border-[var(--admin-border)] rounded-lg text-sm text-[var(--admin-ink)] flex items-center justify-between gap-2 hover:border-[#d4d4d8] transition-colors duration-150"
            >
              <span className="inline-flex items-center gap-2 truncate">
                <Filter
                  className="w-4 h-4 text-[var(--admin-muted)] shrink-0"
                  strokeWidth={1.5}
                />
                <span className="truncate">
                  {statusFilter === "all"
                    ? "All statuses"
                    : statusConfig[statusFilter as Order["status"]]?.label ||
                      statusFilter}
                </span>
              </span>
              <ChevronDown
                className="w-4 h-4 text-[var(--admin-muted)] shrink-0"
                strokeWidth={1.5}
              />
            </button>

            {statusMenuOpen && (
              <div
                role="listbox"
                className="absolute top-full right-0 mt-1.5 w-full sm:w-44 bg-[var(--admin-surface)] border border-[var(--admin-border)] rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] p-1.5 z-30"
              >
                {[
                  { value: "all", label: "All statuses" },
                  { value: "pending", label: "Pending" },
                  { value: "processing", label: "Processing" },
                  { value: "shipped", label: "Shipped" },
                  { value: "delivered", label: "Delivered" },
                  { value: "cancelled", label: "Cancelled" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={statusFilter === opt.value}
                    onClick={() => {
                      setStatusFilter(opt.value);
                      setStatusMenuOpen(false);
                    }}
                    className={`w-full h-8 px-2.5 rounded-lg text-left text-xs flex items-center justify-between ${
                      statusFilter === opt.value
                        ? "bg-[var(--admin-raised)] text-[var(--admin-ink)] font-medium"
                        : "text-[var(--admin-secondary)] hover:bg-[var(--admin-bg)]"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {statusFilter === opt.value && (
                      <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="text-center py-16 px-4">
            <ShoppingCart
              className="w-7 h-7 text-[var(--admin-muted)] mx-auto mb-3"
              strokeWidth={1.5}
            />
            <h3 className="text-sm font-medium text-[var(--admin-ink)] mb-1">
              No orders found
            </h3>
            <p className="text-xs text-[var(--admin-secondary)]">
              Try adjusting your search or status filter.
            </p>
          </div>
        ) : (
          <>
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[var(--admin-bg)] border-b border-[var(--admin-border)]">
                  <tr>
                    <th className="px-5 py-3 text-left text-xs font-medium text-[var(--admin-muted)]">
                      Order
                    </th>
                    <th className="px-5 py-3 text-left text-xs font-medium text-[var(--admin-muted)]">
                      Customer
                    </th>
                    <th className="px-5 py-3 text-right text-xs font-medium text-[var(--admin-muted)]">
                      Items
                    </th>
                    <th className="px-5 py-3 text-right text-xs font-medium text-[var(--admin-muted)]">
                      Total
                    </th>
                    <th className="px-5 py-3 text-left text-xs font-medium text-[var(--admin-muted)]">
                      Status
                    </th>
                    <th className="px-5 py-3 text-left text-xs font-medium text-[var(--admin-muted)]">
                      Date
                    </th>
                    <th className="px-5 py-3 text-right text-xs font-medium text-[var(--admin-muted)]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--admin-border)]">
                  {filteredOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="hover:bg-[var(--admin-bg)] transition-colors duration-150"
                    >
                      <td className="px-5 py-3.5">
                        <span className="font-mono text-xs font-medium text-[var(--admin-ink)]">
                          {order.id}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="text-sm font-medium text-[var(--admin-ink)]">
                          {order.customer.name}
                        </p>
                        <p className="text-xs text-[var(--admin-secondary)]">
                          {order.customer.email}
                        </p>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <span className="font-mono text-xs text-[var(--admin-secondary)] tabular-nums">
                          {order.items.reduce((sum, i) => sum + i.quantity, 0)}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <span className="font-mono text-sm font-medium text-[var(--admin-ink)] tabular-nums">
                          ₹{order.total.toLocaleString("en-IN")}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusIndicator status={order.status} />
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="font-mono text-xs text-[var(--admin-muted)] tabular-nums">
                          {formatDate(order.createdAt)}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          onClick={() => openOrderDetails(order)}
                          className="h-8 px-3 inline-flex items-center gap-1.5 rounded-lg border border-[var(--admin-border)] text-xs font-medium text-[var(--admin-ink)] hover:bg-[var(--admin-raised)] transition-colors duration-150"
                        >
                          <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lg:hidden divide-y divide-[var(--admin-border)]">
              {filteredOrders.map((order) => (
                <div key={order.id} className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-[var(--admin-ink)]">
                        {order.customer.name}
                      </p>
                      <p className="font-mono text-xs text-[var(--admin-muted)] mt-0.5">
                        {order.id} · {formatDate(order.createdAt)}
                      </p>
                    </div>
                    <StatusIndicator status={order.status} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-medium text-[var(--admin-ink)] tabular-nums">
                      ₹{order.total.toLocaleString("en-IN")}
                    </span>
                    <button
                      onClick={() => openOrderDetails(order)}
                      className="h-8 px-3 inline-flex items-center gap-1.5 rounded-lg border border-[var(--admin-border)] text-xs font-medium text-[var(--admin-ink)]"
                    >
                      <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />
                      View details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Order Details Modal */}
      {showOrderModal && selectedOrder && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-50"
            onClick={() => setShowOrderModal(false)}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <div className="bg-[var(--admin-surface)] rounded-2xl shadow-[0_12px_32px_rgba(0,0,0,0.12)] w-full max-w-xl max-h-[90vh] overflow-hidden pointer-events-auto border border-[var(--admin-border)] flex flex-col">
              <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--admin-border)]">
                <div>
                  <h2 className="text-base font-medium text-[var(--admin-ink)]">
                    Order {selectedOrder.id}
                  </h2>
                  <p className="font-mono text-xs text-[var(--admin-muted)] mt-0.5">
                    {formatDate(selectedOrder.createdAt)}
                  </p>
                </div>
                <button
                  onClick={() => setShowOrderModal(false)}
                  className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-[var(--admin-muted)] hover:text-[var(--admin-ink)] hover:bg-[var(--admin-raised)]"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-5">
                <div className="flex items-center justify-between">
                  <StatusIndicator status={selectedOrder.status} />
                  <span className="font-mono text-xs text-[var(--admin-secondary)]">
                    Payment: {selectedOrder.paymentMethod}
                  </span>
                </div>

                <div className="p-4 bg-[var(--admin-bg)] rounded-xl border border-[var(--admin-border)] space-y-2 text-sm">
                  <p className="font-medium text-[var(--admin-ink)]">
                    {selectedOrder.customer.name}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-[var(--admin-secondary)]">
                    <Phone className="w-3.5 h-3.5 text-[var(--admin-muted)]" strokeWidth={1.5} />
                    <span className="font-mono tabular-nums">
                      {selectedOrder.customer.phone}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--admin-secondary)]">
                    {selectedOrder.customer.email}
                  </p>
                  <div className="flex items-start gap-2 text-xs text-[var(--admin-secondary)] pt-2 border-t border-[var(--admin-border)]">
                    <MapPin
                      className="w-3.5 h-3.5 text-[var(--admin-muted)] mt-0.5 shrink-0"
                      strokeWidth={1.5}
                    />
                    <span>{selectedOrder.customer.address}</span>
                  </div>
                </div>

                <div className="border border-[var(--admin-border)] rounded-xl overflow-hidden divide-y divide-[var(--admin-border)]">
                  {selectedOrder.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-3 flex items-center justify-between gap-4 text-sm"
                    >
                      <div>
                        <p className="font-medium text-[var(--admin-ink)]">
                          {item.name}
                        </p>
                        <p className="font-mono text-xs text-[var(--admin-muted)] tabular-nums">
                          Qty {item.quantity}
                        </p>
                      </div>
                      <span className="font-mono font-medium text-[var(--admin-ink)] tabular-nums">
                        ₹{item.price.toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))}
                  <div className="px-4 py-3 bg-[var(--admin-bg)] flex items-center justify-between text-sm font-medium">
                    <span>Total</span>
                    <span className="font-mono text-base tabular-nums">
                      ₹{selectedOrder.total.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 px-6 py-4 border-t border-[var(--admin-border)] bg-[var(--admin-bg)]">
                <button
                  onClick={() => setShowOrderModal(false)}
                  className="flex-1 h-10 bg-[var(--admin-surface)] text-[var(--admin-ink)] text-sm font-medium rounded-lg border border-[var(--admin-border)] hover:bg-[var(--admin-raised)] transition-colors duration-150"
                >
                  Close
                </button>
                <button className="flex-1 h-10 bg-[var(--admin-ink)] text-white text-sm font-medium rounded-lg hover:bg-black transition-colors duration-150 inline-flex items-center justify-center gap-2">
                  <FileText className="w-4 h-4" strokeWidth={1.5} />
                  Download invoice
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
