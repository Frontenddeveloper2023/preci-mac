"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { withBasePath } from "@/lib/basePath";

gsap.registerPlugin(ScrollTrigger);

function getDateParts(dateStr) {
  if (!dateStr) return { day: "", month: "" };
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return { day: "", month: "" };
  return {
    day: d.toLocaleDateString("en-GB", { day: "2-digit" }),
    month: d.toLocaleDateString("en-GB", { month: "short" }),
  };
}

export default function ActivitiesSection({ data, activities = [] }) {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  const infoTag = data?.infoTag || "";
  const heading = data?.heading || "";
  const description = data?.description || "";
  const showCount = Number(data?.showCount) > 0 ? Number(data.showCount) : 4;
  const visibleActivities = Array.isArray(activities)
    ? activities.slice(0, showCount)
    : [];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gsap-act-header", {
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

      gsap.from(".gsap-act-left", {
        x: -60,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gsap-act-grid",
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play reverse play reverse",
        },
      });

      gsap.from(".gsap-act-right", {
        x: 60,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gsap-act-grid",
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play reverse play reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Auto-slide on mobile screens
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    let paused = false;
    const onTouchStart = () => { paused = true; };
    const onTouchEnd = () => { paused = false; };
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });

    const interval = setInterval(() => {
      if (paused || window.innerWidth >= 640) return;
      const step = el.firstElementChild ? el.firstElementChild.offsetWidth + 16 : 300;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    }, 3000);

    return () => {
      clearInterval(interval);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="activities"
      className="relative z-20 w-full text-[#111418] py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* Background Image + Soft Light Glass Overlay */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <img
          src={withBasePath("/images/bg2.jpg")}
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="max-w-[1400px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Top Header */}
        {(infoTag || heading || description) && (
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            {infoTag && (
              <span className="gsap-act-header inline-block text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#E87817] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] mb-2">
                {infoTag}
              </span>
            )}
            {heading && (
              <h2 className="gsap-act-header text-xl sm:text-2xl lg:text-[32px] 2xl:text-[36px] font-bold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] mb-3">
                {heading}
              </h2>
            )}
            {description && (
              <p className="gsap-act-header text-sm sm:text-[15px] text-gray-100 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] leading-relaxed">
                {description}
              </p>
            )}
          </div>
        )}

        {/* Mobile Slider / Desktop Cards Grid */}
        <div
          ref={gridRef}
          className="gsap-act-grid flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6"
        >
          {visibleActivities.map((item, idx) => {
            const { day, month } = getDateParts(item.date);
            return (
              <article
                key={item._id || item.id || idx}
                className={`${idx < 2 ? "gsap-act-left" : "gsap-act-right"} group w-[82vw] shrink-0 snap-center sm:w-auto bg-white shadow-[0_6px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.1)] transition-shadow duration-300 flex flex-col overflow-hidden`}
              >
                {/* Top Image + Bottom-Left Orange Tag */}
                <div className="relative h-52 w-full overflow-hidden bg-gray-200">
                  <img
                    src={item.coverImage}
                    alt={item.title || "PRECI-MAC activity"}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {(day || month) && (
                    <span className="absolute bottom-0 left-0 bg-[#E87817] text-white w-14 h-14 flex flex-col items-center justify-center text-center leading-tight">
                      <span className="text-sm font-bold">{day}</span>
                      <span className="text-[11px] font-medium">{month}</span>
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <h3 className="text-base sm:text-[17px] font-bold text-[#111418] leading-snug group-hover:text-[#E87817] group-hover:underline decoration-[#E87817] decoration-2 underline-offset-4 transition-colors duration-200">
                    {item.title}
                  </h3>

                  <div className="border-t border-gray-100 my-3.5" />

                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed line-clamp-4 flex-1">
                    {item.description}
                  </p>

                  <Link
                    href="/activities"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#E87817] hover:text-[#cf6710] mt-4 w-fit"
                  >
                    <span>Read More</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      &gt;
                    </span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Centered View More Button */}
        <div className="text-center mt-12">
          <Link
            href="/activities"
            className="group relative overflow-hidden inline-flex items-center gap-2 bg-transparent border border-white hover:border-[#E87817] text-white text-xs sm:text-sm font-semibold px-7 py-3.5 rounded-full transition-colors duration-300 shadow-md"
          >
            <span
              className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-[140%] aspect-square rounded-full bg-[#E87817] scale-0 group-hover:scale-125 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
              aria-hidden="true"
            />
            <span className="relative z-10">More Activities</span>
            <svg
              className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1={7} y1={17} x2={17} y2={7} />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
