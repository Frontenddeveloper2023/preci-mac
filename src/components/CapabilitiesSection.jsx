"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { withBasePath } from "@/lib/basePath";

gsap.registerPlugin(ScrollTrigger);

const CAPABILITIES = [
  {
    title: "Steel Castings",
    description:
      "High-strength industrial steel castings engineered for heavy-duty mechanical applications and demanding environments.",
    image: withBasePath("/images/c1.jpg"),
  },
  {
    title: "Investment Castings",
    description:
      "Precision investment castings delivering intricate geometries, smooth surface finishes, and tight dimensional tolerances.",
    image: withBasePath("/images/c2.jpg"),
  },
  {
    title: "Hot & Cold Forgings",
    description:
      "Durable forged components with superior grain structure and mechanical strength for automotive and industrial systems.",
    image: withBasePath("/images/c3.jpg"),
  },
  {
    title: "Gravity Die Castings",
    description:
      "Consistent, repeatable gravity die castings produced with custom moulds for reliable structural performance.",
    image: withBasePath("/images/c4.jpg"),
  },
  {
    title: "Aluminium & Special Alloys",
    description:
      "Lightweight, corrosion-resistant aluminium and special alloy parts crafted to exacting metallurgical standards.",
    image: withBasePath("/images/c5.jpg"),
  },
  {
    title: "Precision Machined Components",
    description:
      "CNC-turned and milled components manufactured to micron-level accuracy for global industrial OEMs.",
    image: withBasePath("/images/c6.jpg"),
  },
  {
    title: "Hydraulic Gear Pump Covers",
    description:
      "High-precision hydraulic gear pump end covers engineered for leak-free sealing and long service life.",
    image: withBasePath("/images/c7.jpg"),
  },
  {
    title: "Grey Iron Castings",
    description:
      "Vibration-damping grey iron castings offering excellent machinability and wear resistance.",
    image: withBasePath("/images/c8.jpg"),
  },
  {
    title: "SG Iron Castings",
    description:
      "Spheroidal graphite iron castings combining high tensile strength with superior ductility and impact resistance.",
    image: withBasePath("/images/c1.jpg"),
  },
];

