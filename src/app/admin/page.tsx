"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Package,
  Heart,
  ArrowRight,
  Eye,
  Settings,
  Bell,
  Plus,
  ClipboardList,
  Clock,
} from "lucide-react";

import { products as staticProducts } from "@/lib/data";

interface Stats {
  totalProducts: number;
  totalCartItems: number;
  totalWishlistItems: number;
  categories: string[];
}

interface RecentActivity {
  id: number;
  action: string;
  item: string;
  time: string;
  type: "create" | "update" | "delete";
}

function LiveClock() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    const init = setTimeout(() => setTime(new Date()), 0);
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => {
      clearTimeout(init);
      clearInterval(interval);
    };
  }, []);

  if (!time) {
    return (
      <div className="h-9 px-3 bg-[var(--admin-surface)] rounded-lg border border-[var(--admin-border)] inline-flex items-center gap-2 text-xs text-[var(--admin-muted)]">
        <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
        <span>Loading</span>
      </div>
    );
  }

  const timeString = time.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const dateString = time.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="h-9 px-3 bg-[var(--admin-surface)] rounded-lg border border-[var(--admin-border)] inline-flex items-center gap-3 text-xs">
      <span className="text-[var(--admin-secondary)]">{dateString}</span>
      <span className="h-3.5 w-px bg-[var(--admin-border)]" />
      <span className="font-mono text-[var(--admin-ink)] tabular-nums">
        {timeString}
      </span>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const productsRes = await fetch("/api/products?limit=1000");
        if (!productsRes.ok) {
          throw new Error(`HTTP ${productsRes.status}`);
        }
        const response = await productsRes.json();
        const products = response.data || [];

        const categories: string[] = [
          ...new Set<string>(
            products.map((p: { category: string }) => p.category)
          ),
        ];

        setStats({
          totalProducts: products.length,
          totalCartItems: 0,
          totalWishlistItems: 0,
          categories,
        });
      } catch {
        const categories: string[] = [
          ...new Set<string>(staticProducts.map((p) => p.category)),
        ];
        setStats({
          totalProducts: staticProducts.length,
          totalCartItems: 0,
          totalWishlistItems: 0,
          categories,
        });
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  const statCards = [
    {
      title: "Products",
      value: stats?.totalProducts || 0,
      trend: "+12% vs last month",
    },
    {
      title: "Active carts",
      value: stats?.totalCartItems || 0,
      trend: "+8% vs last month",
    },
    {
      title: "Wishlist",
      value: stats?.totalWishlistItems || 0,
      trend: "+15% vs last month",
    },
    {
      title: "Categories",
      value: stats?.categories.length || 0,
      trend: "+3 active",
    },
  ];

  const recentActivity: RecentActivity[] = [
    {
      id: 1,
      action: "Added new product",
      item: "Milano Leather Sofa",
      time: "2h ago",
      type: "create",
    },
    {
      id: 2,
      action: "Updated price",
      item: "Oak Dining Table",
      time: "4h ago",
      type: "update",
    },
    {
      id: 3,
      action: "Stock updated",
      item: "Velvet Armchair",
      time: "6h ago",
      type: "update",
    },
    {
      id: 4,
      action: "Removed product",
      item: "Vintage Lamp",
      time: "1d ago",
      type: "delete",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-sm text-[var(--admin-muted)]">
        Loading dashboard
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-medium text-[var(--admin-ink)] tracking-tight">
            Dashboard
          </h1>
          <p className="text-sm text-[var(--admin-secondary)] mt-0.5">
            Store inventory and activity overview
          </p>
        </div>
        <LiveClock />
      </div>

      {/* Stat Cards — numbers only */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <div
            key={stat.title}
            className="bg-[var(--admin-surface)] rounded-xl p-5 border border-[var(--admin-border)]"
          >
            <p className="text-xs text-[var(--admin-secondary)] mb-2">
              {stat.title}
            </p>
            <p className="font-mono text-3xl font-medium text-[var(--admin-ink)] tabular-nums leading-none">
              {stat.value}
            </p>
            <p className="font-mono text-xs text-[#16a34a] mt-2.5">
              {stat.trend}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-8 bg-[var(--admin-surface)] rounded-xl border border-[var(--admin-border)] overflow-hidden">
          <div className="px-5 py-4 border-b border-[var(--admin-border)] flex items-center justify-between">
            <h2 className="text-sm font-medium text-[var(--admin-ink)]">
              Recent activity
            </h2>
            <Link
              href="/admin/products"
              className="text-xs text-[var(--admin-secondary)] hover:text-[var(--admin-ink)] inline-flex items-center gap-1 transition-colors duration-150"
            >
              Manage catalog
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
          </div>
          <div className="divide-y divide-[var(--admin-border)]">
            {recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="px-5 py-3.5 flex items-center gap-3.5 hover:bg-[var(--admin-bg)] transition-colors duration-150"
              >
                <div className="w-8 h-8 rounded-lg bg-[var(--admin-raised)] border border-[var(--admin-border)] flex items-center justify-center shrink-0 text-[var(--admin-secondary)]">
                  {activity.type === "create" && (
                    <Plus className="w-4 h-4" strokeWidth={1.5} />
                  )}
                  {activity.type === "update" && (
                    <Settings className="w-4 h-4" strokeWidth={1.5} />
                  )}
                  {activity.type === "delete" && (
                    <Heart className="w-4 h-4" strokeWidth={1.5} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[var(--admin-ink)] truncate">
                    {activity.action}
                  </p>
                  <p className="text-xs text-[var(--admin-secondary)] truncate">
                    {activity.item}
                  </p>
                </div>
                <span className="font-mono text-xs text-[var(--admin-muted)] tabular-nums shrink-0">
                  {activity.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions & Alerts */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-[var(--admin-surface)] rounded-xl border border-[var(--admin-border)] p-5 space-y-3">
            <h2 className="text-sm font-medium text-[var(--admin-ink)]">
              Quick actions
            </h2>
            <div className="space-y-2">
              <Link
                href="/admin/products"
                className="h-10 px-3.5 rounded-lg bg-[var(--admin-ink)] text-white text-sm font-medium flex items-center justify-between hover:bg-black transition-colors duration-150"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Package className="w-4 h-4" strokeWidth={1.5} />
                  Products
                </span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
              <Link
                href="/admin/orders"
                className="h-10 px-3.5 rounded-lg bg-[var(--admin-bg)] border border-[var(--admin-border)] text-sm text-[var(--admin-ink)] flex items-center justify-between hover:bg-[var(--admin-raised)] transition-colors duration-150"
              >
                <span className="inline-flex items-center gap-2.5">
                  <ClipboardList
                    className="w-4 h-4 text-[var(--admin-muted)]"
                    strokeWidth={1.5}
                  />
                  Orders
                </span>
                <ArrowRight
                  className="w-4 h-4 text-[var(--admin-muted)]"
                  strokeWidth={1.5}
                />
              </Link>
              <Link
                href="/"
                target="_blank"
                className="h-10 px-3.5 rounded-lg bg-[var(--admin-bg)] border border-[var(--admin-border)] text-sm text-[var(--admin-ink)] flex items-center justify-between hover:bg-[var(--admin-raised)] transition-colors duration-150"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Eye
                    className="w-4 h-4 text-[var(--admin-muted)]"
                    strokeWidth={1.5}
                  />
                  View store
                </span>
                <ArrowRight
                  className="w-4 h-4 text-[var(--admin-muted)]"
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          </div>

          <div className="bg-[var(--admin-surface)] rounded-xl border border-[var(--admin-border)] p-5">
            <div className="flex items-center gap-2 mb-1.5">
              <Bell
                className="w-4 h-4 text-[var(--admin-muted)]"
                strokeWidth={1.5}
              />
              <h2 className="text-sm font-medium text-[var(--admin-ink)]">
                Stock notice
              </h2>
            </div>
            <p className="text-xs text-[var(--admin-secondary)]">
              2 products low in stock
            </p>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-[var(--admin-surface)] rounded-xl border border-[var(--admin-border)] p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-medium text-[var(--admin-ink)]">
            Active categories
          </h2>
          <span className="font-mono text-xs text-[var(--admin-muted)] tabular-nums">
            {stats?.categories.length || 0}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {stats?.categories.map((category) => (
            <span
              key={category}
              className="px-3 py-1 bg-[var(--admin-raised)] text-[var(--admin-ink)] rounded-md text-xs font-medium border border-[var(--admin-border)]"
            >
              {category}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
