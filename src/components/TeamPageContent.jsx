"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { withBasePath } from "@/lib/basePath";

gsap.registerPlugin(ScrollTrigger);

export default function TeamPageContent({ introData, membersData = [] }) {
  const containerRef = useRef(null);
  const sliderRef = useRef(null);

  const infoTag = introData?.infoTag || "";
  const heading = introData?.heading || "";
  const content = introData?.content || "";
  const highlightCards = [
    { data: introData?.card1, borderClass: "border-[#E87817]" },
    { data: introData?.card2, borderClass: "border-[#14171c]" },
    { data: introData?.card3, borderClass: "border-[#E87817]" },
  ].filter((c) => c.data?.title || c.data?.description);
  const hasIntroContent = Boolean(infoTag || heading || content);
  const teamMembers = Array.isArray(membersData) ? membersData : [];
  const marqueeRow1 = Array.isArray(introData?.marqueeRow1) ? introData.marqueeRow1 : [];
  const marqueeRow2 = Array.isArray(introData?.marqueeRow2) ? introData.marqueeRow2 : [];
  const bottomInfoTag = introData?.bottomInfoTag || "";
  const bottomHeading = introData?.bottomHeading || "";
  const bottomDescription = introData?.bottomDescription || "";
  const hasBottomSection = Boolean(bottomInfoTag || bottomHeading || bottomDescription);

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
        y: 20,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full overflow-x-hidden">
      {/* 0. Top: Intro Section */}
      {(hasIntroContent || highlightCards.length > 0) && (
        <section className="gsap-team-intro-section bg-white py-10 sm:py-12 text-[#1e242b]">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {hasIntroContent && (
              <div className={highlightCards.length > 0 ? "lg:col-span-7" : "lg:col-span-12"}>
                {infoTag && (
                  <div className="gsap-team-intro flex items-center gap-2.5 mb-2">
                    <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
                    <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#E87817]">
                      {infoTag}
                    </span>
                  </div>
                )}
                {heading && (
                  <h2 className="gsap-team-intro text-xl sm:text-2xl lg:text-[32px] xl:text-[36px] font-bold tracking-tight text-[#1e242b] leading-tight mb-5">
                    {heading}
                  </h2>
                )}
                {content && (
                  <div
                    className="gsap-team-intro space-y-4 text-xs sm:text-sm lg:text-[15px] text-gray-600 leading-[1.75] [&_p]:mb-4 [&_p:last-child]:mb-0 [&_strong]:font-semibold [&_strong]:text-[#1e242b] [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-[#1e242b] [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-[#1e242b] [&_a]:text-[#E87817] [&_a]:underline"
                    dangerouslySetInnerHTML={{ __html: content }}
                  />
                )}
              </div>
            )}

            {highlightCards.length > 0 && (
              <div className={`gsap-team-intro ${hasIntroContent ? "lg:col-span-5" : "lg:col-span-12"} space-y-4`}>
                {highlightCards.map((card, idx) => (
                  <div
                    key={idx}
                    className={`bg-[#f8fafc] rounded-xl p-5 border border-gray-200/80 border-l-4 ${card.borderClass} shadow-sm hover:-translate-y-0.5 transition-transform duration-300`}
                  >
                    {card.data?.title && (
                      <div className="flex items-center gap-2.5">
                        <svg className="w-4 h-4 text-[#E87817] animate-[spin_6s_linear_infinite] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="3" />
                          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                        </svg>
                        <h3 className="text-base sm:text-lg font-bold text-[#1e242b]">{card.data.title}</h3>
                      </div>
                    )}
                    {card.data?.description && (
                      <p className="text-xs sm:text-sm text-gray-600 mt-1">{card.data.description}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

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
            {teamMembers.map((member, idx) => {
              const pillColors = [
                "bg-[#fde68a]",
                "bg-[#fbcfe8]",
                "bg-[#e0e7ff]",
                "bg-[#fed7aa]",
              ];
              const bgClass = pillColors[idx % pillColors.length];
              return (
                <div
                  key={member._id || member.name}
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
                  <div className="w-full h-[68%] rounded-full overflow-hidden flex items-end justify-center bg-white">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        loading={idx < 4 ? "eager" : "lazy"}
                        decoding={idx < 4 ? "sync" : "async"}
                        className="w-full h-full object-contain object-bottom pt-2 transition-transform duration-500 group-hover:scale-105"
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
      {(marqueeRow1.length > 0 || marqueeRow2.length > 0) && (
        <div className="w-full overflow-hidden bg-white select-none">
          {marqueeRow1.length > 0 && (
            <div className="py-4 sm:py-5 border-t border-b border-gray-100 overflow-hidden">
              <div className="gsap-marquee-track-1 flex w-max items-center gap-6 sm:gap-8 whitespace-nowrap">
                {[0, 1].map((dup) => (
                  <div key={`m1-${dup}`} className="flex items-center gap-6 sm:gap-8 text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight">
                    {marqueeRow1.map((text, idx) => (
                      <span key={`${dup}-${idx}`} className="flex items-center gap-6 sm:gap-8">
                        <span
                          className={idx % 2 === 0 ? "text-[#14171c]" : "text-transparent"}
                          style={idx % 2 === 1 ? { WebkitTextStroke: "1.5px #14171c" } : undefined}
                        >
                          {text}
                        </span>
                        <span className="text-[#E87817]">*</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {marqueeRow2.length > 0 && (
            <div className="bg-[#E87817] text-white py-3 sm:py-3.5 overflow-hidden">
              <div className="gsap-marquee-track-2 flex w-max items-center gap-6 sm:gap-8 whitespace-nowrap">
                {[0, 1].map((dup) => (
                  <div key={`m2-${dup}`} className="flex items-center gap-6 sm:gap-8 text-sm sm:text-base lg:text-lg font-bold uppercase tracking-wider">
                    {marqueeRow2.map((text, idx) => (
                      <span key={`${dup}-${idx}`} className="flex items-center gap-6 sm:gap-8">
                        <span>{text}</span>
                        <span>*</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. Bottom: Short Engineering Intro */}
      {hasBottomSection && (
        <section className="gsap-team-intro-section bg-[#f8fafc] py-10 sm:py-12 text-[#1e242b]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {bottomInfoTag && (
              <div className="gsap-team-intro flex items-center justify-center gap-2.5 mb-2">
                <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#E87817]">
                  {bottomInfoTag}
                </span>
              </div>
            )}
            {bottomHeading && (
              <h2 className="gsap-team-intro text-xl sm:text-2xl lg:text-[32px] font-bold tracking-tight text-[#1e242b] leading-tight mb-4">
                {bottomHeading}
              </h2>
            )}
            {bottomDescription && (
              <p className="gsap-team-intro text-xs sm:text-sm lg:text-[15px] text-gray-600 leading-[1.75]">
                {bottomDescription}
              </p>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
