"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { withBasePath } from "@/lib/basePath";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSlider({ data }) {
  const infoTag = data?.infoTag || "Precision Engineering Since 2001 • Bengaluru";
  const header1 = data?.header1 || "PRECISION MACHINING & ADVANCED";
  const header2 = data?.header2 || "ENGINEERING SOLUTIONS";
  const description =
    data?.description ||
    "Specializing in high-precision machined components, hydraulic gear pump end covers, and metallurgy conforming to global DIN, ASTM & JIS standards.";

  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const helloPathRef = useRef(null);
  const helloWrapRef = useRef(null);
  const scrollSubRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".gsap-hero-badge", {
        y: 16,
        opacity: 0,
        duration: 0.55,
      })
        .from(
          ".gsap-wave-char",
          {
            y: 40,
            opacity: 0,
            rotationX: -75,
            duration: 0.7,
            stagger: {
              amount: 0.55,
              from: "start",
            },
            ease: "back.out(1.4)",
          },
          0.1
        )
        .from(
          ".gsap-hero-btn",
          {
            y: 24,
            scale: 0.85,
            opacity: 0,
            duration: 0.65,
            ease: "back.out(1.7)",
            clearProps: "transform",
          },
          0.25
        );

      gsap.to(".gsap-hero-btn", {
        boxShadow: "0 0 28px rgba(255, 255, 255, 0.45)",
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1,
      });

      /*
      // Scroll-driven Zoom-Out + "hello" letter-by-letter draw + Subtitle reveal
      if (helloPathRef.current) {
        const pathLength = helloPathRef.current.getTotalLength();
        gsap.set(helloPathRef.current, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        });
      }

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=3000",
          pin: true,
          scrub: 1,
        },
      });

      // Stage 1: Zoom out hero card smoothly
      scrollTl
        .to(
          stageRef.current,
          {
            scale: 0.42,
            borderRadius: "28px",
            opacity: 0.45,
            duration: 1,
            ease: "power2.inOut",
          },
          0
        )
        .to(
          ".gsap-hero-initial",
          {
            opacity: 0,
            y: -20,
            duration: 0.5,
            ease: "power2.out",
          },
          0
        );

      // Stage 2: Draw "hello" letter by letter
      if (helloPathRef.current) {
        scrollTl
          .set(helloWrapRef.current, { opacity: 1 }, 0.65)
          .to(
            helloPathRef.current,
            {
              strokeDashoffset: 0,
              duration: 1.4,
              ease: "none",
            },
            0.65
          );
      }

      // Stage 3: Lift/fade "hello" slightly and reveal subtitle underneath
      scrollTl
        .to(
          helloWrapRef.current,
          {
            y: -45,
            opacity: 0.35,
            duration: 0.8,
            ease: "power2.out",
          },
          2.1
        )
        .fromTo(
          scrollSubRef.current,
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
          2.2
        );
      */
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative z-10 w-full min-h-screen flex items-center justify-center overflow-hidden bg-[#0c0e12]"
    >
      {/* Zoom-out Hero Stage (Video + Initial Title + CTA) */}
      <div
        ref={stageRef}
        className="relative w-full h-full min-h-screen flex items-center justify-center overflow-hidden bg-black origin-center"
      >
        {/* Background Video with Subtle Contrast Gradient */}
        <div className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
          <video
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            width={1920}
            height={1080}
          >
            <source src={withBasePath("/video/hero.mp4")} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/65" />
        </div>

        {/* Centered Initial Hero Content */}
        <div className="gsap-hero-initial relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 sm:pt-20 sm:pb-12 lg:pt-24 lg:pb-14 flex flex-col items-center text-center">
          <div className="max-w-4xl lg:max-w-5xl flex flex-col items-center">
            <span className="gsap-hero-badge inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-[#1e242b]/80 text-white text-[10px] sm:text-xs font-medium tracking-[0.06em] sm:tracking-[0.14em] uppercase shadow-sm mb-3 sm:mb-5 min-h-[24px] sm:min-h-[30px]">
              <svg
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#f97316] shrink-0"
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
              {infoTag}
            </span>

            <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-[42px] xl:text-[46px] font-bold uppercase tracking-tight leading-[1.15] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.85)] mb-3 sm:mb-5 lg:mb-6">
              <span className="gsap-hero-line block lg:whitespace-nowrap">
                {header1.split("").map((char, idx) => (
                  <span
                    key={`l1-${idx}`}
                    className="gsap-wave-char inline-block"
                    style={{ transformOrigin: "50% 80%" }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </span>
              <span className="gsap-hero-line block text-[#E87817]">
                {header2.split("").map((char, idx) => (
                  <span
                    key={`l2-${idx}`}
                    className="gsap-wave-char inline-block"
                    style={{ transformOrigin: "50% 80%" }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </span>
            </h1>

            <p className="gsap-hero-sub capitalize text-xs sm:text-sm md:text-[15px] lg:text-base text-gray-200 font-normal max-w-2xl lg:max-w-3xl leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] mb-5 sm:mb-7">
              {description}
            </p>

            <div className="flex items-center justify-center">
              <Link
                href="/our-product"
                className="gsap-hero-btn group relative overflow-hidden inline-flex items-center bg-white/15 backdrop-blur-md border border-white/40 hover:border-white text-white hover:text-[#111418] text-xs sm:text-sm font-semibold px-6 sm:px-7 py-2.5 sm:py-3 rounded-full shadow-[0_0_16px_rgba(255,255,255,0.2)] hover:-translate-y-0.5 active:scale-95 transition-colors duration-500"
              >
                <span
                  className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-[140%] aspect-square rounded-full bg-white scale-0 group-hover:scale-125 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
                  aria-hidden="true"
                />
                <span className="relative z-10 inline-flex items-center gap-2.5">
                  <span>Explore More</span>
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
        </div>
      </div>

      {/* Scroll-Triggered "hello" Cursive Draw + Subtitle (commented until client approval) */}
      {/*
      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-4 sm:px-8">
        <div ref={helloWrapRef} className="opacity-0 w-[260px] sm:w-[420px] lg:w-[560px]">
          <svg
            viewBox="0 0 620 220"
            fill="none"
            className="w-full h-auto overflow-visible drop-shadow-[0_8px_24px_rgba(0,0,0,0.6)]"
            aria-hidden="true"
          >
            <path
              ref={helloPathRef}
              d="M35 165 C 65 130, 105 45, 95 25 C 85 10, 65 40, 65 85 L 65 165 C 65 135, 95 100, 120 105 C 145 110, 130 165, 160 165 C 190 165, 225 130, 220 105 C 215 85, 185 95, 185 130 C 185 165, 225 170, 260 140 C 295 110, 325 35, 315 20 C 305 5, 285 45, 285 115 C 285 165, 315 175, 345 145 C 375 115, 405 35, 395 20 C 385 5, 365 45, 365 115 C 365 165, 395 175, 430 145 C 455 125, 465 105, 490 105 C 515 105, 535 130, 520 155 C 505 175, 470 165, 470 135 C 470 105, 515 95, 545 115 C 560 125, 575 120, 588 105"
              stroke="#ffffff"
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <p
          ref={scrollSubRef}
          className="opacity-0 max-w-2xl text-center text-xs sm:text-base lg:text-lg text-gray-200 font-normal leading-relaxed mt-2 sm:mt-4"
        >
          Specializing in high-precision machined components, hydraulic gear pump end covers, and metallurgy conforming to global DIN, ASTM &amp; JIS standards.
        </p>
      </div>
      */}
    </section>
  );
}
