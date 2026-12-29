"use client";

import { withBasePath } from "@/lib/basePath";

function SkeletonBox({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-xl bg-gray-200/80 ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Full-screen branded loading state with spinning orange ring around PRECI-MAC logo
 */
export function AdminScreenLoader({ text = "Loading admin panel..." }) {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0b0d10] text-white px-4">
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-28 right-1/4 w-96 h-96 rounded-full bg-[#F28C28]/15 blur-3xl" />
        <div className="absolute -bottom-28 left-1/4 w-96 h-96 rounded-full bg-slate-600/15 blur-3xl" />
      </div>

      <div className="relative flex flex-col items-center gap-4 animate-in fade-in">
        <div className="flex items-center justify-center gap-4">
          <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center shrink-0">
            {/* Spinning Orange Outer Ring */}
            <span
              className="absolute inset-0 rounded-full border-[3px] border-[#F28C28]/20"
              aria-hidden="true"
            />
            <span
              className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-[#F28C28] border-r-[#F28C28] animate-spin shadow-[0_0_20px_rgba(242,140,40,0.35)]"
              aria-hidden="true"
            />
            {/* Logo inside ring */}
            <div className="h-14 w-14 sm:h-[68px] sm:w-[68px] rounded-full bg-[#1e242b] overflow-hidden flex items-center justify-center">
              <img
                src={withBasePath("/preci-logo.png")}
                alt="PRECI-MAC Logo"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <img
            src={withBasePath("/images/logo4.png")}
            alt="PRECI-MAC Engineering Enterprises"
            className="h-12 sm:h-14 w-auto object-contain"
          />
        </div>

        <p className="text-xs sm:text-sm font-medium text-gray-400 tracking-wide">
          {text}
        </p>
      </div>
    </div>
  );
}

/**
 * Skeleton matching /admin/home cards grid
 */
export function HomeCardsSkeleton({ count = 7 }) {
  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div className="space-y-2">
          <SkeletonBox className="h-7 w-52" />
          <SkeletonBox className="h-4 w-80 max-w-full" />
        </div>
        <SkeletonBox className="h-4 w-24" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
        {Array.from({ length: count }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-gray-200/80 bg-white p-4 shadow-[0_2px_8px_rgba(21,24,29,0.04)] flex flex-col justify-between gap-3.5"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <SkeletonBox className="h-8 w-8 rounded-lg" />
                <SkeletonBox className="h-5 w-9 rounded-full" />
              </div>
              <div className="space-y-1.5">
                <SkeletonBox className="h-4 w-28" />
                <SkeletonBox className="h-3 w-full" />
                <SkeletonBox className="h-3 w-3/4" />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2.5 border-t border-gray-100">
              <SkeletonBox className="h-3.5 w-14" />
              <SkeletonBox className="h-6 w-14 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Skeleton matching admin section editor forms (hero, about, products, activities, etc.)
 */
export function AdminFormSkeleton({ withPreview = false, cardCount = 0 }) {
  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      <div className="space-y-2">
        <SkeletonBox className="h-7 w-60" />
        <SkeletonBox className="h-4 w-96 max-w-full" />
      </div>

      <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
        <SkeletonBox className="h-3.5 w-28" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <SkeletonBox className="h-3 w-20" />
            <SkeletonBox className="h-11 w-full" />
          </div>
          <div className="space-y-2">
            <SkeletonBox className="h-3 w-24" />
            <SkeletonBox className="h-11 w-full" />
          </div>
        </div>

        <div className="space-y-2">
          <SkeletonBox className="h-3 w-24" />
          <SkeletonBox className="h-28 w-full" />
        </div>

        <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
          <SkeletonBox className="h-10 w-24" />
          <SkeletonBox className="h-10 w-36" />
        </div>
      </div>

      {cardCount > 0 && (
        <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-4">
          <SkeletonBox className="h-3.5 w-36" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Array.from({ length: cardCount }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-gray-200 bg-[#F3F5F9]/40 p-4 space-y-3"
              >
                <SkeletonBox className="h-28 w-full" />
                <SkeletonBox className="h-9 w-full" />
                <SkeletonBox className="h-16 w-full" />
              </div>
            ))}
          </div>
        </div>
      )}

      {withPreview && (
        <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-3">
          <SkeletonBox className="h-3 w-24" />
          <SkeletonBox className="h-44 w-full" />
        </div>
      )}
    </div>
  );
}

