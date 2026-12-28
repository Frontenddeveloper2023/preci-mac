"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { withBasePath } from "@/lib/basePath";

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

          {/* Right Side: Image clipped inside custom SVG shape */}
          <div className="gsap-sf-image lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-[360px] sm:max-w-[390px] lg:max-w-[420px] mx-auto">
              <svg
                viewBox="0 0 392 407"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto block drop-shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
                role="img"
                aria-label="PRECI-MAC Strategic Focus"
              >
                <defs>
                  <clipPath id="strategic-focus-clip">
                    <path d="M157.465 11.9562C168.359 11.7666 178.881 15.9129 186.718 23.4816C194.555 31.0503 199.065 41.4223 199.254 52.3156C199.444 63.2089 195.298 73.7317 187.73 81.5685L70.6293 202.819C63.0606 210.655 52.6886 215.164 41.7953 215.354C30.9019 215.543 20.3792 211.398 12.5424 203.829C4.70557 196.261 0.195897 185.889 0.00622807 174.995C-0.183379 164.102 3.96296 153.579 11.5316 145.742L128.631 24.4924C136.2 16.6555 146.572 12.1459 157.465 11.9562Z" />
                    <path d="M290.153 0.00525855C301.381 -0.171604 312.219 4.11914 320.283 11.933C328.348 19.7472 332.978 30.4454 333.155 41.6732C333.332 52.9011 329.042 63.7397 321.228 71.8041L200.697 196.194C192.883 204.258 182.185 208.888 170.957 209.065C159.729 209.242 148.892 204.951 140.827 197.137C132.763 189.323 128.132 178.626 127.955 167.398C127.778 156.17 132.069 145.331 139.883 137.267L260.413 12.8773C268.227 4.8129 278.926 0.182213 290.153 0.00525855Z" />
                    <path d="M110.313 187.931C121.145 187.686 131.631 191.753 139.465 199.239C147.298 206.724 151.838 217.015 152.086 227.847C152.326 238.341 148.518 248.51 141.477 256.259L140.785 257.001L77.7949 322.921C70.3075 330.753 60.0158 335.291 49.1836 335.536C38.3514 335.78 27.8657 331.712 20.0322 324.227C12.1987 316.742 7.65872 306.452 7.4111 295.62C7.16354 284.787 11.2284 274.3 18.7119 266.464L81.7021 200.544C89.1895 192.713 99.4813 188.176 110.313 187.931Z" />
                    <path d="M335.537 81.6833C345.154 81.5677 354.422 85.276 361.305 91.9929C368.188 98.7098 372.121 107.885 372.24 117.502C372.359 127.118 368.654 136.388 361.94 143.273L115.46 395.843C108.741 402.724 99.5629 406.654 89.9464 406.77C80.33 406.886 71.0616 403.177 64.1788 396.461C57.296 389.744 53.3623 380.568 53.2433 370.952C53.1243 361.335 56.8295 352.065 63.5441 345.179L310.025 92.6101C316.744 85.7294 325.921 81.799 335.537 81.6833Z" />
                    <path d="M352.885 173.781C362.971 173.695 372.678 177.618 379.873 184.688C387.067 191.757 391.159 201.395 391.25 211.481C391.34 221.566 387.42 231.275 380.353 238.472L274.463 346.233C267.391 353.424 257.752 357.512 247.667 357.599C237.581 357.685 227.873 353.763 220.678 346.693C213.484 339.624 209.392 329.986 209.302 319.9C209.212 309.815 213.131 300.105 220.198 292.908L326.087 185.149C333.16 177.957 342.799 173.868 352.885 173.781Z" />
                  </clipPath>
                </defs>

                <image
                  href={withBasePath("/images/ss.webp")}
                  width="392"
                  height="407"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#strategic-focus-clip)"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}