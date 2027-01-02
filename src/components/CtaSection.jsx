"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { withBasePath } from "@/lib/basePath";

gsap.registerPlugin(ScrollTrigger);

export default function OurCustomersSection({ data }) {
  const infoTag = data?.infoTag || "";
  const heading = data?.heading || "";
  const description = data?.description || "";
  const rowOne = Array.isArray(data?.rowOne) ? data.rowOne : [];
  const rowTwo = Array.isArray(data?.rowTwo) ? data.rowTwo : [];

  const sectionRef = useRef(null);
  const rowOneTrackRef = useRef(null);
  const rowTwoTrackRef = useRef(null);
  const rowOneTweenRef = useRef(null);
  const rowTwoTweenRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section header entrance
      gsap.from(".gsap-oc-header", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });

      // Row wrappers reveal
      gsap.from(".gsap-oc-marquee-row", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.16,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".gsap-oc-marquees",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Row 1: Seamless Left -> Right continuous loop
      // Track contains two identical sets of 5 logos; shifting by -50% wraps cleanly
      const trackOne = rowOneTrackRef.current;
      if (trackOne) {
        gsap.set(trackOne, { xPercent: -50 });
        rowOneTweenRef.current = gsap.to(trackOne, {
          xPercent: 0,
          duration: 26,
          ease: "none",
          repeat: -1,
        });
      }

      // Row 2: Seamless Right -> Left continuous loop
      const trackTwo = rowTwoTrackRef.current;
      if (trackTwo) {
        gsap.set(trackTwo, { xPercent: 0 });
        rowTwoTweenRef.current = gsap.to(trackTwo, {
          xPercent: -50,
          duration: 28,
          ease: "none",
          repeat: -1,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleRowEnter = (tweenRef) => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, {
        timeScale: 0,
        duration: 0.35,
        ease: "power2.out",
      });
    }
  };

  const handleRowLeave = (tweenRef) => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, {
        timeScale: 1,
        duration: 0.45,
        ease: "power2.inOut",
      });
    }
  };

  const renderLogoCard = (customer, keyPrefix, idx) => (
    <div
      key={`${keyPrefix}-${customer._id || customer.id || idx}`}
      className="group w-44 sm:w-52 lg:w-56 h-20 sm:h-24 shrink-0 rounded-xl border border-gray-200 hover:border-[#E87817]/60 bg-white flex items-center justify-center px-4 shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_22px_rgba(0,0,0,0.07)] transition-all duration-300"
    >
      <img
        src={customer.src}
        alt={customer.name || "Customer logo"}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="max-h-14 sm:max-h-16 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
      />
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="our-customers"
      className="relative z-20 w-full bg-white text-[#1e242b] py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="relative z-10 max-w-[1400px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="gsap-oc-header text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          {infoTag && (
            <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#E87817] mb-2">
              {infoTag}
            </span>
          )}

          {heading && (
            <h2 className="text-xl sm:text-2xl lg:text-[32px] 2xl:text-[36px] font-bold tracking-tight text-[#111418] leading-tight mb-3.5">
              {heading}
            </h2>
          )}

          {description && (
            <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* Two Opposite-Direction Marquee Rows */}
      <div className="gsap-oc-marquees relative max-w-[1400px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        {/* Row 1: Moves Left -> Right */}
        {rowOne.length > 0 && (
          <div
            className="gsap-oc-marquee-row relative overflow-hidden py-1"
            onMouseEnter={() => handleRowEnter(rowOneTweenRef)}
            onMouseLeave={() => handleRowLeave(rowOneTweenRef)}
          >
            {/* Soft edge fade masks */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-white to-transparent z-10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-white to-transparent z-10"
              aria-hidden="true"
            />

            <div ref={rowOneTrackRef} className="flex w-max items-center will-change-transform">
              <div className="flex items-center gap-4 sm:gap-6 pr-4 sm:pr-6">
                {rowOne.map((customer, idx) => renderLogoCard(customer, "r1a", idx))}
              </div>
              <div className="flex items-center gap-4 sm:gap-6 pr-4 sm:pr-6" aria-hidden="true">
                {rowOne.map((customer, idx) => renderLogoCard(customer, "r1b", idx))}
              </div>
            </div>
          </div>
        )}

        {/* Row 2: Moves Right -> Left */}
        {rowTwo.length > 0 && (
          <div
            className="gsap-oc-marquee-row relative overflow-hidden py-1"
            onMouseEnter={() => handleRowEnter(rowTwoTweenRef)}
            onMouseLeave={() => handleRowLeave(rowTwoTweenRef)}
          >
            {/* Soft edge fade masks */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-white to-transparent z-10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-white to-transparent z-10"
              aria-hidden="true"
            />

            <div ref={rowTwoTrackRef} className="flex w-max items-center will-change-transform">
              <div className="flex items-center gap-4 sm:gap-6 pr-4 sm:pr-6">
                {rowTwo.map((customer, idx) => renderLogoCard(customer, "r2a", idx))}
              </div>
              <div className="flex items-center gap-4 sm:gap-6 pr-4 sm:pr-6" aria-hidden="true">
                {rowTwo.map((customer, idx) => renderLogoCard(customer, "r2b", idx))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}