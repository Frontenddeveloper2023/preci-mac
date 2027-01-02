"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ProductsSection({ data, products = [] }) {
  const sectionRef = useRef(null);
  const infoTag = data?.infoTag || "";
  const heading = data?.heading || "";
  const description = data?.description || "";
  const showCount = Number(data?.showCount) > 0 ? Number(data.showCount) : 8;
  const selectedIds = Array.isArray(data?.selectedProductIds)
    ? data.selectedProductIds.map(String)
    : [];
  const allProducts = Array.isArray(products) ? products : [];
  const featuredProducts =
    selectedIds.length > 0
      ? allProducts
          .filter((p) => selectedIds.includes(String(p._id)))
          .slice(0, showCount)
      : allProducts.slice(0, showCount);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gsap-prod-header", {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          end: "bottom 18%",
          toggleActions: "play reverse play reverse",
        },
      });

      gsap.from(".gsap-prod-card", {
        y: 42,
        scale: 0.9,
        rotationX: 12,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "back.out(1.3)",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".gsap-prod-grid",
          start: "top 88%",
          end: "bottom 12%",
          toggleActions: "play reverse play reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="products"
      className="relative py-10 sm:py-20 bg-white text-[#1e242b] overflow-hidden"
    >

      <div className="relative z-10 max-w-350 2xl:max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-[30px]">
        {/* Header */}
        {(infoTag || heading || description) && (
          <div className="text-center max-w-2xl xl:max-w-none mx-auto mb-12">
            {infoTag && (
              <span className="gsap-prod-header inline-block text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#E87817] mb-2">
                {infoTag}
              </span>
            )}
            {heading && (
              <h2 className="gsap-cap-header text-xl sm:text-2xl lg:text-[32px] 2xl:text-[36px] xl:whitespace-nowrap font-bold tracking-tight text-black leading-tight mb-3">
                {heading}
              </h2>
            )}
            {description && (
              <p className="gsap-cap-header text-sm sm:text-base text-gray-800 leading-relaxed">
                {description}
              </p>
            )}
          </div>
        )}

        {/* Product Grid (2 per row on mobile, 4 on desktop) */}
   <div className="gsap-prod-grid grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
  {featuredProducts.map((product, idx) => (
    <div
      key={product._id || product.id || idx}
      onMouseEnter={(e) => {
        if (window.innerWidth < 640) return;
        const titleEl = e.currentTarget.querySelector(".gsap-prod-title");
        if (titleEl) {
          gsap.to(titleEl, {
            y: 0,
            opacity: 1,
            duration: 0.4,
            ease: "power3.out",
            overwrite: "auto",
          });
        }
      }}
      onMouseLeave={(e) => {
        if (window.innerWidth < 640) return;
        const titleEl = e.currentTarget.querySelector(".gsap-prod-title");
        if (titleEl) {
          gsap.to(titleEl, {
            y: 24,
            opacity: 0,
            duration: 0.3,
            ease: "power2.in",
            overwrite: "auto",
          });
        }
      }}
      className="gsap-prod-card group relative h-auto sm:h-60 lg:h-64 bg-white rounded-none overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.12)] hover:shadow-[0_14px_36px_rgba(0,0,0,0.2)] transition-shadow duration-300"
    >
      <img
        src={product.image}
        alt={product.name || "PRECI-MAC precision machined component"}
        loading="lazy"
        decoding="async"
        className="w-full h-auto sm:h-full object-contain object-top sm:object-center p-0 sm:p-4 transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="gsap-prod-title opacity-100 translate-y-0 sm:opacity-0 sm:translate-y-6 pointer-events-none relative sm:absolute sm:inset-x-0 sm:bottom-0 bg-[#E87817] px-3.5 py-2 text-center shadow-md">
        <h3 className="text-xs sm:text-sm font-semibold text-white leading-tight">
          {product.name}
        </h3>
      </div>
    </div>
  ))}
</div>

        {/* View All Products CTA */}
       <div className="text-center mt-12">
  <Link
    href="/our-product"
    className="group relative overflow-hidden inline-flex items-center bg-transparent border border-[#E87817] text-[#E87817] hover:text-white text-xs sm:text-sm font-semibold tracking-wider px-8 py-3.5 rounded-full hover:-translate-y-0.5 transition-colors duration-300"
  >
    <span
      className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-[140%] aspect-square rounded-full bg-[#E87817] scale-0 group-hover:scale-125 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
      aria-hidden="true"
    />
    <span className="relative z-10 inline-flex items-center gap-2.5">
      <span>More Products</span>
      <svg
        className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    </span>
  </Link>
</div>
      </div>
    </section>
  );
}
