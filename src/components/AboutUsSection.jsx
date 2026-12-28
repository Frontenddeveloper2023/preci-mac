"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { withBasePath } from "@/lib/basePath";

gsap.registerPlugin(ScrollTrigger);

export default function AboutUsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gsap-about-line", {
        scaleY: 0,
        transformOrigin: "top center",
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play reverse play reverse",
        },
      });

      gsap.fromTo(
        ".gsap-about-word",
        {
          y: 22,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.018,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".gsap-about-paragraphs",
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      gsap.fromTo(
        ".gsap-about-left",
        {
          y: 28,
          opacity: 0,
          clipPath: "inset(0 0 100% 0)",
        },
        {
          y: 0,
          opacity: 1,
          clipPath: "inset(0 0 0% 0)",
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      gsap.from(".gsap-about-card-left", {
        x: -45,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gsap-about-cards",
          start: "top 88%",
          end: "bottom 12%",
          toggleActions: "play reverse play reverse",
        },
      });

      gsap.from(".gsap-about-card-right", {
        x: 45,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gsap-about-cards",
          start: "top 88%",
          end: "bottom 12%",
          toggleActions: "play reverse play reverse",
        },
      });

      gsap.from(".gsap-about-circle", {
        y: 40,
        scale: 0.85,
        rotation: -6,
        opacity: 0,
        duration: 0.9,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: ".gsap-about-visual",
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play reverse play reverse",
        },
      });

      gsap.fromTo(
        ".gsap-about-poly",
        { x: 36, y: 36 },
        {
          x: 0,
          y: -12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "bottom 25%",
            scrub: 0.8,
          },
        }
      );
      gsap.fromTo(
        ".gsap-about-badge-char",
        { y: -3 },
        {
          y: 3,
          duration: 0.9,
          stagger: { each: 0.06, from: "start", repeat: -1, yoyo: true },
          ease: "sine.inOut",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about-us"
      className="relative z-30 overflow-hidden"
    >
      {/* White Content Section */}
      <div className="bg-white pt-10 sm:pt-14 lg:pt-16 pb-0">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-x-4 lg:gap-y-2 items-start">
          {/* 1. Text Block (Mobile: 1st, Desktop: Top-Left) */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 order-1 flex gap-4 sm:gap-7 items-start">
            {/* Vertical ABOUT Label */}
            <div
              className="gsap-about-left hidden sm:flex flex-col items-center shrink-0 pt-1.5 select-none"
              aria-hidden="true"
            >
              <span className="text-[11px] font-semibold tracking-[0.24em] text-[#e86a00] uppercase [writing-mode:vertical-rl] rotate-180">
                ABOUT
              </span>
              <span className="gsap-about-line w-[1.5px] h-20 bg-[#e86a00] mt-3" />
              <span className="w-2 h-2 rounded-full bg-[#e86a00] -mt-0.5" />
            </div>

            <div className="gsap-about-paragraphs flex-1">
              {/* Heading Block */}
              <div
                className="gsap-about-left mb-5 sm:mb-6 cursor-default"
                onMouseEnter={() => {
                  gsap.fromTo(
                    ".gsap-about-wave-char",
                    { y: 0 },
                    {
                      y: -8,
                      duration: 0.26,
                      stagger: { each: 0.02, from: "start" },
                      yoyo: true,
                      repeat: 1,
                      ease: "sine.inOut",
                      overwrite: "auto",
                    }
                  );
                }}
              >
                <span className="inline-block text-[10.5px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#e86a00] mb-3">
                  PRECI-MAC ENGINEERING ENTERPRISES
                </span>
                <h2 className="text-[#1e242b] text-2xl sm:text-3xl lg:text-[38px] 2xl:text-[42px] font-bold tracking-tight leading-tight">
                  <span className="inline-block mr-2">
                    {"Engineering Precision".split("").map((char, i) => (
                      <span key={`a1-${i}`} className="gsap-about-wave-char inline-block">
                        {char === " " ? "\u00A0" : char}
                      </span>
                    ))}
                  </span>
                  <span className="inline-block">
                    {"Delivering Quality".split("").map((char, i) => (
                      <span key={`a2-${i}`} className="gsap-about-wave-char inline-block">
                        {char === " " ? "\u00A0" : char}
                      </span>
                    ))}
                  </span>
                  <span className="block text-[#e86a00] text-xl sm:text-2xl lg:text-[30px] 2xl:text-[34px]">
                    {"Building Trust".split("").map((char, i) => (
                      <span key={`a3-${i}`} className="gsap-about-wave-char inline-block">
                        {char === " " ? "\u00A0" : char}
                      </span>
                    ))}
                  </span>
                </h2>
              </div>

              {/* Paragraph 1 */}
              <p className="text-gray-600 text-xs sm:text-sm lg:text-[15px] leading-[1.75] mb-4">
                {"Established in 2001, PRECI-MAC ENGINEERING ENTERPRISES is a Bengaluru-based engineering enterprise specializing in the manufacture and supply of precision-machined components. With a strong foundation in engineering and manufacturing, we are committed to delivering quality products that meet customer specifications and industry requirements."
                  .split(" ")
                  .map((word, idx) => {
                    const isBold =
                      word === "2001," ||
                      word === "PRECI-MAC" ||
                      word === "ENGINEERING" ||
                      word === "ENTERPRISES";
                    return (
                      <span
                        key={`p1-${idx}`}
                        className={`gsap-about-word inline-block mr-1.5 ${isBold ? "text-[#1e242b] font-semibold" : ""
                          }`}
                      >
                        {word}
                      </span>
                    );
                  })}
              </p>

              {/* Paragraph 2 */}
              <p className="text-gray-600 text-xs sm:text-sm lg:text-[15px] leading-[1.75]">
                {"Over the years, we have developed our capabilities in precision machining and the supply of a wide range of engineering components, including hydraulic gear pump end covers, castings, forgings, and components made from various ferrous and non-ferrous materials."
                  .split(" ")
                  .map((word, idx) => (
                    <span key={`p2-${idx}`} className="gsap-about-word inline-block mr-1.5">
                      {word}
                    </span>
                  ))}
              </p>
            </div>
          </div>

          {/* 3. Two Key Highlights + Button (Mobile: 3rd, Desktop: Bottom-Left) */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2 order-3 sm:pl-10 lg:pl-12">
            {/* Two Key Highlights */}
            <div className="gsap-about-cards grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 items-stretch">
              <div className="gsap-about-card-left h-full bg-white p-5 rounded-xl border border-gray-200 shadow-[0_6px_24px_rgba(0,0,0,0.05)] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.09)] hover:border-[#e86a00]/40 transition-colors transition-shadow duration-300 flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#e86a00]/10 text-[#e86a00] flex items-center justify-center shrink-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M9 18h6" />
                    <path d="M10 22h4" />
                    <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm sm:text-[15px] font-bold text-[#1e242b] leading-snug mb-1">
                    Quality &amp; Technical Expertise
                  </h3>
                  <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                    Delivering precision-engineered solutions tailored to exacting customer
                    tolerances.
                  </p>
                </div>
              </div>

              <div className="gsap-about-card-right h-full bg-white p-5 rounded-xl border border-gray-200 shadow-[0_6px_24px_rgba(0,0,0,0.05)] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.09)] hover:border-[#e86a00]/40 transition-colors transition-shadow duration-300 flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#e86a00]/10 text-[#e86a00] flex items-center justify-center shrink-0">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm sm:text-[15px] font-bold text-[#1e242b] leading-snug mb-1">
                    Dependable Execution
                  </h3>
                  <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                    Cost competitiveness and reliable delivery schedules with rigorous inspection
                    standards.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Right Column (Desktop) / Middle (Mobile): Right-Side Image + Centered Flipping Logo */}
          <div className="gsap-about-visual lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 lg:self-end lg:-translate-y-[10%] order-2 relative flex flex-col items-center justify-start lg:justify-end min-h-[300px] sm:min-h-[480px] lg:min-h-[520px] pt-0 pb-4 lg:pb-0">
            <div className="gsap-about-poly absolute right-0 bottom-0 sm:right-[-10px] sm:bottom-[-15px] w-[210px] h-[200px] sm:w-[340px] sm:h-[320px] lg:w-[380px] lg:h-[360px] z-[1] pointer-events-none">
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 526 501"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
                className="w-full h-full"
                aria-hidden="true"
              >
                <path
                  d="M525.677 500.438L133.137 500.438L-0.000198647 355.585L426.926 -4.31704e-06L525.677 140.452L525.677 500.438Z"
                  fill="#DB7821"
                />
              </svg>
            </div>
            <div className="gsap-about-circle relative z-[2] w-[270px] h-[270px] sm:w-[420px] sm:h-[420px] lg:w-[520px] lg:h-[520px] max-w-full flex items-center justify-center rounded-full">
              <img
                src={withBasePath("/images/about-right-side-img.png")}
                alt="Preci-Mac Engineering Precision Machining"
                loading="lazy"
                className="w-full h-full object-cover block max-w-full rounded-full transition-transform duration-[0.4s] ease-[cubic-bezier(0.165,0.84,0.44,1)]"
              />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90px] h-[90px] sm:w-[120px] sm:h-[120px] bg-[#1e242b] shadow-[0_10px_35px_rgba(0,0,0,0.45)] flex items-center justify-center z-[5] rounded-full border-[5px] border-solid border-white">
                <div className="relative w-full h-full flex items-center justify-center rounded-full">
                  <div className="w-[58px] h-[58px] sm:w-[78px] sm:h-[78px] flex items-center justify-center overflow-hidden shadow-[0_0_20px_rgba(232,120,23,0.45)] z-[6] transition-transform duration-300 rounded-full border-[2.5px] border-solid border-[#e87817] hover:scale-105 [perspective:600px]">
                    <img
                      src={withBasePath("/preci-logo.png")}
                      alt="Preci-Mac Rotating Logo"
                      className="w-full h-full object-contain block max-w-full rounded-full animate-[logoFlip_5s_linear_infinite]"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="gsap-about-badge relative z-[2] mt-5 sm:mt-6 w-full max-w-[380px] flex items-center justify-center gap-3">
              <span className="h-[2px] flex-1 bg-gradient-to-r from-transparent to-[#E87817]" aria-hidden="true" />
              <p className="px-4 py-1.5 rounded-full bg-[#1e242b] text-white text-xs sm:text-sm font-semibold tracking-[0.16em]  shadow-md border border-[#E87817]/40 whitespace-nowrap">
                {"Precision & Quality".split("").map((char, i) => (
                  <span key={`pq-${i}`} className="gsap-about-badge-char inline-block">
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </p>
              <span className="h-[2px] flex-1 bg-gradient-to-l from-transparent to-[#E87817]" aria-hidden="true" />
            </div>
          </div>

          {/* MORE ABOUT US Button (Full-Width Centered) */}
          <div className="lg:col-span-12 order-4 mt-6 sm:mt-8 pb-0 mb-0 lg:-mb-6 relative z-10 flex justify-center">
            <Link
              href="/about"
              className="group relative overflow-hidden inline-flex items-center bg-transparent border border-[#E87817] text-[#E87817] hover:text-white text-xs sm:text-sm font-semibold tracking-wider px-8 py-3.5 rounded-full hover:-translate-y-0.5 transition-colors duration-300"
            >
              <span
                className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-[140%] aspect-square rounded-full bg-[#E87817] scale-0 group-hover:scale-125 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
                aria-hidden="true"
              />
              <span className="relative z-10 inline-flex items-center gap-2.5">
                <span>Know More</span>
                <svg
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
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
      </div>

      {/* Bottom Smooth Arch Curve */}
      <div className="w-full overflow-hidden leading-none bg-transparent">
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-16 lg:h-20 block -mt-px"
          aria-hidden="true"
        >
          <path d="M0,0 Q720,80 1440,0 L1440,0 L0,0 Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}
