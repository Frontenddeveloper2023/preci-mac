"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ExternalLink, LogOut } from "lucide-react";
import { withBasePath } from "@/lib/basePath";
import {
  ADMIN_NAV_ITEMS,
  ADMIN_SETTING_ITEMS,
  ADMIN_SYSTEM_ITEMS,
} from "./SideMenus";

function SidebarContent({ onNavigate, onLogout, collapsed = false, showBrand = false }) {
  const pathname = usePathname();
  const cleanPath = (pathname || "").replace(/\/+$/, "") || "/";

  const isRouteActive = (href) => {
    if (!href) return false;
    return cleanPath === href;
  };

  const isParentMatched = (item) => {
    if (item.label === "Home") {
      return (
        cleanPath === "/admin" ||
        cleanPath === "/admin/home" ||
        cleanPath.startsWith("/admin/home/")
      );
    }
    if (item.href && (cleanPath === item.href || cleanPath.startsWith(`${item.href}/`))) {
      return true;
    }
    return (
      Array.isArray(item.children) &&
      item.children.some((child) => isRouteActive(child.href))
    );
  };

  // Single-open accordion: only ONE menu can be open at a time
  const [openMenu, setOpenMenu] = useState(() => {
    const activeParent = ADMIN_NAV_ITEMS.find((item) => isParentMatched(item));
    return activeParent?.label || "Home";
  });

  // Whenever route changes (including login / external navigation), open that section and close others
  useEffect(() => {
    const activeParent = ADMIN_NAV_ITEMS.find((item) => isParentMatched(item));
    if (activeParent) {
      setOpenMenu(activeParent.label);
    }
  }, [cleanPath]);

  const toggleMenu = (label) => {
    setOpenMenu((prev) => (prev === label ? null : label));
  };

  return (
    <div className="flex h-full flex-col bg-[#15181D] text-white select-none">
      {/* Brand Header (mobile drawer only; desktop logo is in full-width top bar) */}
      {showBrand && (
        <div className="flex items-center gap-3 border-b border-white/10 h-16 px-4 shrink-0">
          <div className="w-9 h-9 rounded-full bg-[#1e242b] overflow-hidden flex items-center justify-center shrink-0 ring-1 ring-[#F28C28]/40">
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
            <p className="text-[11px] font-medium text-[#F28C28] uppercase tracking-wider leading-tight">
              Admin Panel
            </p>
          </div>
        </div>
      )}

      {/* Navigation Links */}
      <nav
        className={`sidebar-scroll flex-1 px-3 py-5 space-y-1.5 ${
          collapsed ? "overflow-visible" : "overflow-y-auto"
        }`}
        aria-label="Admin navigation"
      >
        {/* 1. Meta Details Category */}
        <div className="space-y-1.5 pb-4 mb-2 border-b border-white/10">
          {!collapsed && (
            <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-500">
              Meta Details
            </p>
          )}

          {ADMIN_SETTING_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              isRouteActive(item.href) ||
              (item.href && cleanPath.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  setOpenMenu(null);
                  onNavigate?.();
                }}
                title={collapsed ? item.label : undefined}
                className={`group flex items-center rounded-xl text-sm font-medium transition-all duration-200 outline-none focus:outline-none focus-visible:outline-none ${
                  collapsed ? "justify-center p-2.5" : "gap-3 px-3.5 py-2.5"
                } ${
                  active
                    ? "bg-[#F28C28] text-white shadow-md shadow-[#F28C28]/25"
                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon
                  size={18}
                  strokeWidth={1.8}
                  className={`shrink-0 ${
                    active
                      ? "text-white"
                      : "text-gray-400 group-hover:text-[#F28C28] transition-colors"
                  }`}
                  aria-hidden="true"
                />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </div>

        {/* 2. Page Section Category */}
        {!collapsed && (
          <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-500">
            Page Section
          </p>
        )}

        {ADMIN_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const hasChildren = Array.isArray(item.children) && item.children.length > 0;

          if (hasChildren) {
            const parentActive = isParentMatched(item);
            const isOpen = openMenu === item.label && !collapsed;

            return (
              <div
                key={item.label}
                className={`space-y-1 ${collapsed ? "group/flyout relative" : ""}`}
              >
                {collapsed ? (
                  <Link
                    href={item.href || item.children[0].href}
                    onClick={() => {
                      setOpenMenu(item.label);
                      onNavigate?.();
                    }}
                    className={`group w-full flex items-center justify-center p-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                      parentActive
                        ? "bg-white/10 text-white"
                        : "text-gray-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon
                      size={18}
                      strokeWidth={1.8}
                      className={`shrink-0 ${
                        parentActive
                          ? "text-[#F28C28]"
                          : "text-gray-400 group-hover:text-[#F28C28] transition-colors"
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                ) : (
                  <div
                    className={`group w-full flex items-center justify-between rounded-xl text-sm font-medium transition-all duration-200 ${
                      parentActive
                        ? "bg-white/10 text-white"
                        : "text-gray-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Link
                      href={item.href || item.children[0].href}
                      onClick={() => {
                        if (isOpen) {
                          setOpenMenu(null);
                        } else {
                          setOpenMenu(item.label);
                        }
                        onNavigate?.();
                      }}
                      className="flex flex-1 items-center gap-3 min-w-0 px-3.5 py-2.5 outline-none focus:outline-none focus-visible:outline-none"
                    >
                      <Icon
                        size={18}
                        strokeWidth={1.8}
                        className={`shrink-0 ${
                          parentActive
                            ? "text-[#F28C28]"
                            : "text-gray-400 group-hover:text-[#F28C28] transition-colors"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.label}</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => toggleMenu(item.label)}
                      aria-expanded={isOpen}
                      aria-label={`Toggle ${item.label} submenu`}
                      className="px-3 py-2.5 cursor-pointer focus:outline-none"
                    >
                      <ChevronDown
                        size={16}
                        strokeWidth={2}
                        className={`shrink-0 text-gray-400 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#F28C28]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                )}

                {/* Hover Flyout Popover (collapsed desktop mode — clean links only) */}
                {collapsed && (
                  <div className="invisible opacity-0 translate-x-1 group-hover/flyout:visible group-hover/flyout:opacity-100 group-hover/flyout:translate-x-0 pointer-events-none group-hover/flyout:pointer-events-auto transition-all duration-200 ease-out absolute left-full top-0 z-50 pl-2.5">
                    <div className="min-w-[190px] rounded-2xl border border-white/10 bg-[#15181D] p-2.5 shadow-2xl shadow-black/40">
                      <Link
                        href={item.href || item.children[0].href}
                        onClick={() => {
                          setOpenMenu(item.label);
                          onNavigate?.();
                        }}
                        className="block px-2.5 pb-2 mb-1.5 border-b border-white/10 text-[11px] font-bold uppercase tracking-wider text-[#F28C28] hover:underline"
                      >
                        {item.label}
                      </Link>
                      <div className="space-y-1">
                        {item.children.map((sub) => {
                          const subActive = isRouteActive(sub.href);
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() => {
                                setOpenMenu(item.label);
                                onNavigate?.();
                              }}
                              className={`block rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors outline-none focus:outline-none focus-visible:outline-none ${
                                subActive
                                  ? "bg-[#F28C28] text-white"
                                  : "text-gray-300 hover:bg-white/10 hover:text-white"
                              }`}
                            >
                              {sub.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* Expanded Submenu (clean links only) */}
                {!collapsed && (
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="ml-6 border-l border-white/15 pl-3 pt-1 space-y-1">
                        {item.children.map((sub) => {
                          const subActive = isRouteActive(sub.href);
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() => {
                                setOpenMenu(item.label);
                                onNavigate?.();
                              }}
                              className={`block rounded-lg px-3 py-2 text-[13px] font-medium transition-all duration-200 outline-none focus:outline-none focus-visible:outline-none ${
                                subActive
                                  ? "bg-[#F28C28] text-white shadow-sm shadow-[#F28C28]/25 translate-x-0.5"
                                  : "text-gray-400 hover:bg-white/10 hover:text-white hover:translate-x-0.5"
                              }`}
                            >
                              {sub.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          }

          const active =
            isRouteActive(item.href) ||
            (item.href && cleanPath.startsWith(`${item.href}/`));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => {
                setOpenMenu(null);
                onNavigate?.();
              }}
              title={collapsed ? item.label : undefined}
              className={`group flex items-center rounded-xl text-sm font-medium transition-all duration-200 ${
                collapsed ? "justify-center p-2.5" : "gap-3 px-3.5 py-2.5"
              } ${
                active
                  ? "bg-[#F28C28] text-white shadow-md shadow-[#F28C28]/25"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon
                size={18}
                strokeWidth={1.8}
                className={`shrink-0 ${
                  active ? "text-white" : "text-gray-400 group-hover:text-[#F28C28] transition-colors"
                }`}
                aria-hidden="true"
              />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
        {/* 3. Settings Category */}
        <div className="pt-4 mt-2 border-t border-white/10 space-y-1.5">
          {!collapsed && (
            <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-500">
              Settings
            </p>
          )}

          {ADMIN_SYSTEM_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              isRouteActive(item.href) ||
              (item.href && cleanPath.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  setOpenMenu(null);
                  onNavigate?.();
                }}
                title={collapsed ? item.label : undefined}
                className={`group flex items-center rounded-xl text-sm font-medium transition-all duration-200 outline-none focus:outline-none focus-visible:outline-none ${
                  collapsed ? "justify-center p-2.5" : "gap-3 px-3.5 py-2.5"
                } ${
                  active
                    ? "bg-[#F28C28] text-white shadow-md shadow-[#F28C28]/25"
                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon
                  size={18}
                  strokeWidth={1.8}
                  className={`shrink-0 ${
                    active
                      ? "text-white"
                      : "text-gray-400 group-hover:text-[#F28C28] transition-colors"
                  }`}
                  aria-hidden="true"
                />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom Actions */}
      <div className="border-t border-white/10 p-3 space-y-1.5 shrink-0">
        <Link
          href="/"
          title={collapsed ? "View Website" : undefined}
          className={`flex items-center rounded-xl text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-colors ${
            collapsed ? "justify-center p-2.5" : "gap-3 px-3.5 py-2.5"
          }`}
        >
          <ExternalLink size={18} strokeWidth={1.8} className="shrink-0 text-gray-400" aria-hidden="true" />
          {!collapsed && <span className="truncate">View Website</span>}
        </Link>

        <button
          type="button"
          onClick={onLogout}
          title={collapsed ? "Logout" : undefined}
          className={`w-full flex items-center rounded-xl text-sm font-medium text-red-300 hover:bg-red-500/15 hover:text-red-200 transition-colors cursor-pointer ${
            collapsed ? "justify-center p-2.5" : "gap-3 px-3.5 py-2.5"
          }`}
        >
          <LogOut size={18} strokeWidth={1.8} className="shrink-0" aria-hidden="true" />
          {!collapsed && <span className="truncate">Logout</span>}
        </button>
      </div>
    </div>
  );
}

export default function Sidebar({
  mobileOpen,
  onCloseMobile,
  collapsed,
  onToggleCollapse,
  onLogout,
}) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col relative z-40 shrink-0 h-full transition-[width] duration-300 ease-in-out ${
          collapsed ? "w-[76px]" : "w-64"
        }`}
      >
        <SidebarContent collapsed={collapsed} onLogout={onLogout} showBrand={false} />

        {/* Collapse Toggle Button */}
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute -right-3 top-[76px] z-20 w-6 h-6 rounded-full bg-[#F28C28] border border-[#F28C28] text-[#15181D] hover:bg-[#dc7b1d] hover:border-[#dc7b1d] shadow-md flex items-center justify-center transition-colors cursor-pointer"
        >
          <svg
            className={`w-3.5 h-3.5 transition-transform duration-300 ${
              collapsed ? "rotate-180" : ""
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
      </aside>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      {/* Mobile Slide-Over Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="relative h-full">
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="absolute top-4 right-3 z-10 w-8 h-8 rounded-full bg-white/10 hover:bg-[#F28C28] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <SidebarContent
            collapsed={false}
            showBrand={true}
            onNavigate={onCloseMobile}
            onLogout={() => {
              onCloseMobile();
              onLogout();
            }}
          />
        </div>
      </aside>
    </>
  );
}
