"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  X,
  Eye,
  LogOut,
  Menu,
  LayoutDashboard,
  Package,
  ClipboardList,
} from "lucide-react";
import Logo from "@/components/Logo";

const navItems = [
  { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/products", icon: Package, label: "Products" },
  { href: "/admin/orders", icon: ClipboardList, label: "Orders" },
];

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (sessionStorage.getItem("ss_admin_auth") === "true") {
        setIsAuthenticated(true);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const adminPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "admin123";
    if (password === adminPassword) {
      setIsAuthenticated(true);
      sessionStorage.setItem("ss_admin_auth", "true");
      setError("");
    } else {
      setError("Invalid password. Please try again.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("ss_admin_auth");
    setPassword("");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[var(--admin-bg)] text-[var(--admin-ink)] flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-[var(--admin-surface)] rounded-2xl p-6 sm:p-8 border border-[var(--admin-border)] shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
          <div className="flex items-center justify-between mb-6 pb-5 border-b border-[var(--admin-border)]">
            <Logo size="md" variant="admin" />
            <span className="font-mono text-xs text-[var(--admin-muted)]">
              Admin
            </span>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-medium text-[var(--admin-secondary)] mb-1.5"
              >
                Access password
              </label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-10 px-3.5 bg-[var(--admin-bg)] border border-[var(--admin-border)] rounded-lg text-sm text-[var(--admin-ink)] placeholder:text-[var(--admin-muted)] focus:border-[var(--admin-ink)] focus:outline-none transition-colors duration-150"
                placeholder="Password"
                autoComplete="current-password"
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-[#dc2626] text-xs flex items-center gap-2">
                <X className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full h-10 bg-[var(--admin-ink)] text-white text-sm font-medium rounded-lg hover:bg-black transition-colors duration-150"
            >
              Sign in
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--admin-bg)] text-[var(--admin-ink)] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:bg-[var(--admin-surface)] lg:border-r lg:border-[var(--admin-border)] lg:fixed lg:inset-y-0">
        <div className="h-16 px-5 border-b border-[var(--admin-border)] flex items-center justify-between">
          <Logo size="md" variant="admin" />
          <span className="font-mono text-xs text-[var(--admin-muted)]">
            Admin
          </span>
        </div>

        <div className="p-4 flex-1">
          <p className="px-2.5 mb-2 text-xs text-[var(--admin-muted)]">
            Workspace
          </p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`h-9 px-2.5 rounded-lg flex items-center gap-2.5 text-sm transition-colors duration-150 ${
                    isActive
                      ? "bg-[var(--admin-raised)] text-[var(--admin-ink)] font-medium"
                      : "text-[var(--admin-secondary)] hover:text-[var(--admin-ink)] hover:bg-[var(--admin-bg)]"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive
                        ? "text-[var(--admin-ink)]"
                        : "text-[var(--admin-muted)]"
                    }`}
                    strokeWidth={1.5}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 space-y-1 border-t border-[var(--admin-border)]">
          <Link
            href="/"
            target="_blank"
            className="h-9 px-2.5 rounded-lg flex items-center gap-2.5 text-sm text-[var(--admin-secondary)] hover:text-[var(--admin-ink)] hover:bg-[var(--admin-bg)] transition-colors duration-150"
          >
            <Eye className="w-4 h-4 text-[var(--admin-muted)]" strokeWidth={1.5} />
            <span>View store</span>
          </Link>
          <button
            onClick={handleLogout}
            className="h-9 px-2.5 w-full rounded-lg flex items-center gap-2.5 text-sm text-[var(--admin-secondary)] hover:text-[#dc2626] hover:bg-red-50/60 transition-colors duration-150"
          >
            <LogOut className="w-4 h-4" strokeWidth={1.5} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 lg:ml-64 min-w-0">
        <div className="lg:hidden sticky top-0 bg-[var(--admin-surface)] border-b border-[var(--admin-border)] z-40">
          <div className="flex items-center justify-between px-4 h-14">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[var(--admin-border)] text-[var(--admin-ink)] hover:bg-[var(--admin-raised)] transition-colors duration-150"
                aria-label="Open menu"
              >
                <Menu className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <span className="text-sm font-medium text-[var(--admin-ink)]">
                SS Furniture Admin
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-[var(--admin-muted)] hover:text-[#dc2626] hover:bg-red-50/60 transition-colors duration-150"
              aria-label="Sign out"
            >
              <LogOut className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto p-6 lg:p-8">{children}</div>
      </div>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="fixed top-0 left-0 bottom-0 w-72 bg-[var(--admin-surface)] z-50 lg:hidden border-r border-[var(--admin-border)] flex flex-col">
            <div className="h-14 px-4 border-b border-[var(--admin-border)] flex items-center justify-between">
              <Logo size="sm" variant="admin" />
              <button
                onClick={() => setSidebarOpen(false)}
                className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-[var(--admin-muted)] hover:text-[var(--admin-ink)]"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
            <div className="p-4 flex-1">
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`h-9 px-2.5 rounded-lg flex items-center gap-2.5 text-sm transition-colors duration-150 ${
                        isActive
                          ? "bg-[var(--admin-raised)] text-[var(--admin-ink)] font-medium"
                          : "text-[var(--admin-secondary)] hover:text-[var(--admin-ink)]"
                      }`}
                    >
                      <Icon
                        className="w-4 h-4 text-[var(--admin-muted)]"
                        strokeWidth={1.5}
                      />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="p-4 space-y-1 border-t border-[var(--admin-border)]">
              <Link
                href="/"
                target="_blank"
                className="h-9 px-2.5 rounded-lg flex items-center gap-2.5 text-sm text-[var(--admin-secondary)] hover:text-[var(--admin-ink)]"
              >
                <Eye className="w-4 h-4 text-[var(--admin-muted)]" strokeWidth={1.5} />
                <span>View store</span>
              </Link>
              <button
                onClick={handleLogout}
                className="h-9 px-2.5 w-full rounded-lg flex items-center gap-2.5 text-sm text-[#dc2626]"
              >
                <LogOut className="w-4 h-4" strokeWidth={1.5} />
                <span>Sign out</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
