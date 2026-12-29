"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { withBasePath } from "@/lib/basePath";

gsap.registerPlugin(ScrollTrigger);

function getVideoPlayerInfo(rawUrl) {
  const url = (rawUrl || "").trim();
  if (!url) return { type: "video", src: "" };

  // YouTube (watch, youtu.be, shorts, embed)
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch) {
    return {
      type: "iframe",
      src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
    };
  }

  // Vimeo
  const vimeoMatch = url.match(/(?:vimeo\.com\/|player\.vimeo\.com\/video\/)(\d+)/);
  if (vimeoMatch) {
    return {
      type: "iframe",
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  // Google Drive
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (driveMatch) {
    return {
      type: "iframe",
      src: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
    };
  }

  // Dailymotion
  const dmMatch = url.match(/dailymotion\.com\/(?:video|embed\/video)\/([a-zA-Z0-9]+)/);
  if (dmMatch) {
    return {
      type: "iframe",
      src: `https://www.dailymotion.com/embed/video/${dmMatch[1]}?autoplay=1`,
    };
  }

  // Any explicit embed URL
  if (/\/embed(\/|\?|$)/i.test(url)) {
    return { type: "iframe", src: url };
  }

  // Direct video files (.mp4, .webm, .ogg, .mov, or any other link)
  return { type: "video", src: url };
}

function formatDisplayDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return String(dateStr);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default function ActivitiesPageContent({ introData, activitiesData = [] }) {
  const containerRef = useRef(null);
  const events = Array.isArray(activitiesData)
    ? activitiesData.map((a) => ({
        ...a,
        id: a._id || a.id,
        dateLabel: formatDisplayDate(a.date),
        photos: Array.isArray(a.photos) ? a.photos : [],
        videos: Array.isArray(a.videos) ? a.videos : [],
      }))
    : [];
  const listTag = introData?.listTag || "";
  const listHeading = introData?.listHeading || "";
  const introTag = introData?.introTag || "";
  const introHeading = introData?.introHeading || "";
  const introImage = introData?.introImage || "";
  const introCards = [
    introData?.card1,
    introData?.card2,
    introData?.card3,
    introData?.card4,
  ].filter(Boolean);
  const hasEditorialIntro = Boolean(
    introTag || introHeading || introImage || introCards.length > 0
  );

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
        y: 20,
        duration: 0.45,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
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
      <section className="relative bg-[#0b1120] text-white pt-20 sm:pt-24 lg:pt-28 pb-8 sm:pb-10 lg:pb-12 overflow-hidden">
        <img
          src={withBasePath("/images/Milestones2.jpg")}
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
          {(listTag || listHeading) && (
            <div className="mb-8 sm:mb-10">
              {listTag && (
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E87817]">
                    {listTag}
                  </span>
                </div>
              )}
              {listHeading && (
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#14171c]">
                  {listHeading}
                </h3>
              )}
            </div>
          )}

          <div className="gsap-act-list space-y-6">
            {events.map((event) => {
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
                          loading="eager"
                          decoding="sync"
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
                            Date: {event.dateLabel}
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
      {hasEditorialIntro && (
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
            {introTag && (
              <div className="gsap-act-intro flex items-center gap-2.5 mb-3">
                <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E87817]">
                  {introTag}
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Column: Headline & Landscape Image */}
              {(introHeading || introImage) && (
                <div className={`${introCards.length > 0 ? "lg:col-span-5" : "lg:col-span-12"} flex flex-col justify-between gap-6`}>
                  {introHeading && (
                    <h2 className="gsap-act-intro text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
                      {introHeading}
                    </h2>
                  )}

                  {introImage && (
                    <div className="gsap-act-intro rounded-2xl overflow-hidden border border-white/10 aspect-[16/9] bg-[#0b1120] shadow-lg">
                      <img
                        src={introImage}
                        alt={introHeading || "PRECI-MAC Activities"}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Right Column: 2x2 Narrative Cards */}
              {introCards.length > 0 && (
                <div className={`${introHeading || introImage ? "lg:col-span-7" : "lg:col-span-12"} grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5`}>
                  {introCards.map((text, idx) => (
                    <div
                      key={idx}
                      className="gsap-act-intro rounded-2xl bg-white/5 border border-white/10 p-5 sm:p-6 hover:border-[#E87817]/40 transition-colors"
                    >
                      <p className="text-xs sm:text-sm text-gray-300 leading-[1.8]">
                        {text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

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
              {(() => {
                const player = getVideoPlayerInfo(modalEvent.videos[videoIndex]?.src);
                if (player.type === "iframe") {
                  return (
                    <iframe
                      key={player.src}
                      src={player.src}
                      title={modalEvent.videos[videoIndex]?.title || modalEvent.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  );
                }
                return (
                  <video
                    key={player.src}
                    src={player.src}
                    controls
                    autoPlay
                    className="w-full h-full object-contain"
                  />
                );
              })()}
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
