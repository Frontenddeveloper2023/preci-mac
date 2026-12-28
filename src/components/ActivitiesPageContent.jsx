"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { withBasePath } from "@/lib/basePath";

gsap.registerPlugin(ScrollTrigger);

const EVENTS = [
  {
    id: "export-excellence",
    title: "All India Certificate of Export Excellence Award & Global Footprint",
    date: "24 October 2025",
    coverImage: withBasePath("/images/Milestones2.jpg"),
    description:
      "Preci-Mac Engineering Enterprises has achieved another significant milestone by receiving the prestigious All India Certificate of Export Excellence Award on 24 October 2025. This recognition highlights the company's outstanding contribution to the export of precision-machined engineering components, hydraulic pump assemblies, and high-integrity castings to international markets. The award reflects the organization's continued commitment to manufacturing excellence, engineering precision, and delivering products that meet the demanding expectations of global customers.\n\nOver the years, Preci-Mac has strengthened its international presence by supplying engineered components to customers across Europe, North America, and Asia. The company's export operations are supported by advanced manufacturing infrastructure, skilled technical professionals, systematic quality inspection procedures, and reliable international logistics. Every component is manufactured with close attention to dimensional accuracy, material integrity, surface finish, and customer-specific engineering requirements.\n\nThe achievement represents the collective efforts of the manufacturing, quality assurance, engineering, and export teams. Through continuous process improvements, disciplined production planning, and strict adherence to international quality expectations, the company continues to build long-term relationships with global OEMs and industrial partners.\n\nReceiving the All India Certificate of Export Excellence Award is an important recognition of Preci-Mac's journey toward becoming a trusted precision engineering partner in the international manufacturing industry. The company remains focused on expanding its global footprint, strengthening export capabilities, and delivering dependable engineering solutions to customers worldwide.",
    photos: [
      {
        src: withBasePath("/images/Milestones2.jpg"),
        caption: "All India Certificate of Export Excellence Award",
      },
      {
        src: withBasePath("/images/Milestones4.jpg"),
        caption: "Precision Components Engineered for Global Markets",
      },
    ],
    videos: [
      {
        title: "Export Excellence Award Highlights",
        duration: "02:05",
        src: "https://www.w3schools.com/html/mov_bbb.mp4",
      },
    ],
  },

  {
    id: "cnc-hydraulic-line",
    title: "Expansion of High-Precision CNC & Hydraulic Pump Manufacturing Line",
    date: "18 January 2026",
    coverImage: withBasePath("/images/Milestones4.jpg"),
    description:
      "Preci-Mac Engineering Enterprises continues to strengthen its manufacturing capabilities through the expansion and modernization of its high-precision CNC and hydraulic pump manufacturing line. This development represents an important step toward improving production efficiency, machining consistency, and the ability to manufacture complex engineering components for demanding industrial applications.\n\nThe expanded manufacturing infrastructure incorporates advanced CNC and VMC machining facilities, specialized cutting tools, custom-designed fixtures, and optimized production processes. These capabilities support the machining of intricate hydraulic gear pump end covers, precision-machined housings, and other critical alloy components that require strict dimensional control and repeatable manufacturing accuracy.\n\nModern machining operations require more than advanced equipment. They depend on carefully planned tooling strategies, controlled machining parameters, effective tool-wear monitoring, and systematic inspection procedures. Preci-Mac focuses on integrating these manufacturing practices into its production workflow to maintain component consistency and minimize unnecessary production variations.\n\nThe manufacturing line expansion also supports improved material handling, streamlined production movement, and better coordination between machining and quality inspection activities. These improvements help the organization manage production requirements while maintaining its focus on engineering precision and product reliability.\n\nWith continuous investments in manufacturing technology and process optimization, Preci-Mac aims to strengthen its position as a dependable supplier of hydraulic pump components and precision-engineered products. The company remains committed to developing advanced machining capabilities that support evolving customer requirements across global industrial markets.",
    photos: [
      {
        src: withBasePath("/images/Milestones4.jpg"),
        caption: "High-Precision CNC Machining Infrastructure",
      },
      {
        src: withBasePath("/images/Milestones3.jpg"),
        caption: "Hydraulic Gear Pump End Cover Production Cell",
      },
    ],
    videos: [
      {
        title: "CNC & Hydraulic Line Highlights",
        duration: "02:30",
        src: "https://www.w3schools.com/html/mov_bbb.mp4",
      },
    ],
  },

  {
    id: "exotic-alloys",
    title: "Production Advancements in Inconel, Monel, Titanium & Special Alloys",
    date: "12 September 2025",
    coverImage: withBasePath("/images/Milestones1.jpg"),
    description:
      "Preci-Mac Engineering Enterprises continues to advance its material processing and precision machining capabilities with a growing focus on exotic alloys and specialized engineering materials, including Inconel, Monel, Titanium, and high-performance alloy steels. These materials are widely used in industries where components must withstand demanding operating environments, including high temperatures, corrosion exposure, mechanical stress, and challenging service conditions.\n\nMachining these advanced materials requires specialized engineering knowledge, carefully selected cutting tools, controlled machining parameters, and effective thermal management. Unlike conventional engineering materials, superalloys and titanium grades can present significant machining challenges due to their strength, work-hardening characteristics, and heat concentration during cutting operations. Maintaining dimensional accuracy and surface integrity therefore requires a systematic approach throughout the manufacturing process.\n\nAt Preci-Mac, material selection and machining strategies are considered according to the specific requirements of each component and application. The company's engineering and manufacturing teams focus on appropriate tooling geometries, machining process optimization, material traceability, and dimensional inspection to support consistent component quality.\n\nThe expansion of these capabilities creates opportunities to serve a broader range of engineering applications, particularly in aerospace-related manufacturing, hydraulic systems, heavy industrial equipment, and other specialized sectors. Each application demands careful attention to material properties, component geometry, and customer-defined technical specifications.\n\nBy continuously developing its expertise in advanced materials and precision machining, Preci-Mac aims to deliver dependable engineering components that meet challenging industrial requirements. This ongoing development reinforces the company's commitment to manufacturing innovation, technical capability, and long-term growth in specialized engineering markets.",
    photos: [
      {
        src: withBasePath("/images/Milestones1.jpg"),
        caption: "Exotic Alloys and Advanced Metallurgy Capabilities",
      },
      {
        src: withBasePath("/images/Milestones2.jpg"),
        caption: "Special Alloy Components & Surface Integrity",
      },
    ],
    videos: [
      {
        title: "Exotic Metallurgy & Machining",
        duration: "01:55",
        src: "https://www.w3schools.com/html/movie.mp4",
      },
    ],
  },

  {
    id: "iso-quality-assurance",
    title: "ISO 9001:2015 Quality Management System & Auditing Benchmarks",
    date: "15 November 2025",
    coverImage: withBasePath("/images/Milestones3.jpg"),
    description:
      "Quality assurance remains a fundamental part of the manufacturing philosophy at Preci-Mac Engineering Enterprises. The company's quality management approach focuses on maintaining consistent production standards, improving manufacturing processes, and ensuring that precision-engineered components meet applicable technical specifications and customer expectations.\n\nThe organization's quality-focused manufacturing activities involve structured inspection procedures, dimensional verification, material checks, process monitoring, and systematic documentation throughout different stages of production. These activities help identify potential deviations, maintain manufacturing consistency, and support reliable delivery of precision components for industrial applications.\n\nParticular attention is given to dimensional accuracy and product conformity. Inspection activities may include precision measuring instruments, component verification, metallurgical evaluation where required, and coordinate measuring machine (CMM) inspections for complex geometries. These processes support the verification of critical dimensions, tolerances, and other customer-specific requirements before products proceed to final acceptance.\n\nPreci-Mac also emphasizes the importance of continuous improvement through process reviews, internal quality checks, corrective actions, and manufacturing performance evaluation. Alignment with relevant technical standards and customer specifications, including applicable ASTM, DIN, BIS, and JIS requirements, forms an important part of its quality-focused operations.\n\nThe ISO 9001:2015 quality management framework provides a structured approach to process consistency, operational control, documentation, and customer satisfaction. Through disciplined quality management practices and continuous development of inspection capabilities, Preci-Mac aims to maintain dependable manufacturing performance and strengthen customer confidence.\n\nThe company's commitment to quality extends beyond final product inspection. It is reflected in production planning, engineering decisions, workforce involvement, and the continuous improvement of manufacturing operations.",
    photos: [
      {
        src: withBasePath("/images/Milestones3.jpg"),
        caption: "ISO 9001:2015 Quality Assurance System",
      },
      {
        src: withBasePath("/images/Milestones4.jpg"),
        caption: "Dimensional Inspection & Quality Auditing",
      },
    ],
    videos: [
      {
        title: "Quality Assurance & Auditing",
        duration: "01:40",
        src: "https://www.w3schools.com/html/movie.mp4",
      },
    ],
  },
];

