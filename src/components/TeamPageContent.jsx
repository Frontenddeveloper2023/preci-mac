"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { withBasePath } from "@/lib/basePath";

gsap.registerPlugin(ScrollTrigger);

const TEAM_MEMBERS = [
  { name: "Mohan", designation: "CEO", image: withBasePath("/team/mohan S R.jpeg") },
  { name: "Satyadev", designation: "CA", image: withBasePath("/team/satyadev.jpeg") },
  { name: "Jagan Mohan", designation: "Managing Partner", image: withBasePath("/team/jagan-mohan.png") },
  { name: "Vadivel", designation: "Plant Head", image: withBasePath("/team/vadivel.jpeg") },
  { name: "Muthukumar", designation: "QA – NPD", image: withBasePath("/team/mutthukumar.jpeg") },
  { name: "Venkatesh", designation: "QC", image: withBasePath("/team/venkatesha.jpeg") },
  { name: "Prasanna", designation: "VMC Programmer", image: withBasePath("/team/Prasanna.jpeg") },
  { name: "Velmurugan", designation: "CNC Programmer", image: withBasePath("/team/Velmurgan.jpeg") },
  { name: "Suresh", designation: "Conventional Machine In-charge", image: withBasePath("/team/suresh.jpeg") },
  { name: "Rajendra", designation: "Stores In-charge", image: withBasePath("/team/Rajendra.jpeg") },
  { name: "Arunkumar", designation: "Accounts Manager", image: withBasePath("/team/arun kumar.jpeg") },
  { name: "Rakesh N", designation: "Purchase Manager", image: withBasePath("/team/Rakesh.jpeg") },
];

