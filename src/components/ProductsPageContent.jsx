"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { withBasePath } from "@/lib/basePath";

gsap.registerPlugin(ScrollTrigger);

export default function ProductsPageContent({ introData, productsData = [] }) {
  const containerRef = useRef(null);
  const displayProducts = Array.isArray(productsData) ? productsData : [];
  const [selectedIndex, setSelectedIndex] = useState(null);

  const infoTag = introData?.infoTag || "";
  const heading = introData?.heading || "";
  const content = introData?.content || "";
  const tagline = introData?.tagline || "";
  const galleryTag = introData?.galleryTag || "";
  const galleryHeading = introData?.galleryHeading || "";
  const hasIntro = Boolean(infoTag || heading || content || tagline);

  const selectedProduct =
    selectedIndex !== null ? displayProducts[selectedIndex] : null;

  const prevProduct = () => {
    if (selectedIndex === null) return;
    setSelectedIndex(
      (prev) => (prev - 1 + displayProducts.length) % displayProducts.length
    );
  };

  const nextProduct = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev + 1) % displayProducts.length);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gsap-prodpage-intro", {
        y: 20,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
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
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="font-main bg-white text-[#1e242b] overflow-x-clip">
      {/* Page Hero Banner */}
      <section className="relative bg-[#0b1120] text-white pt-20 sm:pt-24 lg:pt-28 pb-8 sm:pb-10 lg:pb-12 overflow-hidden">
        <img
          src={withBasePath("/images/Milestones1.jpg")}
          alt=""
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[#0b1120]/75"
          aria-hidden="true"
        />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-lg sm:text-2xl lg:text-3xl font-extrabold tracking-tight">
            Our Products
          </h1>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-400 shrink-0">
            <Link href="/" className="hover:text-[#E87817] transition-colors">
              Home
            </Link>
            <span className="text-[#E87817]">/</span>
            <span className="text-white font-medium">Products</span>
          </div>
        </div>
      </section>

      {/* Our Products Intro Section */}
      {hasIntro && (
        <section className="gsap-prodpage-intro-section relative bg-[#f8f9fa] pt-8 pb-12 sm:pt-10 sm:pb-14 border-b border-gray-200/80">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              {infoTag && (
                <div className="gsap-prodpage-intro inline-flex items-center gap-2.5 mb-3">
                  <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E87817]">
                    {infoTag}
                  </span>
                  <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
                </div>
              )}

              {heading && (
                <h2 className="gsap-prodpage-intro text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#14171c] leading-tight mb-6">
                  {heading}
                </h2>
              )}

              {content && (
                <div
                  className="gsap-prodpage-intro space-y-3.5 text-sm sm:text-base text-gray-600 leading-[1.8] [&_p]:mb-3.5 [&_p:last-child]:mb-0 [&_strong]:text-[#14171c] [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:text-[#E87817] [&_a]:underline"
                  dangerouslySetInnerHTML={{ __html: content }}
                />
              )}

              {tagline && (
                <p className="gsap-prodpage-intro mt-6 inline-block text-sm sm:text-base font-bold text-[#E87817] border-b-2 border-[#E87817] pb-1">
                  {tagline}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Products Grid Section */}
      <section className="relative pt-10 pb-14 sm:pt-14 sm:pb-20 bg-white text-[#1e242b] overflow-hidden">
        <div className="relative z-10 max-w-[1400px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-[30px]">
          {(galleryTag || galleryHeading) && (
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              {galleryTag && (
                <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#E87817] mb-2">
                  {galleryTag}
                </span>
              )}
              {galleryHeading && (
                <h2 className="text-xl sm:text-2xl lg:text-[32px] 2xl:text-[36px] font-bold tracking-tight text-black leading-tight">
                  {galleryHeading}
                </h2>
              )}
            </div>
          )}

          <div className="gsap-prod-grid grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {displayProducts.map((product, idx) => (
              <div
                key={product._id || product.id || idx}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedIndex(idx);
                  }
                }}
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
                className="gsap-prod-card group relative h-auto sm:h-60 lg:h-64 bg-white rounded-none overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.12)] hover:shadow-[0_14px_36px_rgba(0,0,0,0.2)] transition-shadow duration-300 cursor-pointer"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading={idx < 4 ? "eager" : "lazy"}
                  decoding={idx < 4 ? "sync" : "async"}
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
        </div>
      </section>

      {/* Product Image Popup Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-[1000] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProduct.name}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-3xl bg-[#14171c] border border-white/10 p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E87817]">
                  Our Products
                </p>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {selectedProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close product popup"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E87817] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-white aspect-[4/3] sm:aspect-[16/10] flex items-center justify-center p-4 sm:p-8">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={prevProduct}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#E87817] text-white text-xs font-semibold px-4 py-2 transition-colors cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                <span>Prev</span>
              </button>
              <span className="text-xs text-gray-400">
                {selectedIndex + 1} / {displayProducts.length}
              </span>
              <button
                type="button"
                onClick={nextProduct}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#E87817] text-white text-xs font-semibold px-4 py-2 transition-colors cursor-pointer"
              >
                <span>Next</span>
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
