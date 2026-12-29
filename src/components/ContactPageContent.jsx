"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { withBasePath } from "@/lib/basePath";
import SendButton from "@/components/SendButton";

const CAPTCHA_CHARS = "abcdefghjkmnpqrstuvwxyz23456789";

function createCaptchaCode(length = 6) {
  let code = "";
  for (let i = 0; i < length; i += 1) {
    code += CAPTCHA_CHARS[Math.floor(Math.random() * CAPTCHA_CHARS.length)];
  }
  return code;
}

export default function ContactPageContent({ contactData }) {
  const infoTag = contactData?.infoTag || "";
  const heading = contactData?.heading || "";
  const sideHeading = contactData?.sideHeading || "";
  const sideDescription = contactData?.sideDescription || "";
  const address = contactData?.address || "";
  const phone = contactData?.phone || "";
  const mobiles = Array.isArray(contactData?.mobiles) ? contactData.mobiles : [];
  const whatsapp = contactData?.whatsapp || "";
  const emails = Array.isArray(contactData?.emails) ? contactData.emails : [];
  const gstNo = contactData?.gstNo || "";
  const whatsappDigits = whatsapp.replace(/[^\d]/g, "");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [captchaCode, setCaptchaCode] = useState(() => createCaptchaCode());
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaError, setCaptchaError] = useState("");
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);

    // Draw crossing lines
    for (let i = 0; i < 12; i += 1) {
      ctx.strokeStyle = i % 2 === 0 ? "#1a2b5c" : "#4b5563";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(Math.random() * width, Math.random() * height);
      ctx.lineTo(Math.random() * width, Math.random() * height);
      ctx.stroke();
    }

    // Draw CAPTCHA characters
    ctx.font = "bold 24px monospace";
    ctx.textBaseline = "middle";
    const charWidth = (width - 20) / captchaCode.length;
    for (let i = 0; i < captchaCode.length; i += 1) {
      ctx.save();
      const x = 12 + i * charWidth + charWidth / 2;
      const y = height / 2 + (Math.random() * 6 - 3);
      const angle = (Math.random() - 0.5) * 0.25;
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = "#1a2b5c";
      ctx.textAlign = "center";
      ctx.fillText(captchaCode[i], 0, 0);
      ctx.restore();
    }
  }, [captchaCode]);

  const refreshCaptcha = () => {
    setCaptchaCode(createCaptchaCode());
    setCaptchaInput("");
    setCaptchaError("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSend = async () => {
    if (captchaInput.trim().toLowerCase() !== captchaCode.toLowerCase()) {
      const msg = "Incorrect CAPTCHA code. Please try again.";
      setCaptchaError(msg);
      setCaptchaCode(createCaptchaCode());
      setCaptchaInput("");
      throw new Error(msg);
    }
    setCaptchaError("");
    setSubmitError("");
    setSubmitting(true);

    try {
      const res = await fetch(withBasePath("/api/contact/enquiries"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Unable to send your message right now.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="font-main bg-white text-[#1e242b]">
      {/* Page Hero Banner */}
      <section className="relative bg-[#0b1120] text-white pt-20 sm:pt-24 lg:pt-28 pb-8 sm:pb-10 lg:pb-12 overflow-hidden">
        <img
          src={withBasePath("/images/contact.jpg")}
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
            Contact Us
          </h1>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-400 shrink-0">
            <Link href="/" className="hover:text-[#E87817] transition-colors">
              Home
            </Link>
            <span className="text-[#E87817]">/</span>
            <span className="text-white font-medium">Contact Us</span>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="gsap-team-intro-section bg-white py-10 sm:py-12 text-[#1e242b]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Contact Form */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-8 border-t-2 border-dashed border-[#E87817]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#E87817]">
                  {infoTag}
                </span>
              </div>
            <h2 className="gsap-team-intro text-xl sm:text-2xl lg:text-[32px] xl:text-[36px] font-bold tracking-tight text-[#1e242b] leading-tight mb-5">
                {heading}
              </h2>

              {submitted ? (
                <div className="rounded-3xl bg-[#fff7ed] border border-[#E87817]/30 p-8 text-center sm:text-left">
                  <div
                    data-send-target
                    className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#E87817] text-white mb-4"
                  >
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-[#14171c]">Thank You for Reaching Out</h3>
                  <p className="text-sm sm:text-base text-gray-600 mt-2">
                    We have received your enquiry. Our engineering team will review your requirements and get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ firstName: "", lastName: "", email: "", service: "", message: "" });
                      refreshCaptcha();
                    }}
                    className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E87817] hover:underline"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={(e) => e.preventDefault()} className="space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="First Name"
                      required
                      className="w-full rounded-full bg-[#f3f4f6] px-6 py-3.5 text-sm text-[#1e242b] placeholder:text-gray-500 border border-transparent focus:border-[#E87817] focus:bg-white focus:outline-none transition-all"
                    />
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Last Name"
                      required
                      className="w-full rounded-full bg-[#f3f4f6] px-6 py-3.5 text-sm text-[#1e242b] placeholder:text-gray-500 border border-transparent focus:border-[#E87817] focus:bg-white focus:outline-none transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email Address"
                      required
                      className="w-full rounded-full bg-[#f3f4f6] px-6 py-3.5 text-sm text-[#1e242b] placeholder:text-gray-500 border border-transparent focus:border-[#E87817] focus:bg-white focus:outline-none transition-all"
                    />
                    <input
                      type="text"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      placeholder="Services (e.g. CNC / VMC Machining)"
                      className="w-full rounded-full bg-[#f3f4f6] px-6 py-3.5 text-sm text-[#1e242b] placeholder:text-gray-500 border border-transparent focus:border-[#E87817] focus:bg-white focus:outline-none transition-all"
                    />
                  </div>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    rows={5}
                    required
                    className="w-full rounded-3xl bg-[#f3f4f6] px-6 py-4 text-sm text-[#1e242b] placeholder:text-gray-500 border border-transparent focus:border-[#E87817] focus:bg-white focus:outline-none transition-all resize-y"
                  />

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-4">
                      <input
                        type="text"
                        name="captcha"
                        value={captchaInput}
                        onChange={(e) => {
                          setCaptchaInput(e.target.value);
                          if (captchaError) setCaptchaError("");
                        }}
                        placeholder="Enter Code Below"
                        required
                        aria-label="Enter CAPTCHA code"
                        className="w-48 rounded-full bg-[#f3f4f6] px-6 py-3.5 text-sm text-[#1e242b] placeholder:text-gray-500 border border-transparent focus:border-[#E87817] focus:bg-white focus:outline-none transition-all"
                      />
                      <canvas
                        ref={canvasRef}
                        width={140}
                        height={44}
                        aria-label="CAPTCHA image"
                        className="rounded-lg border border-gray-200 bg-white shrink-0"
                      />
                      <button
                        type="button"
                        onClick={refreshCaptcha}
                        className="text-xs sm:text-sm text-gray-600 hover:text-[#E87817] transition-colors cursor-pointer"
                      >
                        Can&apos;t read the image? click here to refresh
                      </button>
                    </div>
                    {captchaError && (
                      <p className="text-xs font-medium text-red-600 pl-2" role="alert">
                        {captchaError}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <p className="text-xs font-medium text-red-600 pl-2" role="alert">
                      {submitError}
                    </p>
                  )}

                  <div className="pt-2">
                    <SendButton
                      onSend={handleSend}
                      onSuccess={() => setSubmitted(true)}
                    />
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Contact Information */}
            <div className="lg:col-span-5 lg:pl-4 space-y-7">
              <div>
                <h2 className="gsap-team-intro text-xl sm:text-2xl lg:text-[25px] xl:text-[30px] font-bold tracking-tight text-[#1e242b] leading-tight mb-5">
                  {sideHeading}
                </h2>
                {sideDescription && (
                  <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                    {sideDescription}
                  </p>
                )}
              </div>

              {/* Location */}
              {address && (
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full border border-[#E87817] text-[#E87817] flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base sm:text-lg font-bold text-[#14171c]">Location</h3>
                    <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                      {address}
                    </p>
                  </div>
                </div>
              )}

              {/* Phone & WhatsApp */}
              {(phone || mobiles.length > 0 || whatsapp) && (
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full border border-[#E87817] text-[#E87817] flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base sm:text-lg font-bold text-[#14171c]">Phone</h3>
                    <div className="text-sm text-gray-600 space-y-1">
                      {phone && (
                        <p>
                          <span className="font-semibold text-[#1e242b]">Phone:</span>{" "}
                          <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="hover:text-[#E87817] transition-colors">
                            {phone}
                          </a>
                        </p>
                      )}
                      {mobiles.length > 0 && (
                        <p>
                          <span className="font-semibold text-[#1e242b]">Mobile:</span>{" "}
                          {mobiles.map((num, idx) => (
                            <span key={`${num}-${idx}`}>
                              {idx > 0 && " / "}
                              <a href={`tel:${num.replace(/[^\d+]/g, "")}`} className="hover:text-[#E87817] transition-colors">
                                {num}
                              </a>
                            </span>
                          ))}
                        </p>
                      )}
                      {whatsapp && (
                        <p>
                          <span className="font-semibold text-[#1e242b]">WhatsApp:</span>{" "}
                          <a
                            href={`https://wa.me/${whatsappDigits}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#E87817] transition-colors"
                          >
                            {whatsapp}
                          </a>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Email & GST */}
              {(emails.length > 0 || gstNo) && (
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full border border-[#E87817] text-[#E87817] flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base sm:text-lg font-bold text-[#14171c]">Email &amp; GST</h3>
                    <div className="text-sm text-gray-600 space-y-1">
                      {emails.map((email, idx) => (
                        <p key={`${email}-${idx}`}>
                          <a href={`mailto:${email}`} className="hover:text-[#E87817] transition-colors">
                            {email}
                          </a>
                        </p>
                      ))}
                      {gstNo && (
                        <p className="pt-1">
                          <span className="font-semibold text-[#1e242b]">GST No:</span> {gstNo}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
