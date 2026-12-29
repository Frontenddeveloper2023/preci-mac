"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { withBasePath } from "@/lib/basePath";
import ReduxProvider from "@/lib/Redux/ReduxProvider";
import { AdminScreenLoader } from "@/components/common/AdminSkeleton";
import Login from "./login";
import Sidebar from "./sidebar";
import { ADMIN_NAV_ITEMS } from "./SideMenus";

const AUTH_STORAGE_KEY = "precimac_admin_auth";

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const [isReady, setIsReady] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(AUTH_STORAGE_KEY);
      if (saved) {
        setAdminUser(JSON.parse(saved));
        setIsAuthenticated(true);
      }
    } catch {
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
    } finally {
      setIsReady(true);
    }
  }, []);

  const handleLogin = async ({ username, password }) => {
    const res = await fetch(withBasePath("/api/admin/login"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success === false) {
      return { success: false, message: data.message || "Invalid credentials." };
    }

    const user = { username: data.user?.username || username };
    sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    setAdminUser(user);
    setIsAuthenticated(true);
    return { success: true };
  };

  const handleLogout = async () => {
    try {
      await fetch(withBasePath("/api/admin/logout"), {
        method: "POST",
        credentials: "include",
      });
    } catch {
      // Clear local UI state even if request fails
    }
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    setAdminUser(null);
    setIsAuthenticated(false);
  };

  const cleanPath = (pathname || "").replace(/\/+$/, "") || "/";
  const flatNavItems = ADMIN_NAV_ITEMS.flatMap((item) =>
    item.children ? item.children : [item]
  );
  const currentNav = flatNavItems.find((item) => {
    if (item.href === "/admin/home") return cleanPath === "/admin/home";
    return cleanPath === item.href || cleanPath.startsWith(`${item.href}/`);
  });

  if (!isReady) {
    return <AdminScreenLoader text="Loading admin panel..." />;
  }

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <ReduxProvider>
      <div className="fixed inset-0 z-[100] flex flex-col h-screen w-screen overflow-hidden bg-[#15181D] text-[#1e242b]">
      {/* Full-Width Top Header Bar */}
      <header className="flex h-16 w-full shrink-0 items-center justify-between bg-[#15181D] px-4 sm:px-6 text-white z-30">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="lg:hidden rounded-lg p-2 text-gray-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <Menu size={20} strokeWidth={2} aria-hidden="true" />
          </button>

          {/* Brand Logo */}
          <Link href="/admin/home" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-full bg-[#1e242b] overflow-hidden flex items-center justify-center shrink-0 ring-1 ring-[#F28C28]/50">
              <img
                src={withBasePath("/preci-logo.png")}
                alt="PRECI-MAC Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold tracking-wide text-white truncate leading-tight">
                PRECI-MAC
              </p>
              <p className="text-[10px] font-medium text-[#F28C28] uppercase tracking-wider leading-tight">
                Admin Panel
              </p>
            </div>
          </Link>

          <span className="hidden sm:block h-6 w-px bg-white/15 mx-2" aria-hidden="true" />

          <h1
            key={currentNav?.label || "Admin Panel"}
            className="admin-title-enter hidden sm:block text-sm sm:text-base font-semibold text-gray-200 truncate"
          >
            {currentNav?.label || "Admin Panel"}
          </h1>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span className="text-xs font-medium text-gray-200 max-w-[140px] truncate">
              {adminUser?.username || "Admin"}
            </span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border border-white/15 bg-white/5 hover:bg-red-500/20 hover:border-red-400/40 hover:text-red-200 px-3 py-1.5 text-xs font-semibold text-gray-200 transition-colors cursor-pointer"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Below Header: Sidebar (left) + Main Content (right) */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <Sidebar
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((prev) => !prev)}
          onLogout={handleLogout}
        />

        <main className="relative flex-1 overflow-y-auto bg-[#F3F5F9] lg:rounded-tl-3xl p-4 sm:p-6 lg:p-8">
          {/* Admin Background Watermark */}
          <div
            className="pointer-events-none fixed inset-0 top-16 flex items-center justify-center lg:left-64 px-8 select-none z-0 overflow-hidden"
            aria-hidden="true"
          >
            <div className="flex max-w-[92%] items-center justify-center gap-5 opacity-[0.18]">
              <img
                src={withBasePath("/preci-logo.png")}
                alt=""
                className="w-28 sm:w-40 lg:w-52 h-auto shrink-0 object-contain"
              />
              <img
                src={withBasePath("/images/logo4.png")}
                alt=""
                className="h-16 sm:h-24 lg:h-32 w-auto max-w-[70%] object-contain"
              />
            </div>
          </div>

          <div key={cleanPath} className="relative z-10 admin-page-enter">
            {children}
          </div>
        </main>
      </div>
    </div>
    </ReduxProvider>
  );
}
