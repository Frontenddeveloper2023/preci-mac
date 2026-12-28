"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";

const MILESTONES = [
  {
    id: 1,
    tag: "— Technology —",
    subTag: "Precision Machining",
    shortTitle: "CNC & Hydraulic Line",
    title: "Expansion of High-Precision CNC & Hydraulic Pump Manufacturing Line",
    desc: "Continuous technology upgrades in CNC and VMC precision machining cells, specialized tooling, and custom fixtures to manufacture complex hydraulic gear pump end covers and critical alloy components.",
    image: "/images/Milestones1.jpg",
    alt: "High-Precision CNC Machining Infrastructure",
  },
  {
    id: 2,
    tag: "— Engineering —",
    subTag: "Exotic Metallurgy",
    shortTitle: "Exotic Alloys",
    title: "Production Advancements in Inconel, Monel, Titanium & Special Alloys",
    desc: "Expanding our material portfolio across aerospace and heavy industrial grades including Titanium, Inconel, Monel, and special alloy steels, delivering superior corrosion resistance and high-temperature performance.",
    image: "/images/Milestones2.jpg",
    alt: "Exotic Alloys and Advanced Metallurgy Capabilities",
  },
  {
    id: 3,
    tag: "— Milestone —",
    subTag: "Excellence Award",
    shortTitle: "Export Excellence",
    title: "All India Certificate of Export Excellence Award & Global Footprint",
    desc: "Honored with the prestigious All India Certificate of Export Excellence Award for outstanding performance in the export of precision-machined engineering components, hydraulic pump assemblies, and high-integrity castings to demanding global markets.",
    image: "/images/Milestones3.jpg",
    alt: "All India Certificate of Export Excellence Award",
  },
  {
    id: 4,
    tag: "— Quality Benchmark —",
    subTag: "ISO 9001:2015",
    shortTitle: "Quality Assurance",
    title: "ISO 9001:2015 Quality Management System & Auditing Benchmarks",
    desc: "Maintaining total quality leadership through rigorous dimensional inspections, metallurgical testing, and continuous process improvements conforming to international standards ASTM, DIN, BIS, and JIS.",
    image: "/images/Milestones4.jpg",
    alt: "ISO 9001:2015 Quality Assurance System",
  },
];

export default function MilestonesSection() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const active = MILESTONES[activeIndex];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % MILESTONES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gsap-ms-content",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: "power3.out" }
      );
      gsap.fromTo(
        ".gsap-ms-bg",
        { scale: 1.06, opacity: 0.6 },
        { scale: 1, opacity: 1, duration: 0.85, ease: "power2.out" }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + MILESTONES.length) % MILESTONES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % MILESTONES.length);
  };

  return (
    <section
      ref={sectionRef}
      id="milestones"
      className="relative w-full min-h-[560px] lg:min-h-[620px] flex items-end overflow-hidden bg-[#14181d] text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Full-Bleed Active Background Image */}
      <div className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
        <img
          key={active.image}
          src={active.image}
          alt={active.alt}
          className="gsap-ms-bg w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-[30px] py-10 sm:py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end">
        {/* Left Side: Active Milestone Details */}
        <div className="lg:col-span-6 flex flex-col gap-3 sm:gap-4">
          <div className="gsap-ms-content flex items-center gap-2 sm:gap-3 text-[10.5px] sm:text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#E87817]">
            <span>Company Activities</span>
            <span className="text-gray-400">•</span>
            <span className="text-gray-200">{active.subTag}</span>
          </div>

          <h2 className="gsap-ms-content text-xl sm:text-3xl lg:text-4xl font-bold uppercase leading-[1.2] text-white tracking-tight">
            {active.title}
          </h2>

          <p className="gsap-ms-content text-xs sm:text-sm lg:text-[15px] leading-relaxed text-gray-200 max-w-xl">
            {active.desc}
          </p>

          <div className="gsap-ms-content flex items-center gap-4 pt-2">
            <Link
              href="/activities"
              className="group inline-flex items-center gap-2 bg-[#E87817] hover:bg-[#cf6710] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider px-5 py-3 rounded-md shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              <span>View More</span>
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
                <line x1={7} y1={17} x2={17} y2={7} />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous Activity"
                onClick={handlePrev}
                className="w-10 h-10 rounded-full border border-white/30 bg-black/40 hover:bg-[#E87817] hover:border-[#E87817] text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next Activity"
                onClick={handleNext}
                className="w-10 h-10 rounded-full border border-white/30 bg-black/40 hover:bg-[#E87817] hover:border-[#E87817] text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: 4 Vertical Thumbnail Cards */}
        <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {MILESTONES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative h-44 sm:h-56 rounded-xl overflow-hidden text-left transition-all duration-300 cursor-pointer border-2 ${
                  isActive
                    ? "border-[#E87817] scale-[1.03] shadow-[0_12px_30px_rgba(232,120,23,0.35)]"
                    : "border-white/20 opacity-80 hover:opacity-100 hover:border-white/50"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#E87817] mb-0.5">
                    0{idx + 1}
                  </span>
                  <h5 className="text-xs sm:text-sm font-bold text-white uppercase leading-tight">
                    {item.shortTitle}
                  </h5>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