export default function ActivitiesPageContent() {
  const containerRef = useRef(null);
  const [expandedId, setExpandedId] = useState(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [modalEvent, setModalEvent] = useState(null);
  const [videoIndex, setVideoIndex] = useState(0);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gsap-act-intro", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-act-intro-section",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".gsap-act-card", {
        y: 24,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gsap-act-list",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const openVideoModal = (event, startIdx = 0) => {
    setModalEvent(event);
    setVideoIndex(startIdx);
    setVideoModalOpen(true);
  };

  const prevVideo = () => {
    if (!modalEvent?.videos?.length) return;
    const total = modalEvent.videos.length;
    setVideoIndex((prev) => (prev - 1 + total) % total);
  };

  const nextVideo = () => {
    if (!modalEvent?.videos?.length) return;
    const total = modalEvent.videos.length;
    setVideoIndex((prev) => (prev + 1) % total);
  };

  const openPhotoModal = (event, startIdx = 0) => {
    if (!event?.photos?.length) return;
    setModalEvent(event);
    setPhotoIndex(startIdx);
    setPhotoModalOpen(true);
  };

  const prevPhoto = () => {
    if (!modalEvent?.photos?.length) return;
    const total = modalEvent.photos.length;
    setPhotoIndex((prev) => (prev - 1 + total) % total);
  };

  const nextPhoto = () => {
    if (!modalEvent?.photos?.length) return;
    const total = modalEvent.photos.length;
    setPhotoIndex((prev) => (prev + 1) % total);
  };

  return (
    <main ref={containerRef} className="font-main bg-white text-[#1e242b] overflow-x-clip">
      {/* Page Hero Banner */}
      <section
        className="relative bg-cover bg-center bg-no-repeat text-white pt-20 sm:pt-24 lg:pt-28 pb-8 sm:pb-10 lg:pb-12 overflow-hidden"
        style={{ backgroundImage: `url('${withBasePath("/images/Milestones2.jpg")}')` }}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[#0b1120]/75"
          aria-hidden="true"
        />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-lg sm:text-2xl lg:text-3xl font-extrabold tracking-tight">
            Activities
          </h1>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-400 shrink-0">
            <Link href="/" className="hover:text-[#E87817] transition-colors">
              Home
            </Link>
            <span className="text-[#E87817]">/</span>
            <span className="text-white font-medium">Activities</span>
          </div>
        </div>
      </section>

      {/* Events List Section: Photo | EVENT TITLE & Description + View button */}
      <section id="events-list" className="gsap-team-intro-section bg-white py-8 sm:py-10 text-[#1e242b]">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 88% 30%, rgba(232, 120, 23, 0.08) 0%, rgba(232, 120, 23, 0.02) 35%, transparent 65%)",
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E87817]">
                Event Highlights
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#14171c]">
              Moments, Milestones &amp; Gatherings
            </h3>
          </div>

          <div className="gsap-act-list space-y-6">
            {EVENTS.map((event) => {
              const isExpanded = expandedId === event.id;
              return (
                <article
                  key={event.id}
                  className="gsap-act-card rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                >
                  {/* Main Row: Photo | EVENT TITLE & Description + View Button */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-5 sm:p-6 items-center">
                    {/* Photo */}
                    <div className="md:col-span-4 lg:col-span-3">
                      <button
                        type="button"
                        onClick={() => openPhotoModal(event, 0)}
                        aria-label={`View ${event.title} photos`}
                        className="group relative block w-full rounded-xl overflow-hidden bg-[#14171c] aspect-[16/10] cursor-pointer"
                      >
                        <img
                          src={event.coverImage}
                          alt={event.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute bottom-2 right-2 rounded-full bg-black/70 text-white text-[11px] font-medium px-2.5 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          View Photo
                        </span>
                      </button>
                    </div>

                    {/* EVENT TITLE & Description + View Button */}
                    <div className="md:col-span-8 lg:col-span-9 flex flex-col justify-between gap-4">
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#E87817] bg-[#E87817]/10 px-3 py-1 rounded-full">
                            Date: {event.date}
                          </span>
                          <span className="text-xs text-gray-500">
                            {event.photos.length} {event.photos.length === 1 ? "Photo" : "Photos"} • {event.videos.length} {event.videos.length === 1 ? "Video" : "Videos"}
                          </span>
                        </div>

                        <h4 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#14171c]">
                          {event.title}
                        </h4>

                        <p className="text-xs sm:text-sm lg:text-[15px] text-gray-600 leading-[1.75] line-clamp-2">
                          {event.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => toggleExpand(event.id)}
                          aria-expanded={isExpanded}
                          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer shrink-0 ${
                            isExpanded
                              ? "bg-[#14171c] text-white hover:bg-[#E87817]"
                              : "bg-[#E87817] text-white hover:bg-[#cf6710] shadow-sm shadow-[#E87817]/30"
                          }`}
                        >
                          <span>{isExpanded ? "Hide Photos & Videos" : "View"}</span>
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
                    </div>
                  </div>

                  {/* Expanded Photos & Videos Drawer */}
                  {isExpanded && (
                    <div className="border-t border-gray-200 bg-[#f8f9fa] p-5 sm:p-6 space-y-6">
                      {/* Photos */}
                      {event.photos.length > 0 && (
                        <div>
                          <h5 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 text-center">
                            Photographs
                          </h5>
                          <div className="flex flex-wrap justify-center gap-4">
                            {event.photos.map((photo, pIdx) => (
                              <button
                                key={`${event.id}-photo-${pIdx}`}
                                type="button"
                                onClick={() => openPhotoModal(event, pIdx)}
                                className="group w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.75rem)] max-w-sm text-left rounded-xl overflow-hidden bg-white border border-gray-200 shadow-sm hover:border-[#E87817] transition-colors cursor-pointer"
                              >
                                <div className="relative aspect-[16/10] bg-[#14171c] overflow-hidden">
                                  <img
                                    src={photo.src}
                                    alt={photo.caption}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                  />
                                </div>
                                {photo.caption && (
                                  <p className="px-3.5 py-2.5 text-xs font-medium text-[#1e242b] group-hover:text-[#E87817] transition-colors text-center">
                                    {photo.caption}
                                  </p>
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Videos */}
                      {event.videos.length > 0 && (
                        <div>
                          <h5 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 text-center">
                            Videos
                          </h5>
                          <div className="flex flex-wrap justify-center gap-4">
                            {event.videos.map((video, vIdx) => (
                              <button
                                key={`${event.id}-video-${vIdx}`}
                                type="button"
                                onClick={() => openVideoModal(event, vIdx)}
                                className="group w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.75rem)] max-w-sm text-left rounded-xl overflow-hidden bg-[#14171c] text-white border border-gray-800 shadow-sm hover:border-[#E87817] transition-colors cursor-pointer"
                              >
                                <div className="relative aspect-[16/10] overflow-hidden">
                                  <img
                                    src={event.coverImage}
                                    alt={video.title}
                                    className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-300"
                                  />
                                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/20 transition-colors">
                                    <span className="w-12 h-12 rounded-full bg-[#E87817] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                      <svg
                                        className="w-5 h-5 translate-x-0.5"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        aria-hidden="true"
                                      >
                                        <polygon points="6 4 20 12 6 20 6 4" />
                                      </svg>
                                    </span>
                                  </div>
                                  {video.duration && (
                                    <span className="absolute bottom-2 right-2 rounded bg-black/75 px-2 py-0.5 text-[11px] font-medium text-white">
                                      {video.duration}
                                    </span>
                                  )}
                                </div>
                                <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                                  <span className="text-xs font-semibold truncate">
                                    {video.title}
                                  </span>
                                  <span className="text-[11px] font-semibold text-[#E87817] shrink-0">
                                    Play
                                  </span>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Intro Section */}
      <section className="gsap-act-intro-section relative bg-[#14171c] text-white py-12 sm:py-16 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 15% 20%, rgba(232, 120, 23, 0.14) 0%, transparent 45%), radial-gradient(circle at 85% 80%, rgba(232, 120, 23, 0.1) 0%, transparent 45%)",
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gsap-act-intro flex items-center gap-2.5 mb-3">
            <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E87817]">
              Company Activities
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Headline & Landscape Image */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <h2 className="gsap-act-intro text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
                Celebrating Moments. Connecting People. Creating Milestones.
              </h2>

              <div className="gsap-act-intro rounded-2xl overflow-hidden border border-white/10 aspect-[16/9] bg-[#0b1120] shadow-lg">
                <img
                  src={withBasePath("/images/Milestones3.jpg")}
                  alt="PRECI-MAC Engineering Enterprises Activities"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Column: 2x2 Narrative Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="gsap-act-intro rounded-2xl bg-white/5 border border-white/10 p-5 sm:p-6 hover:border-[#E87817]/40 transition-colors">
                <p className="text-xs sm:text-sm text-gray-300 leading-[1.8]">
                  At <strong className="text-white font-semibold">PRECI-MAC ENGINEERING ENTERPRISES</strong>, we believe that every event is an opportunity to connect, share knowledge, celebrate achievements and strengthen relationships.
                </p>
              </div>

              <div className="gsap-act-intro rounded-2xl bg-white/5 border border-white/10 p-5 sm:p-6 hover:border-[#E87817]/40 transition-colors">
                <p className="text-xs sm:text-sm text-gray-300 leading-[1.8]">
                  From industry events/activities and professional gatherings to company celebrations and special occasions, each experience reflects our commitment to collaboration, teamwork and continuous growth.
                </p>
              </div>

              <div className="gsap-act-intro rounded-2xl bg-white/5 border border-white/10 p-5 sm:p-6 hover:border-[#E87817]/40 transition-colors">
                <p className="text-xs sm:text-sm text-gray-300 leading-[1.8]">
                  Our events bring together employees, business associates, customers and industry professionals, creating valuable opportunities to exchange ideas, build connections and celebrate shared accomplishments.
                </p>
              </div>

              <div className="gsap-act-intro rounded-2xl bg-white/5 border border-white/10 p-5 sm:p-6 hover:border-[#E87817]/40 transition-colors">
                <p className="text-xs sm:text-sm text-gray-300 leading-[1.8]">
                  Explore our event highlights through photographs and videos that capture the memorable moments, experiences and milestones of our journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Popup Modal with Left/Right Slide Controls */}
      {photoModalOpen && modalEvent?.photos?.length > 0 && (
        <div
          className="fixed inset-0 z-[1000] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${modalEvent.title} Photo Gallery`}
        >
          <div className="relative w-full max-w-4xl rounded-3xl bg-[#14171c] border border-white/10 p-4 sm:p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E87817]">
                  {modalEvent.title}
                </p>
                <h4 className="text-base sm:text-lg font-bold text-white">
                  {modalEvent.photos[photoIndex]?.caption || "Event Photograph"}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setPhotoModalOpen(false)}
                aria-label="Close photo modal"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E87817] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-black aspect-video">
              <img
                key={modalEvent.photos[photoIndex]?.src}
                src={modalEvent.photos[photoIndex]?.src}
                alt={modalEvent.photos[photoIndex]?.caption || modalEvent.title}
                className="w-full h-full object-contain"
              />
            </div>

            {modalEvent.photos.length > 1 && (
              <div className="mt-4 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={prevPhoto}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#E87817] text-white text-xs font-semibold px-4 py-2 transition-colors cursor-pointer"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                  <span>Prev Photo</span>
                </button>
                <span className="text-xs text-gray-400">
                  {photoIndex + 1} / {modalEvent.photos.length}
                </span>
                <button
                  type="button"
                  onClick={nextPhoto}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#E87817] text-white text-xs font-semibold px-4 py-2 transition-colors cursor-pointer"
                >
                  <span>Next Photo</span>
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Video Popup Modal with Left/Right Slide Controls */}
      {videoModalOpen && modalEvent?.videos?.length > 0 && (
        <div
          className="fixed inset-0 z-[1000] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${modalEvent.title} Video Player`}
        >
          <div className="relative w-full max-w-4xl rounded-3xl bg-[#14171c] border border-white/10 p-4 sm:p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E87817]">
                  {modalEvent.title}
                </p>
                <h4 className="text-base sm:text-lg font-bold text-white">
                  {modalEvent.videos[videoIndex]?.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Close video modal"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E87817] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-black aspect-video">
              <video
                key={modalEvent.videos[videoIndex]?.src}
                src={modalEvent.videos[videoIndex]?.src}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </div>

            {modalEvent.videos.length > 1 && (
              <div className="mt-4 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={prevVideo}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#E87817] text-white text-xs font-semibold px-4 py-2 transition-colors cursor-pointer"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                  <span>Prev Video</span>
                </button>
                <span className="text-xs text-gray-400">
                  {videoIndex + 1} / {modalEvent.videos.length}
                </span>
                <button
                  type="button"
                  onClick={nextVideo}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#E87817] text-white text-xs font-semibold px-4 py-2 transition-colors cursor-pointer"
                >
                  <span>Next Video</span>
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