export default function TeamPageContent() {
  const containerRef = useRef(null);
  const sliderRef = useRef(null);

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;
    let paused = false;
    const pause = () => { paused = true; };
    const resume = () => { paused = false; };
    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", resume);
    el.addEventListener("touchstart", pause, { passive: true });
    el.addEventListener("touchend", resume, { passive: true });

    const interval = setInterval(() => {
      if (paused) return;
      const step = el.firstElementChild ? el.firstElementChild.offsetWidth + 24 : 300;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    }, 3000);

    return () => {
      clearInterval(interval);
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("touchend", resume);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gsap-team-header", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-team-grid-section",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".gsap-team-card", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-team-grid",
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.to(".gsap-marquee-track-1", {
        xPercent: -50,
        repeat: -1,
        duration: 22,
        ease: "none",
      });

      gsap.fromTo(
        ".gsap-marquee-track-2",
        { xPercent: -50 },
        {
          xPercent: 0,
          repeat: -1,
          duration: 20,
          ease: "none",
        }
      );

      gsap.from(".gsap-team-intro", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-team-intro-section",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full overflow-x-hidden">
      {/* 0. Top: The People Behind Our Engineering Excellence */}
      <section className="gsap-team-intro-section bg-white py-10 sm:py-12 text-[#1e242b]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="gsap-team-intro flex items-center gap-2.5 mb-2">
              <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#E87817]">
                OUR TEAM
              </span>
            </div>
            <h2 className="gsap-team-intro text-xl sm:text-2xl lg:text-[32px] xl:text-[36px] font-bold tracking-tight text-[#1e242b] leading-tight mb-5">
              The People Behind Our Engineering Excellence
            </h2>
            <div className="space-y-4 text-xs sm:text-sm lg:text-[15px] text-gray-600 leading-[1.75]">
              <p className="gsap-team-intro">
                At PRECI-MAC ENGINEERING ENTERPRISES, our strength lies in our people. Our team brings together technical knowledge, practical experience and a shared commitment to delivering quality engineering solutions.
              </p>
              <p className="gsap-team-intro">
                From management and engineering to production, quality control and operations, every team member plays an important role in maintaining our standards of precision, efficiency and reliability.
              </p>
              <p className="gsap-team-intro">
                We believe that teamwork, continuous learning and shared responsibility are essential to achieving excellence. By working together and embracing new technologies and improved practices, our people contribute to meeting customer expectations and supporting the company&apos;s continued growth.
              </p>
            </div>
          </div>

          <div className="gsap-team-intro lg:col-span-5 space-y-4">
            <div className="bg-[#f8fafc] rounded-xl p-5 border-l-4 border-[#E87817] shadow-sm hover:-translate-y-0.5 transition-transform duration-300">
              <div className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-[#E87817] animate-[spin_6s_linear_infinite] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
                <h3 className="text-base sm:text-lg font-bold text-[#1e242b]">Management &amp; Engineering</h3>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">Technical knowledge and strategic leadership driving precision.</p>
            </div>
            <div className="bg-[#f8fafc] rounded-xl p-5 border-l-4 border-[#14171c] shadow-sm hover:-translate-y-0.5 transition-transform duration-300">
              <div className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-[#E87817] animate-[spin_6s_linear_infinite] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
                <h3 className="text-base sm:text-lg font-bold text-[#1e242b]">Production &amp; Machining</h3>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">Skilled CNC &amp; VMC specialists maintaining tight tolerances.</p>
            </div>
            <div className="bg-[#f8fafc] rounded-xl p-5 border-l-4 border-[#E87817] shadow-sm hover:-translate-y-0.5 transition-transform duration-300">
              <div className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-[#E87817] animate-[spin_6s_linear_infinite] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
                <h3 className="text-base sm:text-lg font-bold text-[#1e242b]">Quality Control &amp; Operations</h3>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">Ensuring reliability, efficiency, and on-time delivery.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Top: Pill-Card Automatic Team Slider */}
      <section className="gsap-team-grid-section bg-[#14171c] py-10 sm:py-12 text-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="gsap-team-header flex items-center justify-center gap-2.5 mb-2">
              <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#E87817]">
                LEADERSHIP &amp; SPECIALISTS
              </span>
            </div>
            <h2 className="gsap-team-header text-xl sm:text-2xl lg:text-[32px] font-bold  tracking-tight text-white leading-tight">
              Meet Our Team
            </h2>
          </div>

          <div
            ref={sliderRef}
            className="gsap-team-grid flex overflow-x-auto snap-x snap-mandatory gap-6 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-2"
          >
            {TEAM_MEMBERS.map((member, idx) => {
              const pillColors = [
                "bg-[#fde68a]",
                "bg-[#fdf2f8]",
                "bg-[#e0e7ff]",
                "bg-[#fed7aa]",
              ];
              const bgClass = pillColors[idx % pillColors.length];
              return (
                <div
                  key={member.name}
                  className={`gsap-team-card group relative w-[72vw] sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] shrink-0 snap-start h-[380px] sm:h-[420px] rounded-[999px] ${bgClass} pt-10 flex flex-col justify-between overflow-hidden shadow-xl`}
                >
                  <div className="px-5 text-center">
                    <h3 className="text-base sm:text-lg font-bold text-[#14171c] leading-tight">
                      {member.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1">
                      {member.designation}
                    </p>
                  </div>
                  <div className="w-full h-[68%] rounded-full overflow-hidden flex items-center justify-center bg-[#14171c]/10">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <svg
                        className="w-24 h-24 text-[#14171c]/40"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                      </svg>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Middle: Infinite Looping Marquee Strips */}
      <div className="w-full overflow-hidden bg-white select-none">
        <div className="py-4 sm:py-5 border-t border-b border-gray-100 overflow-hidden">
          <div className="gsap-marquee-track-1 flex w-max items-center gap-6 sm:gap-8 whitespace-nowrap">
            {[0, 1].map((dup) => (
              <div key={`m1-${dup}`} className="flex items-center gap-6 sm:gap-8 text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight">
                <span className="text-[#14171c]">PRECISION MACHINING</span>
                <span className="text-[#E87817]">*</span>
                <span className="text-transparent" style={{ WebkitTextStroke: "1.5px #14171c" }}>
                  CNC &amp; VMC SOLUTIONS
                </span>
                <span className="text-[#E87817]">*</span>
                <span className="text-[#14171c]">ISO 9001:2015 QUALITY</span>
                <span className="text-[#E87817]">*</span>
                <span className="text-transparent" style={{ WebkitTextStroke: "1.5px #14171c" }}>
                  HYDRAULIC END COVERS
                </span>
                <span className="text-[#E87817]">*</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#E87817] text-white py-3 sm:py-3.5 overflow-hidden">
          <div className="gsap-marquee-track-2 flex w-max items-center gap-6 sm:gap-8 whitespace-nowrap">
            {[0, 1].map((dup) => (
              <div key={`m2-${dup}`} className="flex items-center gap-6 sm:gap-8 text-sm sm:text-base lg:text-lg font-bold uppercase tracking-wider">
                <span>QUALITY ASSURANCE</span>
                <span>*</span>
                <span>CASTINGS &amp; FORGINGS</span>
                <span>*</span>
                <span>DIN, ASTM &amp; JIS STANDARDS</span>
                <span>*</span>
                <span>DEPENDABLE DELIVERIES</span>
                <span>*</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Bottom: Short Engineering Intro */}
      <section className="gsap-team-intro-section bg-[#f8fafc] py-10 sm:py-12 text-[#1e242b]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="gsap-team-intro flex items-center justify-center gap-2.5 mb-2">
            <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#E87817]">
              OUR STRENGTH, OUR PEOPLE
            </span>
          </div>
          <h2 className="gsap-team-intro text-xl sm:text-2xl lg:text-[32px] font-bold tracking-tight text-[#1e242b] leading-tight mb-4">
            The People Behind Our Engineering Excellence
          </h2>
          <p className="gsap-team-intro text-xs sm:text-sm lg:text-[15px] text-gray-600 leading-[1.75]">
            At PRECI-MAC ENGINEERING ENTERPRISES, our team brings together technical knowledge, practical experience, and a shared commitment to delivering precision-machined components, ISO 9001:2015 quality, and dependable service.
          </p>
        </div>
      </section>
    </div>
  );
}
