"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { withBasePath } from "@/lib/basePath";

export default function LiveUpdateListener() {
  const router = useRouter();
  const pathname = usePathname();
  const timerRef = useRef(null);

  const isAdminRoute = pathname?.startsWith("/admin");

  useEffect(() => {
    if (isAdminRoute) return;

    const triggerRefresh = () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        router.refresh();
      }, 200);
    };

    let source;
    try {
      source = new EventSource(withBasePath("/api/live-updates"));
      source.addEventListener("content-update", () => {
        triggerRefresh();
      });
    } catch {
      // Browser doesn't support EventSource; fallback below handles updates
    }

    // Fallback: refresh quietly when the user returns to this tab
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        triggerRefresh();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      source?.close();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [isAdminRoute, router]);

  return null;
}