export default function CapabilitiesSection() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gsap-cap-header", {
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

      gsap.from(".gsap-cap-card", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gsap-cap-grid",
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
      className="relative z-20 w-full text-[#1e242b] py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* Background Dark Glassmorphic Overlay */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[#d1d5db] via-[#e5e7eb] to-[#f3f4f6]"
        aria-hidden="true"
      />  <div className="max-w-[1320px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl xl:max-w-none mx-auto mb-12 sm:mb-16">
          <span className="gsap-cap-header inline-block text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#E87817] mb-2">
            Diverse Applications
          </span>
          <h2 className="gsap-cap-header text-xl sm:text-2xl lg:text-[32px] 2xl:text-[36px] xl:whitespace-nowrap font-bold tracking-tight text-black leading-tight mb-3">
            Our Manufacturing Capabilities
          </h2>
          <p className="gsap-cap-header text-sm sm:text-base text-gray-800 leading-relaxed">
            We offer a diverse range of engineering products and material solutions to meet different industrial requirements.

          </p>
        </div>

        {/* Mobile Slider / Desktop 3-Column Service Cards Grid */}
        <div
          ref={gridRef}
          className="gsap-cap-grid flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-8"
        >
          {CAPABILITIES.map((item) => (
            <div
              key={item.title}
              onMouseEnter={(e) => {
                const balloon = e.currentTarget.querySelector(".gsap-cap-balloon");
                const chars = e.currentTarget.querySelectorAll(".gsap-cap-wave-char");
                const desc = e.currentTarget.querySelector(".gsap-cap-desc");
                const linesX = e.currentTarget.querySelectorAll(".gsap-cap-line-x");
                const linesY = e.currentTarget.querySelectorAll(".gsap-cap-line-y");
                if (linesX.length) {
                  gsap.to(linesX, { scaleX: 1, duration: 0.45, ease: "power3.out", overwrite: "auto" });
                }
                if (linesY.length) {
                  gsap.to(linesY, { scaleY: 1, duration: 0.45, ease: "power3.out", overwrite: "auto" });
                }
                if (balloon) {
                  gsap.to(balloon, {
                    scale: 14,
                    duration: 0.65,
                    ease: "power3.out",
                    overwrite: "auto",
                  });
                }
                if (chars.length) {
                  gsap.fromTo(
                    chars,
                    { y: 22, opacity: 0 },
                    {
                      y: 0,
                      opacity: 1,
                      duration: 0.45,
                      stagger: 0.02,
                      ease: "back.out(1.4)",
                      delay: 0.1,
                      overwrite: "auto",
                    }
                  );
                }
                if (desc) {
                  gsap.fromTo(
                    desc,
                    { y: 16, opacity: 0 },
                    {
                      y: 0,
                      opacity: 1,
                      duration: 0.45,
                      ease: "power3.out",
                      delay: 0.2,
                      overwrite: "auto",
                    }
                  );
                }
              }}
              onMouseLeave={(e) => {
                const balloon = e.currentTarget.querySelector(".gsap-cap-balloon");
                const chars = e.currentTarget.querySelectorAll(".gsap-cap-wave-char");
                const desc = e.currentTarget.querySelector(".gsap-cap-desc");
                const linesX = e.currentTarget.querySelectorAll(".gsap-cap-line-x");
                const linesY = e.currentTarget.querySelectorAll(".gsap-cap-line-y");
                gsap.killTweensOf(chars);
                gsap.killTweensOf(desc);
                if (linesX.length) {
                  gsap.to(linesX, { scaleX: 0, duration: 0.3, ease: "power2.in", overwrite: "auto" });
                }
                if (linesY.length) {
                  gsap.to(linesY, { scaleY: 0, duration: 0.3, ease: "power2.in", overwrite: "auto" });
                }
                if (balloon) {
                  gsap.to(balloon, {
                    scale: 0,
                    duration: 0.45,
                    ease: "power2.in",
                    overwrite: "auto",
                  });
                }
                if (chars.length) {
                  gsap.set(chars, { y: 16, opacity: 0 });
                }
                if (desc) {
                  gsap.set(desc, { y: 12, opacity: 0 });
                }
              }}
              className="gsap-cap-card group relative w-[82vw] shrink-0 snap-center sm:w-auto h-72 sm:h-80 overflow-hidden rounded-2xl bg-[#111418] shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:shadow-[0_18px_45px_rgba(232,120,23,0.28)] transition-shadow duration-300 "
            >
              {/* Full-Bleed Card Image */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Bottom-Left Half Orange Cover */}
              <span
                style={{ clipPath: "polygon(0 25%, 0 100%, 100% 100%)" }}
                className="pointer-events-none absolute inset-0 bg-[#E87817]/85 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-500 ease-out z-10"
                aria-hidden="true"
              />

              {/* Top-Left & Bottom-Right Electric Joining Border Lines */}
              <span className="gsap-cap-line-x pointer-events-none absolute top-0 left-0 h-[2px] w-full bg-white shadow-[0_0_12px_#fff] origin-left scale-x-0 z-30" aria-hidden="true" />
              <span className="gsap-cap-line-y pointer-events-none absolute top-0 left-0 w-[2px] h-full bg-white shadow-[0_0_12px_#fff] origin-top scale-y-0 z-30" aria-hidden="true" />
              <span className="gsap-cap-line-x pointer-events-none absolute bottom-0 right-0 h-[2px] w-full bg-white shadow-[0_0_12px_#fff] origin-right scale-x-0 z-30" aria-hidden="true" />
              <span className="gsap-cap-line-y pointer-events-none absolute bottom-0 right-0 w-[2px] h-full bg-white shadow-[0_0_12px_#fff] origin-bottom scale-y-0 z-30" aria-hidden="true" />

              {/* Card Text (Visible on mobile, hover-revealed on sm+) */}
              <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-end p-6 sm:p-7 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-150">
                <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug mb-2">
                  {item.title.split("").map((char, idx) => (
                    <span
                      key={idx}
                      className="gsap-cap-wave-char inline-block opacity-100 sm:opacity-0"
                    >
                      {char === " " ? "\u00A0" : char}
                    </span>
                  ))}
                </h3>
                <p className="gsap-cap-desc opacity-100 sm:opacity-0 text-xs sm:text-sm text-white/95 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}