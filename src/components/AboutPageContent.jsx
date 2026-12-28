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
    description:
      "To be a leading engineering enterprise driven by technology, continuous improvement, environmental responsibility, and product quality.",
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
    description:
      "To create lasting value through quality-driven engineering solutions, strong partnerships, employee well-being, and community support.",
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
    points: ["Integrity", "Innovation", "Excellence", "Accountability", "Passion"],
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

export default function AboutPageContent() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gsap-overview-left", {
        x: -36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-overview-section",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".gsap-overview-right", {
        x: 36,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-overview-section",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      const countYear = { val: 1 };
      gsap.to(countYear, {
        val: 2001,
        duration: 1.6,
        ease: "power2.out",
        onUpdate: () => {
          const el = document.querySelector(".gsap-count-year");
          if (el) el.textContent = Math.floor(countYear.val).toString();
        },
      });

      const countExp = { val: 1 };
      gsap.to(countExp, {
        val: 25,
        duration: 1.4,
        ease: "power2.out",
        onUpdate: () => {
          const el = document.querySelector(".gsap-count-exp");
          if (el) el.textContent = Math.floor(countExp.val).toString();
        },
      });

      gsap.from(".gsap-vm-card", {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.15,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-vm-section",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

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

      gsap.from(".gsap-wc-header", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-wc-section",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".gsap-wc-card", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-wc-grid",
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full overflow-x-hidden">
      {/* 1. Company Overview (Reference Split Layout) */}
      <section className="gsap-overview-section bg-white pt-10 sm:pt-12 pb-12 sm:pb-16 text-[#1e242b] overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gsap-overview-left flex items-center gap-2.5 mb-2">
            <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#E87817]">
              PRECI-MAC ENGINEERING ENTERPRISES
            </span>
          </div>
          <h2 className="gsap-overview-left text-xl sm:text-2xl lg:text-[32px] xl:text-[36px] font-bold tracking-tight text-[#1e242b] leading-tight mb-5 sm:mb-6">
            Engineering Precision. Delivering Quality. Building Trust.
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Tall Image */}
            <div className="gsap-overview-left lg:col-span-5">
              <div className="relative h-[280px] sm:h-[380px] lg:h-full rounded-2xl overflow-hidden shadow-[0_14px_36px_rgba(0,0,0,0.08)]">
                <img
                  src={withBasePath("/images/about.png")}
                  alt="PRECI-MAC Engineering Enterprises"
                  loading="lazy"
                  className="w-full h-full lg:absolute lg:inset-0 object-cover"
                />
              </div>
            </div>

            {/* Right Vision, Mission & 2 Dark Stat Cards */}
            <div className="gsap-overview-right lg:col-span-7 flex flex-col gap-4">
              <div className="space-y-4 text-xs sm:text-sm lg:text-[15px] text-gray-600 leading-[1.75]">
                <p>
                  Established in 2001, PRECI-MAC ENGINEERING ENTERPRISES is a Bengaluru-based engineering enterprise specialising in the manufacture and supply of precision-machined components. With a strong foundation in engineering and manufacturing, we are committed to delivering quality products that meet customer specifications and industry requirements.
                </p>
                <p>
                  Over the years, we have developed our capabilities in precision machining and the supply of a wide range of engineering components, including hydraulic gear pump end covers, castings, forgings and components made from various ferrous and non-ferrous materials.
                </p>
                <p>
                  Our approach combines quality assurance, technical expertise, cost competitiveness and dependable delivery. We work closely with our customers to understand their requirements and provide products that meet their expectations in terms of quality, consistency and performance.
                </p>
                <p>
                  With a commitment to continuous improvement and customer satisfaction, PRECI-MAC continues to strengthen its position as a dependable engineering partner.
                </p>
              </div>

              {/* 2 Dark Stat Cards with GSAP Count-Up */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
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
                  className="group relative overflow-hidden bg-[#E87817] border border-[#E87817] text-white rounded-4xl p-5 flex flex-col justify-between min-h-[145px] shadow-sm [perspective:900px] transition-colors duration-300"
                >
                  <div className="gsap-stat-hover-bg pointer-events-none absolute inset-0 bg-[#14171c] opacity-0" aria-hidden="true" />
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                      ESTABLISHED
                    </span>
                    <div className="flex items-end justify-end border-b border-white/70 my-4">
                      <svg className="w-12 h-12 text-white translate-y-[4px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 21h18" />
                        <path d="M5 21V7l8-4v18" />
                        <path d="M19 21V11l-6-4" />
                        <path d="M9 9v.01M9 13v.01M9 17v.01" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-none">
                        <span className="gsap-count-year">2001</span>
                      </div>
                      <p className="text-xs sm:text-sm text-white/85 group-hover:text-gray-300 mt-2 transition-colors duration-300">Bengaluru, India</p>
                    </div>
                  </div>
                </div>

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
                  className="group relative overflow-hidden bg-[#E87817] border border-[#E87817] text-white rounded-4xl p-5 flex flex-col justify-between min-h-[145px] shadow-sm [perspective:900px] transition-colors duration-300"
                >
                  <div className="gsap-stat-hover-bg pointer-events-none absolute inset-0 bg-[#14171c] opacity-0" aria-hidden="true" />
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                      EXPERIENCE
                    </span>
                    <div className="flex items-end justify-end border-b border-white/70 my-4">
                      <svg className="w-16 h-16 text-white translate-y-[11px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z" />
                        <path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" />
                        <path d="M4 15v-3a6 6 0 0 1 6-6h0" />
                        <path d="M14 6h0a6 6 0 0 1 6 6v3" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-none">
                        <span className="gsap-count-exp">25</span>
                        <span className="text-[#14171c] group-hover:text-[#E87817] text-2xl sm:text-3xl align-top ml-0.5 transition-colors duration-300">+</span>
                      </div>
                      <p className="text-xs sm:text-sm text-white/85 group-hover:text-gray-300 mt-2 transition-colors duration-300">Years of Excellence</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Vision, Mission & Core Values (Unified Section) */}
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
            {CORE_VALUES.map((item) => (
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
                      {item.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5">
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

      {/* 4. Our Commitment to Quality */}
      <section className="gsap-qual-section relative bg-white text-[#1e242b] py-12 sm:py-16 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="gsap-qual-left lg:col-span-6">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#E87817]">
                QUALITY STANDARDS
              </span>
            </div>
            <h2 className="gsap-overview-left text-xl sm:text-2xl lg:text-[32px] xl:text-[36px] font-bold tracking-tight text-[#1e242b] leading-tight mb-5 sm:mb-6">
              Our Commitment to Quality
            </h2>
            <p className="text-xs sm:text-sm lg:text-[15px] text-gray-600 leading-[1.75] mb-5">
              Quality is an integral part of everything we do. We understand that precision, consistency and reliability are essential in engineering components, where product quality directly influences the performance of the final application.
            </p>

            <ul className="space-y-3.5 mb-6">
              <li className="flex items-start gap-3">
                <span className="mt-1 w-5 h-5 rounded-full bg-[#E87817] text-white flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span className="text-xs sm:text-sm lg:text-[15px] font-medium text-[#1e242b] leading-[1.65]">
                  Our ISO 9001:2015 certified quality management system reflects our commitment to maintaining quality standards and continuously improving our processes.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 w-5 h-5 rounded-full bg-[#E87817] text-white flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span className="text-xs sm:text-sm lg:text-[15px] font-medium text-[#1e242b] leading-[1.65]">
                  We focus on meeting customer specifications, maintaining product consistency and ensuring customer satisfaction at every stage of our operations.
                </span>
              </li>
            </ul>

            <div className="rounded-2xl border border-[#1e242b] p-5 flex items-center justify-between gap-4 bg-[#f8fafc]">
              <div>
                <span className="block text-xs font-bold uppercase tracking-[0.15em] text-[#E87817]">
                  ISO 9001:2015
                </span>
                <span className="text-sm font-semibold text-[#1e242b]">
                  Certified Quality Management System
                </span>
              </div>
              <span className="w-10 h-10 rounded-full bg-[#E87817]/10 text-[#E87817] flex items-center justify-center shrink-0 font-bold text-xs">
                ISO
              </span>
            </div>
          </div>

          {/* Right Column: Overlapping Circular / Pill Image Collage */}
          <div className="gsap-qual-right lg:col-span-6 relative flex items-center justify-center min-h-[280px] sm:min-h-[380px] lg:min-h-[420px]">
            <div className="relative w-full max-w-[480px] h-[280px] sm:h-[380px] lg:h-[420px]">
              {/* Main Tall Oval Image */}
              <div className="gsap-qual-img absolute left-0 top-4 bottom-4 w-[62%] rounded-full overflow-hidden border-4 border-white shadow-xl">
                <img
                  src={withBasePath("/images/about-last.jpg")}
                  alt="Our Commitment to Quality - PRECI-MAC Engineering Enterprises"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Top-Right Circle */}
              <div className="gsap-qual-img gsap-qual-float-1 absolute right-0 top-0 w-[44%] aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg">
                <img
                  src={withBasePath("/images/c1.jpg")}
                  alt="Precision Machining"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Bottom-Right Circle */}
              <div className="gsap-qual-img gsap-qual-float-2 absolute right-2 bottom-0 w-[42%] aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg">
                <img
                  src={withBasePath("/images/c2.jpg")}
                  alt="Quality Inspection"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
}
