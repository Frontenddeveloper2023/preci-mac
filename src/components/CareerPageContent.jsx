"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { withBasePath } from "@/lib/basePath";

gsap.registerPlugin(ScrollTrigger);

const JOB_OPENINGS = [
  {
    id: "cnc-vmc-operator",
    title: "CNC / VMC Machine Operator",
    department: "Manufacturing",
    type: "Full-time",
    experience: "1–3 Years Experience",
    description:
      "We are looking for a skilled CNC / VMC Machine Operator to operate and monitor CNC/VMC machines for precision component manufacturing while maintaining production quality and accuracy.",
    responsibilities: [
      "Operate CNC / VMC machines as per production requirements.",
      "Read and interpret engineering drawings and technical specifications.",
      "Perform machine setup, tool selection and basic adjustments.",
      "Monitor machining operations and ensure dimensional accuracy.",
      "Conduct routine machine checks and maintain workplace safety.",
      "Coordinate with the production and quality teams.",
    ],
    qualifications: [
      "ITI / Diploma in Mechanical Engineering or equivalent qualification.",
      "1–3 years of relevant experience preferred.",
      "Freshers with relevant technical knowledge may also apply.",
    ],
    skills: [
      "Knowledge of CNC / VMC machine operations.",
      "Ability to read engineering drawings.",
      "Basic understanding of measuring instruments such as Vernier Calipers and Micrometers.",
      "Knowledge of machining processes and production standards.",
      "Attention to detail and problem-solving ability.",
    ],
    emailSubject: "Application for CNC / VMC Machine Operator Position",
  },
  {
    id: "quality-control-inspector",
    title: "Quality Control Inspector",
    department: "Quality Assurance",
    type: "Full-time",
    experience: "1–3 Years Experience",
    description:
      "We are seeking a detail-oriented Quality Control Inspector to ensure that manufactured components meet specified quality standards, dimensional tolerances and customer requirements.",
    responsibilities: [
      "Inspect incoming raw materials and finished components.",
      "Perform dimensional and visual inspections.",
      "Read and interpret engineering drawings.",
      "Use precision measuring instruments for inspection.",
      "Maintain inspection reports and quality documentation.",
      "Identify non-conforming products and coordinate corrective actions.",
      "Support quality assurance processes and continuous improvement activities.",
    ],
    qualifications: [
      "Diploma / B.E. in Mechanical Engineering or equivalent qualification.",
      "1–3 years of experience in quality inspection or manufacturing preferred.",
      "Knowledge of precision engineering and machining processes.",
    ],
    skills: [
      "Knowledge of Vernier Calipers, Micrometers, Height Gauges and other measuring instruments.",
      "Understanding of engineering drawings and dimensional tolerances.",
      "Basic knowledge of ISO 9001 quality management systems.",
      "Inspection reporting and documentation skills.",
      "Good analytical and observation skills.",
    ],
    emailSubject: "Application for Quality Control Inspector Position",
  },
];

export default function CareerPageContent() {
  const containerRef = useRef(null);
  const [expandedJobId, setExpandedJobId] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gsap-career-intro", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-career-intro-section",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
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
      <section
        className="relative bg-cover bg-center bg-no-repeat text-white pt-20 sm:pt-24 lg:pt-28 pb-8 sm:pb-10 lg:pb-12 overflow-hidden"
        style={{ backgroundImage: `url('${withBasePath("/images/Milestones4.jpg")}')` }}
      >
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
      <section className="gsap-career-intro-section relative bg-white pt-8 pb-12 sm:pt-10 sm:pb-14">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gsap-career-intro flex items-center gap-2.5 mb-3">
            <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E87817]">
              Careers at PRECI-MAC ENGINEERING ENTERPRISES
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Title & Description */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <h2 className="gsap-career-intro text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#14171c] leading-tight mb-6">
                Build Your Career. Be Part of Engineering Excellence.
              </h2>

              <div className="gsap-career-intro space-y-4 text-sm sm:text-base text-gray-600 leading-[1.8]">
                <p>
                  At <strong className="text-[#14171c] font-semibold">PRECI-MAC ENGINEERING ENTERPRISES</strong>, we believe that our people are the driving force behind our growth and success. Since our establishment in 2001, we have continuously focused on engineering excellence, quality, innovation and customer satisfaction.
                </p>
                <p>
                  We provide an environment where knowledge, technical expertise and individual contributions are valued. Our commitment to quality and continuous improvement creates opportunities for individuals to learn, develop their skills and contribute to meaningful engineering work.
                </p>
                <p>
                  Whether you are an experienced professional or a motivated individual beginning your career, we welcome passionate people who are eager to take on challenges, grow professionally and become part of our journey.
                </p>
              </div>
            </div>

            {/* Right Column: Aligned Image */}
            <div className="lg:col-span-5">
              <div className="gsap-career-intro relative h-full min-h-[260px] rounded-2xl overflow-hidden border border-gray-200 bg-[#14171c] shadow-lg">
                <img
                  src={withBasePath("/images/career.png")}
                  alt="Engineering Excellence at PRECI-MAC Engineering Enterprises"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grow With Us Section */}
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
              <div className="gsap-career-grow flex items-center gap-2.5">
                <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E87817]">
                  Grow With Us
                </span>
              </div>
              <h2 className="gsap-career-grow text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Your Skills. Your Passion. Our Growth Together.
              </h2>
              <p className="gsap-career-grow text-sm sm:text-base text-gray-300 leading-[1.8]">
                We are always interested in connecting with talented, dedicated and enthusiastic individuals who share our passion for engineering and quality.
              </p>
              <p className="gsap-career-grow text-sm sm:text-base text-gray-300 leading-[1.8]">
                Explore our current openings and take the next step towards building a rewarding career with PRECI-MAC ENGINEERING ENTERPRISES.
              </p>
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

      {/* Current Job Openings Section */}
      <section id="current-openings" className="relative bg-[#f8f9fa] pt-8 pb-12 sm:pt-10 sm:pb-14 scroll-mt-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E87817]">
                Opportunities
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#14171c]">
              Current Job Openings
            </h2>
          </div>

          <div className="gsap-career-jobs-list space-y-6">
            {JOB_OPENINGS.map((job) => {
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
                        </div>
                        <div className="flex flex-wrap items-center gap-3 shrink-0">
                          <a
                            href={`mailto:careers@precimacengineering.com?subject=${encodeURIComponent(
                              job.emailSubject
                            )}`}
                            className="inline-flex items-center gap-2 rounded-full bg-[#E87817] hover:bg-[#cf6710] text-white text-xs sm:text-sm font-semibold px-6 py-2.5 shadow-sm shadow-[#E87817]/30 transition-colors"
                          >
                            <span>Send Resume</span>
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
                              <line x1="7" y1="17" x2="17" y2="7" />
                              <polyline points="7 7 17 7 17 17" />
                            </svg>
                          </a>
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
