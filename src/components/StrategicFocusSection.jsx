"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    number: "01",
    title: "Customer Experience",
    description:
      "A customer-centric approach focused on delivering superior products, services and solutions that exceed expectations.",
    tone: "orange",
    icon: (
      <svg className="w-9 h-9 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m11 17 2 2a1 1 0 1 0 3-3" />
        <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
        <path d="m21 3 1 11h-2" />
        <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
        <path d="M3 4h8" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "People",
    description:
      "A talented, passionate and idea-driven team committed to understanding and meeting our customers' needs.",
    tone: "slate",
    icon: (
      <svg className="w-9 h-9 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Process Excellence",
    description:
      "Continuous improvement in processes, quality and research to achieve operational and business excellence.",
    tone: "orange",
    icon: (
      <svg className="w-9 h-9 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Growth",
    description:
      "Driving sustainable growth through commitment, integrity, customer trust and high ethical standards.",
    tone: "slate",
    icon: (
      <svg className="w-9 h-9 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    ),
  },
];

export default function StrategicFocusSection() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gsap-sf-header-item", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 85%",
          toggleActions: "play reverse play reverse",
        },
      });

      gsap.from(".gsap-sf-pillar", {
        x: -40,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-sf-grid",
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".gsap-sf-image", {
        x: 60,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".gsap-sf-grid",
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="strategic-focus"
      className="relative z-20 w-full bg-gradient-to-b from-[#0b0d10] via-[#12161c] to-[#0b0d10] text-white py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* Subtle warm machining-spark & steel glow */}
      <div
        className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#E87817]/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -left-24 w-96 h-96 rounded-full bg-zinc-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1400px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="gsap-sf-header-item inline-block text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#E87817] mb-2">
            Our Strategic Focus
          </span>
          <h2 className="gsap-sf-header-item text-xl sm:text-2xl lg:text-[32px] 2xl:text-[36px] font-bold capitalize tracking-tight text-white leading-tight mb-3">
            Driven by values. Focused on excellence. Committed to growth.
          </h2>
          <p className="gsap-sf-header-item text-sm sm:text-[15px] text-neutral-300 leading-relaxed">
            Our success is built on four fundamental pillars that guide our approach to delivering
            exceptional customer experiences, empowering our people, improving processes and
            achieving sustainable business growth.
          </p>
        </div>

        {/* 2-Column Layout: Left 4 Pillars, Right Image */}
        <div className="gsap-sf-grid grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Side: Clean Open Pillar List (Full-Height Matching Icon) */}
          <div className="relative lg:col-span-6 flex flex-col divide-y divide-white/10">
            {PILLARS.map((pillar) => {
              const isOrange = pillar.tone === "orange";
              return (
                <div
                  key={pillar.number}
                  className="gsap-sf-pillar group flex items-stretch gap-4 sm:gap-5 py-5 sm:py-6 first:pt-0 last:pb-0 transition-all duration-300"
                >
                  {/* Full-Height Icon Box matching text height */}
                  <div className="w-16 sm:w-20 self-stretch flex items-center justify-center shrink-0">
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 rotate-45 rounded-lg flex items-center justify-center border transition-all duration-300 ${isOrange
                        ? "bg-[#E87817]/10 border-[#E87817]/30 text-[#E87817] group-hover:bg-[#E87817] group-hover:text-white"
                        : "bg-white/[0.05] border-white/15 text-neutral-200 group-hover:bg-[#E87817] group-hover:border-[#E87817] group-hover:text-white"
                        }`}
                    >
                      <div className="-rotate-45">{pillar.icon}</div>
                    </div>
                  </div>
                  {/* Text Content */}
                  <div className="flex-1 flex flex-col justify-center">
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="font-mono text-xs font-semibold tracking-widest text-[#E87817]">
                        {pillar.number}
                      </span>
                      <span className="h-[1px] w-5 bg-[#E87817]/50 group-hover:w-8 transition-all duration-300" />
                      <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-white group-hover:text-[#E87817] transition-colors duration-300">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-[15px] text-neutral-300/90 leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Side: Image */}
          <div className="gsap-sf-image lg:col-span-6">
            <div className="relative bg-transparent">
              <img
                src="/preci-mac5/images/s1.png"
                alt="PRECI-MAC Strategic Focus"
                loading="lazy"
                className="w-full h-[360px] sm:h-[480px] lg:h-[560px] object-contain bg-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}