"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { withBasePath } from "@/lib/basePath";

gsap.registerPlugin(ScrollTrigger);

export default function CareerPageContent({ introData, jobsData = [] }) {
  const containerRef = useRef(null);
  const [expandedJobId, setExpandedJobId] = useState(null);

  const infoTag = introData?.infoTag || "";
  const heading = introData?.heading || "";
  const content = introData?.content || "";
  const image = introData?.image || "";
  const hasIntro = Boolean(infoTag || heading || content || image);

  const growTag = introData?.growTag || "";
  const growHeading = introData?.growHeading || "";
  const growDescription = introData?.growDescription || "";
  const hasGrow = Boolean(growTag || growHeading || growDescription);

  const jobsTag = introData?.jobsTag || "";
  const jobsHeading = introData?.jobsHeading || "";
  const applyEmail = introData?.applyEmail || "careers@precimacengineering.com";
  const jobs = Array.isArray(jobsData)
    ? jobsData.map((j) => ({
        ...j,
        id: j._id || j.id,
        responsibilities: Array.isArray(j.responsibilities) ? j.responsibilities : [],
        qualifications: Array.isArray(j.qualifications) ? j.qualifications : [],
        skills: Array.isArray(j.skills) ? j.skills : [],
      }))
    : [];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gsap-career-intro", {
        y: 20,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".gsap-career-grow", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-career-grow-section",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".gsap-career-job", {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-career-jobs-list",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const toggleJob = (id) => {
    setExpandedJobId((prev) => (prev === id ? null : id));
  };

  return (
    <main ref={containerRef} className="font-main bg-white text-[#1e242b] overflow-x-clip">
      {/* Page Hero Banner */}
      <section className="relative bg-[#0b1120] text-white pt-20 sm:pt-24 lg:pt-28 pb-8 sm:pb-10 lg:pb-12 overflow-hidden">
        <img
          src={withBasePath("/images/Milestones4.jpg")}
          alt=""
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[#0b1120]/75"
          aria-hidden="true"
        />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-lg sm:text-2xl lg:text-3xl font-extrabold tracking-tight">
            Careers
          </h1>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-400 shrink-0">
            <Link href="/" className="hover:text-[#E87817] transition-colors">
              Home
            </Link>
            <span className="text-[#E87817]">/</span>
            <span className="text-white font-medium">Career</span>
          </div>
        </div>
      </section>

      {/* Careers Intro Section */}
      {hasIntro && (
        <section className="gsap-career-intro-section relative bg-white pt-8 pb-12 sm:pt-10 sm:pb-14">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            {infoTag && (
              <div className="gsap-career-intro flex items-center gap-2.5 mb-3">
                <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E87817]">
                  {infoTag}
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Column: Title & Description */}
              <div className={`${image ? "lg:col-span-7" : "lg:col-span-12"} flex flex-col justify-between`}>
                {heading && (
                  <h2 className="gsap-career-intro text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#14171c] leading-tight mb-6">
                    {heading}
                  </h2>
                )}

                {content && (
                  <div
                    className="gsap-career-intro space-y-4 text-sm sm:text-base text-gray-600 leading-[1.8] [&_p]:mb-4 [&_p:last-child]:mb-0 [&_strong]:text-[#14171c] [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:text-[#E87817] [&_a]:underline"
                    dangerouslySetInnerHTML={{ __html: content }}
                  />
                )}
              </div>

              {/* Right Column: Aligned Image */}
              {image && (
                <div className="lg:col-span-5">
                  <div className="gsap-career-intro relative h-full min-h-[260px] rounded-2xl overflow-hidden border border-gray-200 bg-[#14171c] shadow-lg">
                    <img
                      src={image}
                      alt={heading || "Careers at PRECI-MAC"}
                      loading="eager"
                      fetchPriority="high"
                      decoding="sync"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Grow With Us Section */}
      {hasGrow && (
        <section className="gsap-career-grow-section relative bg-[#14171c] text-white pt-8 pb-12 sm:pt-10 sm:pb-14 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 85% 25%, rgba(232, 120, 23, 0.14) 0%, transparent 45%)",
            }}
            aria-hidden="true"
          />
          <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-4">
                {growTag && (
                  <div className="gsap-career-grow flex items-center gap-2.5">
                    <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E87817]">
                      {growTag}
                    </span>
                  </div>
                )}
                {growHeading && (
                  <h2 className="gsap-career-grow text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {growHeading}
                  </h2>
                )}
                {growDescription && (
                  <p className="gsap-career-grow text-sm sm:text-base text-gray-300 leading-[1.8] whitespace-pre-line">
                    {growDescription}
                  </p>
                )}
              </div>

              <div className="lg:col-span-5 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById("current-openings")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="gsap-career-grow inline-flex items-center gap-3 rounded-full bg-[#E87817] hover:bg-[#cf6710] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider px-7 py-3.5 shadow-lg shadow-[#E87817]/30 transition-colors cursor-pointer"
                >
                  <span>View Current Openings</span>
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Current Job Openings Section */}
      <section id="current-openings" className="relative bg-[#f8f9fa] pt-8 pb-12 sm:pt-10 sm:pb-14 scroll-mt-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {(jobsTag || jobsHeading) && (
            <div className="mb-8 sm:mb-10">
              {jobsTag && (
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E87817]">
                    {jobsTag}
                  </span>
                </div>
              )}
              {jobsHeading && (
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#14171c]">
                  {jobsHeading}
                </h2>
              )}
            </div>
          )}

          <div className="gsap-career-jobs-list space-y-6">
            {jobs.map((job) => {
              const isExpanded = expandedJobId === job.id;
              return (
                <article
                  key={job.id}
                  className="gsap-career-job rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden"
                >
                  {/* Job Header */}
                  <div className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                        <span className="rounded-full bg-[#E87817]/10 text-[#E87817] px-3 py-1">
                          {job.department}
                        </span>
                        <span className="rounded-full bg-gray-100 text-[#1e242b] px-3 py-1">
                          {job.type}
                        </span>
                        <span className="rounded-full bg-gray-100 text-[#1e242b] px-3 py-1">
                          {job.experience}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#14171c]">
                        {job.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-3xl">
                        {job.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleJob(job.id)}
                      aria-expanded={isExpanded}
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer shrink-0 self-start md:self-center ${
                        isExpanded
                          ? "bg-[#14171c] text-white hover:bg-[#E87817]"
                          : "bg-[#E87817] text-white hover:bg-[#cf6710] shadow-sm shadow-[#E87817]/30"
                      }`}
                    >
                      <span>{isExpanded ? "Hide Details" : "View Details"}</span>
                      <svg
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>
                  </div>

                  {/* Expanded Job Details */}
                  {isExpanded && (
                    <div className="border-t border-gray-200 bg-[#fcfcfd] p-5 sm:p-6 space-y-6">
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#E87817] mb-3">
                            Key Responsibilities
                          </h4>
                          <ul className="space-y-2 text-xs sm:text-sm text-gray-600 leading-relaxed list-disc pl-4">
                            {job.responsibilities.map((item, idx) => (
                              <li key={idx}>{item}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#E87817] mb-3">
                            Qualifications
                          </h4>
                          <ul className="space-y-2 text-xs sm:text-sm text-gray-600 leading-relaxed list-disc pl-4">
                            {job.qualifications.map((item, idx) => (
                              <li key={idx}>{item}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#E87817] mb-3">
                            Required Skills
                          </h4>
                          <ul className="space-y-2 text-xs sm:text-sm text-gray-600 leading-relaxed list-disc pl-4">
                            {job.skills.map((item, idx) => (
                              <li key={idx}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-5 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E87817]">
                            How to Apply
                          </p>
                          <p className="text-sm sm:text-base font-bold text-[#14171c]">
                            Share Your Updated Resume With Us
                          </p>
                          {applyEmail && (
                            <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                              Email:{" "}
                              <a
                                href={`mailto:${applyEmail}?subject=${encodeURIComponent(
                                  job.emailSubject || `Application for ${job.title}`
                                )}`}
                                className="font-semibold text-[#E87817] hover:underline"
                              >
                                {applyEmail}
                              </a>
                            </p>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-3 shrink-0">
                          <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 rounded-full bg-[#14171c] hover:bg-[#E87817] text-white text-xs sm:text-sm font-semibold px-6 py-2.5 transition-colors"
                          >
                            <span>Contact Us</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
