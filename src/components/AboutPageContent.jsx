"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { withBasePath } from "@/lib/basePath";

gsap.registerPlugin(ScrollTrigger);

const CORE_VALUES = [
  {
    number: "01",
    title: "Our Vision",
    icon: (
      <svg className="w-11 h-11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Our Mission",
    icon: (
      <svg className="w-11 h-11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Our Core Values",
    icon: (
      <svg className="w-11 h-11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const WHY_CHOOSE = [
  {
    number: "01",
    title: "Quality Assurance",
    description:
      "We are committed to supplying products that meet defined specifications and quality requirements.",
  },
  {
    number: "02",
    title: "Engineering Experience",
    description:
      "With a foundation established in 2001, we bring years of experience in precision-machined components and engineering product supply.",
  },
  {
    number: "03",
    title: "Cost Competitiveness",
    description:
      "We focus on delivering value through efficient operations and competitive pricing without compromising on quality.",
  },
  {
    number: "04",
    title: "Dependable Deliveries",
    description:
      "We understand the importance of delivery schedules and work towards meeting customer requirements within agreed timelines.",
  },
  {
    number: "05",
    title: "Wide Material Range",
    description:
      "Our product portfolio covers various castings, forgings, metals and special alloys to serve diverse engineering requirements.",
  },
  {
    number: "06",
    title: "Customer-Focused Approach",
    description:
      "We believe in building long-term relationships through consistent quality, responsive communication and dependable service.",
  },
];

export default function AboutPageContent({
  overviewData,
  principlesData,
  qualityData,
  facilitiesData,
}) {
  const containerRef = useRef(null);

  const showOverview = overviewData?.isVisible !== false;
  const infoTag = overviewData?.infoTag || "";
  const heading = overviewData?.heading || "";
  const overviewImage = overviewData?.image || "";
  const overviewContent = overviewData?.content || "";
  const stat1Raw = overviewData?.stat1?.value ?? "17,000";
  const stat2Raw = overviewData?.stat2?.value ?? "25";
  const stat3Raw = overviewData?.stat3?.value ?? "7";
  const stat1Target = Number(String(stat1Raw).replace(/,/g, "")) || 0;
  const stat2Target = Number(String(stat2Raw).replace(/,/g, "")) || 0;
  const stat3Target = Number(String(stat3Raw).replace(/,/g, "")) || 0;

  const showPrinciples = principlesData?.isVisible !== false;
  const coreValues = CORE_VALUES.map((item) => {
    if (item.number === "01") {
      return { ...item, description: principlesData?.visionDescription || "" };
    }
    if (item.number === "02") {
      return { ...item, description: principlesData?.missionDescription || "" };
    }
    return {
      ...item,
      points: Array.isArray(principlesData?.valuesPoints)
        ? principlesData.valuesPoints
        : [],
    };
  });

  const showQuality = qualityData?.isVisible !== false;
  const qualityInfoTag = qualityData?.infoTag || "";
  const qualityHeading = qualityData?.heading || "";
  const qualityDescription = qualityData?.description || "";
  const qualityPoints = Array.isArray(qualityData?.points)
    ? qualityData.points
    : [];
  const qualityIsoTag = qualityData?.isoTag || "";
  const qualityIsoTitle = qualityData?.isoTitle || "";
  const qualityMainImage = qualityData?.mainImage || "";
  const qualityTopImage = qualityData?.topImage || "";
  const qualityBottomImage = qualityData?.bottomImage || "";
  const hasQualityImages = Boolean(
    qualityMainImage || qualityTopImage || qualityBottomImage
  );

  const showFacilities = facilitiesData?.isVisible !== false;
  const facInfoTag = facilitiesData?.infoTag || "FACILITIES";
  const facHeading = facilitiesData?.heading || "Infrastructure Currently Installed";
  const facDescription =
    facilitiesData?.description ||
    "Our state-of-the-art manufacturing setup is equipped with advanced machinery and spacious facilities to deliver precision and excellence.";
  const facImage = facilitiesData?.image || "";
  const facUnit1Title = facilitiesData?.unit1Title || "Unit – I";
  const facUnit1Area = facilitiesData?.unit1Area || "17,000";
  const facUnit1Label = facilitiesData?.unit1Label || "SQ. FT. FLOOR SPACE";
  const facUnit2Title = facilitiesData?.unit2Title || "Unit – II";
  const facUnit2Area = facilitiesData?.unit2Area || "8,000";
  const facUnit2Label = facilitiesData?.unit2Label || "SQ. FT. FLOOR SPACE";
  const facTotalTitle = facilitiesData?.totalTitle || "TOTAL AREA IN OPERATION";
  const facTotalArea = facilitiesData?.totalArea || "25,000";
  const facTotalDesc =
    facilitiesData?.totalDescription ||
    "Sq. Feet across two manufacturing units, with additional capacity reserved for planned expansion.";
  const facCapHeading = facilitiesData?.capabilitiesHeading || "Manufacturing Capabilities";
  const facTagline =
    facilitiesData?.tagline ||
    "At Preci-Mac, we maintain sufficient space for present activities and for any proposed expansion.";
  const savedMachines = Array.isArray(facilitiesData?.machines) ? facilitiesData.machines : [];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (showOverview) {
        gsap.from(".gsap-overview-left", {
          x: -24,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });

        gsap.from(".gsap-overview-right", {
          x: 24,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform",
        });

        if (stat1Target > 0) {
          const countFloor = { val: 0 };
          gsap.to(countFloor, {
            val: stat1Target,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => {
              const el = document.querySelector(".gsap-count-year");
              if (el) el.textContent = Math.floor(countFloor.val).toLocaleString("en-US");
            },
          });
        }

        if (stat2Target > 0) {
          const countExp = { val: 1 };
          gsap.to(countExp, {
            val: stat2Target,
            duration: 1.4,
            ease: "power2.out",
            onUpdate: () => {
              const el = document.querySelector(".gsap-count-exp");
              if (el) el.textContent = Math.floor(countExp.val).toString();
            },
          });
        }

        if (stat3Target > 0) {
          const countOem = { val: 0 };
          gsap.to(countOem, {
            val: stat3Target,
            duration: 1.2,
            ease: "power2.out",
            onUpdate: () => {
              const el = document.querySelector(".gsap-count-oem");
              if (el) el.textContent = Math.floor(countOem.val).toString();
            },
          });
        }
      }

      gsap.from(".gsap-cv-header", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-cv-section",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".gsap-cv-card", {
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-cv-grid",
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".gsap-qual-left", {
        x: -36,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-qual-section",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".gsap-qual-right", {
        x: 36,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-qual-section",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".gsap-qual-img", {
        scale: 0.85,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-qual-section",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.to(".gsap-qual-float-1", {
        y: -8,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".gsap-qual-float-2", {
        y: 8,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.from(".gsap-fac-item", {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-fac-section",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [showOverview, stat1Target, stat2Target, stat3Target]);

  return (
    <div ref={containerRef} className="w-full overflow-x-hidden">
      {/* 1. Company Overview (Reference Split Layout) */}
      {showOverview && (
      <section className="gsap-overview-section bg-white pt-10 sm:pt-12 pb-12 sm:pb-16 text-[#1e242b] overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {infoTag && (
            <div className="gsap-overview-left flex items-center gap-2.5 mb-2">
              <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#E87817]">
                {infoTag}
              </span>
            </div>
          )}
          {heading && (
            <h2 className="gsap-overview-left text-xl sm:text-2xl lg:text-[32px] xl:text-[36px] font-bold tracking-tight text-[#1e242b] leading-tight mb-5 sm:mb-6">
              {heading}
            </h2>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Tall Image */}
            {overviewImage && (
              <div className="gsap-overview-left lg:col-span-5">
                <div className="relative h-[280px] sm:h-[380px] lg:h-full rounded-2xl overflow-hidden shadow-[0_14px_36px_rgba(0,0,0,0.08)]">
                  <img
                    src={overviewImage}
                    alt={heading || "PRECI-MAC Engineering Enterprises"}
                    loading="eager"
                    fetchPriority="high"
                    decoding="sync"
                    className="w-full h-full lg:absolute lg:inset-0 object-cover"
                  />
                </div>
              </div>
            )}

            {/* Right Description Content & 2 Dark Stat Cards */}
            <div className={`gsap-overview-right ${overviewImage ? "lg:col-span-7" : "lg:col-span-12"} flex flex-col gap-4`}>
              {overviewContent && (
                <div
                  className="space-y-4 text-xs sm:text-sm lg:text-[15px] text-gray-600 leading-[1.75] [&_p]:mb-4 [&_p:last-child]:mb-0 [&_strong]:font-semibold [&_strong]:text-[#1e242b] [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-[#1e242b] [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-[#1e242b] [&_a]:text-[#E87817] [&_a]:underline"
                  dangerouslySetInnerHTML={{ __html: overviewContent }}
                />
              )}

              {/* 3 Compact Stat Cards with GSAP Count-Up */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
                {/* 1. Manufacturing Floor Space */}
                <div
                  onMouseEnter={(e) => {
                    const bg = e.currentTarget.querySelector(".gsap-stat-hover-bg");
                    if (bg) {
                      gsap.fromTo(
                        bg,
                        { opacity: 0, rotateY: -90, scale: 0.92 },
                        { opacity: 1, rotateY: 0, scale: 1, duration: 0.45, ease: "power3.out", overwrite: "auto" }
                      );
                    }
                  }}
                  onMouseLeave={(e) => {
                    const bg = e.currentTarget.querySelector(".gsap-stat-hover-bg");
                    if (bg) {
                      gsap.to(bg, { opacity: 0, rotateY: 90, scale: 0.92, duration: 0.35, ease: "power2.in", overwrite: "auto" });
                    }
                  }}
                  className="group relative overflow-hidden bg-[#E87817] border border-[#E87817] text-white rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between shadow-sm [perspective:900px] transition-colors duration-300"
                >
                  <div className="gsap-stat-hover-bg pointer-events-none absolute inset-0 bg-[#14171c] opacity-0" aria-hidden="true" />
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/50">
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                        FLOOR SPACE
                      </span>
                      <svg className="w-6 h-6 text-white/95 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 21h18" />
                        <path d="M5 21V7l8-4v18" />
                        <path d="M19 21V11l-6-4" />
                        <path d="M9 9v.01M9 13v.01M9 17v.01" />
                      </svg>
                    </div>
                    <div className="pt-2.5">
                      <div className="text-xl sm:text-2xl font-extrabold tracking-tight leading-none flex items-baseline gap-1">
                        <span className="gsap-count-year">{stat1Raw}</span>
                        <span className="text-xs sm:text-sm font-bold text-white group-hover:text-[#E87817] transition-colors duration-300">sq.ft.</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-white/85 group-hover:text-gray-300 mt-1 leading-snug transition-colors duration-300">Manufacturing Floor Space</p>
                    </div>
                  </div>
                </div>

                {/* 2. Experience */}
                <div
                  onMouseEnter={(e) => {
                    const bg = e.currentTarget.querySelector(".gsap-stat-hover-bg");
                    if (bg) {
                      gsap.fromTo(
                        bg,
                        { opacity: 0, rotateY: -90, scale: 0.92 },
                        { opacity: 1, rotateY: 0, scale: 1, duration: 0.45, ease: "power3.out", overwrite: "auto" }
                      );
                    }
                  }}
                  onMouseLeave={(e) => {
                    const bg = e.currentTarget.querySelector(".gsap-stat-hover-bg");
                    if (bg) {
                      gsap.to(bg, { opacity: 0, rotateY: 90, scale: 0.92, duration: 0.35, ease: "power2.in", overwrite: "auto" });
                    }
                  }}
                  className="group relative overflow-hidden bg-[#E87817] border border-[#E87817] text-white rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between shadow-sm [perspective:900px] transition-colors duration-300"
                >
                  <div className="gsap-stat-hover-bg pointer-events-none absolute inset-0 bg-[#14171c] opacity-0" aria-hidden="true" />
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/50">
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                        EXPERIENCE
                      </span>
                      <svg className="w-6 h-6 text-white/95 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z" />
                        <path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" />
                        <path d="M4 15v-3a6 6 0 0 1 6-6h0" />
                        <path d="M14 6h0a6 6 0 0 1 6 6v3" />
                      </svg>
                    </div>
                    <div className="pt-2.5">
                      <div className="text-xl sm:text-2xl font-extrabold tracking-tight leading-none">
                        <span className="gsap-count-exp">{stat2Raw}</span>
                        <span className="text-white group-hover:text-[#E87817] text-lg sm:text-xl align-top ml-0.5 transition-colors duration-300">+</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-white/85 group-hover:text-gray-300 mt-1 leading-snug transition-colors duration-300">Years of Excellence</p>
                    </div>
                  </div>
                </div>

                {/* 3. Major OEM Customers Served */}
                <div
                  onMouseEnter={(e) => {
                    const bg = e.currentTarget.querySelector(".gsap-stat-hover-bg");
                    if (bg) {
                      gsap.fromTo(
                        bg,
                        { opacity: 0, rotateY: -90, scale: 0.92 },
                        { opacity: 1, rotateY: 0, scale: 1, duration: 0.45, ease: "power3.out", overwrite: "auto" }
                      );
                    }
                  }}
                  onMouseLeave={(e) => {
                    const bg = e.currentTarget.querySelector(".gsap-stat-hover-bg");
                    if (bg) {
                      gsap.to(bg, { opacity: 0, rotateY: 90, scale: 0.92, duration: 0.35, ease: "power2.in", overwrite: "auto" });
                    }
                  }}
                  className="group relative overflow-hidden bg-[#E87817] border border-[#E87817] text-white rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between shadow-sm [perspective:900px] transition-colors duration-300"
                >
                  <div className="gsap-stat-hover-bg pointer-events-none absolute inset-0 bg-[#14171c] opacity-0" aria-hidden="true" />
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/50">
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                        OEM CUSTOMERS
                      </span>
                      <svg className="w-6 h-6 text-white/95 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                      </svg>
                    </div>
                    <div className="pt-2.5">
                      <div className="text-xl sm:text-2xl font-extrabold tracking-tight leading-none">
                        <span className="gsap-count-oem">{stat3Raw}</span>
                        <span className="text-white group-hover:text-[#E87817] text-lg sm:text-xl align-top ml-0.5 transition-colors duration-300">+</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-white/85 group-hover:text-gray-300 mt-1 leading-snug transition-colors duration-300">Major OEM Customers Served</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* 2. Our Vision, Mission & Core Values (Unified Section) */}
      {showPrinciples && (
      <section className="gsap-cv-section bg-[#f1f5f9] py-10 sm:py-13 text-[#1e242b] overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="gsap-cv-header flex items-center justify-center gap-2.5 mb-2">
              <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#E87817]">
                PRECI-MAC PRINCIPLES
              </span>
            </div>
            <h2 className="gsap-overview-left text-xl sm:text-2xl lg:text-[32px] xl:text-[36px] font-bold tracking-tight text-[#1e242b] leading-tight mb-5 sm:mb-6">
              Our Vision, Mission &amp; Core Values
            </h2>

          </div>


          {/* <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="gsap-cv-header inline-block text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#E87817] mb-2">
              PRECI-MAC PRINCIPLES
            </span>
            <h2 className="gsap-cv-header text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-tight text-[#1e242b] leading-tight mb-3">
              Our Core Values
            </h2>
            <p className="gsap-cv-header text-xs sm:text-sm lg:text-[15px] text-gray-600 leading-[1.75]">
              Our core values define our culture, guide our decisions and shape the way we conduct our business.
            </p>
          </div> */}

          <div className="gsap-cv-grid max-w-5xl mx-auto flex flex-wrap justify-center gap-6">
            {coreValues.map((item) => (
              <div
                key={item.title}
                onMouseEnter={(e) => {
                  const bg = e.currentTarget.querySelector(".gsap-cv-hover-bg");
                  if (bg) {
                    gsap.fromTo(
                      bg,
                      { opacity: 0, rotateY: -90, scale: 0.92 },
                      { opacity: 1, rotateY: 0, scale: 1, duration: 0.45, ease: "power3.out", overwrite: "auto" }
                    );
                  }
                }}
                onMouseLeave={(e) => {
                  const bg = e.currentTarget.querySelector(".gsap-cv-hover-bg");
                  if (bg) {
                    gsap.to(bg, {
                      opacity: 0,
                      rotateY: 90,
                      scale: 0.92,
                      duration: 0.35,
                      ease: "power2.in",
                      overwrite: "auto",
                    });
                  }
                }}
                className="gsap-cv-card group relative overflow-hidden w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-white rounded-2xl p-5 sm:p-7 border border-gray-200/80 shadow-[0_8px_28px_rgba(0,0,0,0.05)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.18)] transition-shadow duration-300 [perspective:900px] min-h-[260px] sm:min-h-[300px] lg:min-h-[340px] flex flex-col"
              >
                {/* GSAP Flip Dark Image Background */}
                <div
                  className="gsap-cv-hover-bg pointer-events-none absolute inset-0 bg-cover bg-center opacity-0"
                  style={{ backgroundImage: `url('${withBasePath("/images/flip.jpg")}')` }}
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-[#E87817] flex items-center justify-center">
                      {item.icon}
                    </div>
                    <span
                      className="font-mono text-4xl font-extrabold text-transparent select-none transition-colors duration-300"
                      style={{ WebkitTextStroke: "1.5px #E87817" }}
                    >
                      {item.number}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#1e242b] group-hover:text-white mb-2.5 transition-colors duration-300">
                    {item.title}
                  </h3>
                  {item.points ? (
                    <ul className="space-y-2 text-xs sm:text-sm lg:text-[15px] font-medium text-gray-700 group-hover:text-gray-200 transition-colors duration-300">
                      {item.points.map((pt, idx) => (
                        <li key={`${pt}-${idx}`} className="flex items-center gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E87817] shrink-0" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs sm:text-sm lg:text-[15px] text-gray-600 group-hover:text-gray-300 leading-[1.75] transition-colors duration-300">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* 4. Our Commitment to Quality */}
      {showQuality && (
      <section className="gsap-qual-section relative bg-white text-[#1e242b] py-12 sm:py-16 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className={`gsap-qual-left ${hasQualityImages ? "lg:col-span-6" : "lg:col-span-12"}`}>
            {qualityInfoTag && (
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#E87817]">
                  {qualityInfoTag}
                </span>
              </div>
            )}
            {qualityHeading && (
              <h2 className="gsap-overview-left text-xl sm:text-2xl lg:text-[32px] xl:text-[36px] font-bold tracking-tight text-[#1e242b] leading-tight mb-5 sm:mb-6">
                {qualityHeading}
              </h2>
            )}
            {qualityDescription && (
              <p className="text-xs sm:text-sm lg:text-[15px] text-gray-600 leading-[1.75] mb-5">
                {qualityDescription}
              </p>
            )}

            {qualityPoints.length > 0 && (
              <ul className="space-y-3.5 mb-6">
                {qualityPoints.map((point, idx) => (
                  <li key={`${point}-${idx}`} className="flex items-start gap-3">
                    <span className="mt-1 w-5 h-5 rounded-full bg-[#E87817] text-white flex items-center justify-center shrink-0">
                      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span className="text-xs sm:text-sm lg:text-[15px] font-medium text-[#1e242b] leading-[1.65]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {(qualityIsoTag || qualityIsoTitle) && (
              <div className="rounded-2xl border border-[#1e242b] p-5 flex items-center justify-between gap-4 bg-[#f8fafc]">
                <div>
                  {qualityIsoTag && (
                    <span className="block text-xs font-bold uppercase tracking-[0.15em] text-[#E87817]">
                      {qualityIsoTag}
                    </span>
                  )}
                  {qualityIsoTitle && (
                    <span className="text-sm font-semibold text-[#1e242b]">
                      {qualityIsoTitle}
                    </span>
                  )}
                </div>
                <span className="w-10 h-10 rounded-full bg-[#E87817]/10 text-[#E87817] flex items-center justify-center shrink-0 font-bold text-xs">
                  ISO
                </span>
              </div>
            )}
          </div>

          {/* Right Column: Overlapping Circular / Pill Image Collage */}
          {hasQualityImages && (
            <div className="gsap-qual-right lg:col-span-6 relative flex items-center justify-center min-h-[280px] sm:min-h-[380px] lg:min-h-[420px]">
              <div className="relative w-full max-w-[480px] h-[280px] sm:h-[380px] lg:h-[420px]">
                {/* Main Tall Oval Image */}
                {qualityMainImage && (
                  <div className="gsap-qual-img absolute left-0 top-4 bottom-4 w-[62%] rounded-full overflow-hidden border-4 border-white shadow-xl">
                    <img
                      src={qualityMainImage}
                      alt={qualityHeading || "Our Commitment to Quality"}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                {/* Top-Right Circle */}
                {qualityTopImage && (
                  <div className="gsap-qual-img gsap-qual-float-1 absolute right-0 top-0 w-[44%] aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg">
                    <img
                      src={qualityTopImage}
                      alt="Precision Machining"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                {/* Bottom-Right Circle */}
                {qualityBottomImage && (
                  <div className="gsap-qual-img gsap-qual-float-2 absolute right-2 bottom-0 w-[42%] aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg">
                    <img
                      src={qualityBottomImage}
                      alt="Quality Inspection"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
      )}

      {/* 5. Facilities — Infrastructure Currently Installed */}
      {showFacilities && (
      <section className="gsap-fac-section relative bg-[#f8fafc] py-8 sm:py-10 lg:py-12 text-[#0f2942] overflow-hidden border-t border-gray-200/70">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-7">
          {/* Top Split Header + Curved Factory Image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="gsap-fac-item lg:col-span-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-7 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#E87817]">
                  {facInfoTag}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-[30px] font-extrabold tracking-tight text-[#0f2942] leading-[1.2] mb-2.5">
                {facHeading}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-[1.65]">
                {facDescription}
              </p>
            </div>

            <div className="gsap-fac-item lg:col-span-7">
              <div className="relative flex items-stretch">
                {/* Orange Curved Left Accent */}
                <div
                  className="w-full h-[160px] sm:h-[190px] lg:h-[210px] rounded-l-[110px] rounded-r-2xl bg-[#E87817] pl-2.5 sm:pl-3 overflow-hidden shadow-[0_10px_28px_rgba(15,41,66,0.12)]"
                >
                  <div className="w-full h-full rounded-l-[100px] rounded-r-xl overflow-hidden bg-[#14171c]">
                    <img
                      src={facImage || overviewImage || withBasePath("/images/about.png")}
                      alt={facHeading}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Row: 3 Floor Space Cards */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-stretch">
            {/* Unit - I */}
            <div className="gsap-fac-item md:col-span-4 bg-white rounded-xl border border-gray-200/80 shadow-[0_4px_16px_rgba(15,41,66,0.05)] p-3.5 sm:p-4 flex items-center gap-3.5">
              <div className="shrink-0 text-[#E87817]">
                <svg className="w-10 h-10 sm:w-11 sm:h-11" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 54V28l16-8v8l16-8v8l16-8v34H8Z" />
                  <path d="M16 38h6v6h-6zM28 38h6v6h-6zM40 38h6v6h-6zM20 48h8v6h-8zM38 48h8v6h-8z" />
                  <path d="M46 18V10h6v10" />
                </svg>
              </div>
              <span className="w-px h-11 bg-gray-200 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#0f2942] leading-tight">
                  {facUnit1Title}
                </p>
                <p className="text-2xl sm:text-[26px] font-extrabold text-[#E87817] leading-tight tracking-tight">
                  {facUnit1Area}
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-gray-500">
                  {facUnit1Label}
                </p>
              </div>
            </div>

            {/* Unit - II */}
            <div className="gsap-fac-item md:col-span-4 bg-white rounded-xl border border-gray-200/80 shadow-[0_4px_16px_rgba(15,41,66,0.05)] p-3.5 sm:p-4 flex items-center gap-3.5">
              <div className="shrink-0 text-[#E87817]">
                <svg className="w-10 h-10 sm:w-11 sm:h-11" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 54V28l16-8v8l16-8v8l16-8v34H8Z" />
                  <path d="M16 38h6v6h-6zM28 38h6v6h-6zM40 38h6v6h-6zM20 48h8v6h-8zM38 48h8v6h-8z" />
                  <path d="M46 18V10h6v10" />
                </svg>
              </div>
              <span className="w-px h-11 bg-gray-200 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#0f2942] leading-tight">
                  {facUnit2Title}
                </p>
                <p className="text-2xl sm:text-[26px] font-extrabold text-[#E87817] leading-tight tracking-tight">
                  {facUnit2Area}
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-gray-500">
                  {facUnit2Label}
                </p>
              </div>
            </div>

            {/* Total Area Highlight Card */}
            <div className="gsap-fac-item md:col-span-4 relative overflow-hidden bg-[#0f2942] text-white rounded-xl shadow-[0_8px_22px_rgba(15,41,66,0.18)] p-3.5 sm:p-4 flex items-center gap-3.5">
              {/* Bottom-Right Orange Corner Accent */}
              <span
                className="pointer-events-none absolute -bottom-1 -right-1 w-14 h-14 bg-[#E87817]"
                style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
                aria-hidden="true"
              />
              <div className="relative z-10 shrink-0 text-white">
                <svg className="w-10 h-10 sm:w-11 sm:h-11" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 54V28l16-8v8l16-8v8l16-8v34H8Z" />
                  <path d="M16 38h6v6h-6zM28 38h6v6h-6zM40 38h6v6h-6zM20 48h8v6h-8zM38 48h8v6h-8z" />
                  <path d="M46 18V10h6v10" />
                </svg>
              </div>
              <div className="relative z-10 min-w-0">
                <p className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-white/90">
                  {facTotalTitle}
                </p>
                <p className="text-2xl sm:text-[26px] font-extrabold text-white leading-tight tracking-tight">
                  {facTotalArea}
                </p>
                <p className="text-[10.5px] text-white/80 leading-snug pr-3">
                  {facTotalDesc}
                </p>
              </div>
            </div>
          </div>

          {/* Manufacturing Capabilities Divider Heading */}
          <div className="space-y-4 pt-1">
            <div className="gsap-fac-item flex items-center justify-center gap-3">
              <span className="h-[1.5px] w-8 sm:w-14 bg-[#E87817]/70" aria-hidden="true" />
              <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#E87817] text-center">
                {facCapHeading}
              </h3>
              <span className="h-[1.5px] w-8 sm:w-14 bg-[#E87817]/70" aria-hidden="true" />
            </div>

            {/* 6 Machine Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                {
                  count: savedMachines[0]?.count ?? "20",
                  title: savedMachines[0]?.title ?? "CNC Turning Centres",
                  icon: (
                    <svg className="w-9 h-9" viewBox="0 0 64 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="6" y="34" width="52" height="8" rx="1.5" />
                      <path d="M12 34V18h14v16" />
                      <circle cx="19" cy="24" r="3" />
                      <path d="M26 22h10v6H26z" />
                      <path d="M36 25h10M46 18v16M46 22h6v6h-6" />
                    </svg>
                  ),
                },
                {
                  count: savedMachines[1]?.count ?? "8",
                  title: savedMachines[1]?.title ?? "Vertical Machining Centres",
                  icon: (
                    <svg className="w-9 h-9" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="14" y="50" width="36" height="6" rx="1.5" />
                      <rect x="24" y="10" width="16" height="40" rx="2" />
                      <rect x="18" y="18" width="28" height="10" rx="1.5" />
                      <path d="M32 28v10M20 42h24" />
                    </svg>
                  ),
                },
                {
                  count: savedMachines[2]?.count ?? "12",
                  title: savedMachines[2]?.title ?? "Milling Machines",
                  icon: (
                    <svg className="w-9 h-9" viewBox="0 0 64 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="8" y="36" width="48" height="6" rx="1.5" />
                      <path d="M16 36V12h12v24" />
                      <path d="M28 18h20v6H28z" />
                      <path d="M40 24v8M26 30h24" />
                    </svg>
                  ),
                },
                {
                  count: savedMachines[3]?.count ?? "13",
                  title:
                    savedMachines[3]?.title ??
                    "6- Surface Grinders, 4-Centerless grinding, 3- Cylindrical grinding",
                  icon: (
                    <svg className="w-9 h-9" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="32" cy="28" r="14" />
                      <circle cx="32" cy="28" r="5" />
                      <rect x="10" y="46" width="44" height="6" rx="1.5" />
                    </svg>
                  ),
                },
                {
                  count: savedMachines[4]?.count ?? "12",
                  title: savedMachines[4]?.title ?? "Drilling / Multi-head Units",
                  icon: (
                    <svg className="w-9 h-9" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="18" y="48" width="28" height="8" rx="1.5" />
                      <path d="M32 48V18" />
                      <rect x="20" y="10" width="24" height="10" rx="2" />
                      <path d="M26 20v12M38 20v12M20 36h24" />
                    </svg>
                  ),
                },
                {
                  count: savedMachines[5]?.count ?? "2",
                  title: savedMachines[5]?.title ?? "Lapping Machines",
                  icon: (
                    <svg className="w-9 h-9" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="14" y="34" width="36" height="20" rx="2" />
                      <rect x="18" y="24" width="28" height="10" rx="1.5" />
                      <path d="M26 14h12v10H26z" />
                      <path d="M22 44h20" />
                    </svg>
                  ),
                },
              ].map((machine, idx) => (
                <div
                  key={`${machine.title}-${idx}`}
                  className="gsap-fac-item group bg-white rounded-xl border border-gray-200/80 shadow-[0_4px_16px_rgba(15,41,66,0.05)] hover:border-[#E87817]/50 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(15,41,66,0.09)] transition-all duration-300 p-3.5 flex items-center gap-3"
                >
                  <div className="shrink-0 text-[#0f2942] group-hover:text-[#E87817] transition-colors duration-300">
                    {machine.icon}
                  </div>
                  <span className="w-px h-10 bg-[#E87817]/40 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xl sm:text-2xl font-extrabold text-[#E87817] leading-none tracking-tight">
                      {machine.count}
                    </p>
                    <p className="text-xs font-semibold text-[#0f2942] leading-snug mt-1">
                      {machine.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Tagline */}
          <div className="gsap-fac-item flex items-center justify-center gap-3 pt-1">
            <span className="hidden sm:block h-[1.5px] flex-1 max-w-[100px] bg-[#E87817]" aria-hidden="true" />
            <p className="text-center text-xs sm:text-sm font-bold italic text-[#0f2942]">
              {facTagline}
            </p>
            <span className="hidden sm:block h-[1.5px] flex-1 max-w-[100px] bg-[#E87817]" aria-hidden="true" />
          </div>
        </div>
      </section>
      )}


    </div>
  );
}
