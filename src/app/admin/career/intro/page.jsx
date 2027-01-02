"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  RotateCcw,
  Save,
  CheckCircle2,
  AlertCircle,
  ImagePlus,
  Trash2,
} from "lucide-react";
import TextEditor from "@/components/common/TextEditor";
import {
  useGetCareerIntroQuery,
  useUpdateCareerIntroMutation,
} from "@/lib/Redux/careersApi";
import { AdminFormSkeleton } from "@/components/common/AdminSkeleton";
import { uploadImageFile } from "@/lib/uploadImage";

const EMPTY_INTRO = {
  infoTag: "",
  heading: "",
  content: "",
  image: "",
  growTag: "",
  growHeading: "",
  growDescription: "",
  jobsTag: "",
  jobsHeading: "",
  applyEmail: "",
};

function normalizeIntro(data) {
  return {
    infoTag: data?.infoTag || "",
    heading: data?.heading || "",
    content: data?.content || "",
    image: data?.image || "",
    growTag: data?.growTag || "",
    growHeading: data?.growHeading || "",
    growDescription: data?.growDescription || "",
    jobsTag: data?.jobsTag || "",
    jobsHeading: data?.jobsHeading || "",
    applyEmail: data?.applyEmail || "careers@precimacengineering.com",
  };
}

export default function AdminCareerIntroPage() {
  const { data: fetchedData, isLoading, error: fetchError } = useGetCareerIntroQuery();
  const [updateIntro, { isLoading: saving }] = useUpdateCareerIntroMutation();

  const [initialData, setInitialData] = useState(EMPTY_INTRO);
  const [formData, setFormData] = useState(EMPTY_INTRO);
  const [ready, setReady] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!fetchedData) return;
    const normalized = normalizeIntro(fetchedData);
    setInitialData(normalized);
    setFormData(normalized);
    setReady(true);
  }, [fetchedData]);

  useEffect(() => {
    if (fetchError) {
      setErrorMsg(fetchError?.data?.message || "Unable to load content right now.");
    }
  }, [fetchError]);

  const clearMessages = () => {
    if (savedMsg) setSavedMsg("");
    if (errorMsg) setErrorMsg("");
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    clearMessages();
    try {
      const url = await uploadImageFile(file, {
        oldUrl: formData.image,
        prefix: "career",
      });
      setFormData((prev) => ({ ...prev, image: url }));
    } catch (err) {
      setErrorMsg(err?.message || "Unable to upload image right now.");
    }
    e.target.value = "";
  };

  const handleReset = () => {
    setFormData(initialData);
    clearMessages();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSavedMsg("");
    setErrorMsg("");

    try {
      const updated = await updateIntro(formData).unwrap();
      const normalized = normalizeIntro(updated);
      setInitialData(normalized);
      setFormData(normalized);
      setSavedMsg("Changes saved successfully.");
    } catch (err) {
      setErrorMsg(err?.data?.message || "Unable to save changes right now.");
    }
  };

  if (isLoading || (!ready && !fetchError)) {
    return <AdminFormSkeleton />;
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      <div>
        <Link
          href="/admin/career"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#F28C28] transition-colors mb-2"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to Job Openings</span>
        </Link>
        <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
          Career Intro Section
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Edit the Career page introduction, Grow With Us banner, and job listings header.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Top Intro */}
        <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Career Introduction
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                Info Tag
              </label>
              <input
                type="text"
                value={formData.infoTag}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, infoTag: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. CAREERS AT PRECI-MAC ENGINEERING ENTERPRISES"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                Heading
              </label>
              <input
                type="text"
                value={formData.heading}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, heading: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. Build Your Career. Be Part of Engineering Excellence."
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
              Description Content
            </span>
            <TextEditor
              value={formData.content}
              onChange={(html) => {
                setFormData((prev) => ({ ...prev, content: html }));
                clearMessages();
              }}
              placeholder="Write about careers at PRECI-MAC..."
            />
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
              Right Side Image
            </span>
            {formData.image ? (
              <div className="rounded-xl border border-gray-200 bg-[#F3F5F9]/50 p-3 flex flex-col sm:flex-row sm:items-center gap-4">
                <img
                  src={formData.image}
                  alt="Career intro preview"
                  className="h-28 w-full sm:w-44 rounded-lg object-cover border border-gray-200 bg-white shrink-0"
                />
                <div className="flex flex-wrap items-center gap-2.5">
                  <label className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white hover:border-[#F28C28] px-3 py-2 text-xs font-semibold text-[#15181D] cursor-pointer transition-colors">
                    <ImagePlus size={14} aria-hidden="true" />
                    <span>Change Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setFormData((prev) => ({ ...prev, image: "" }));
                      clearMessages();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 px-3 py-2 text-xs font-semibold text-red-600 cursor-pointer transition-colors"
                  >
                    <Trash2 size={14} aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-200 hover:border-[#F28C28] bg-[#F3F5F9]/50 hover:bg-[#F28C28]/5 py-7 px-4 cursor-pointer transition-colors">
                <ImagePlus size={20} className="text-gray-400" aria-hidden="true" />
                <span className="text-xs font-semibold text-gray-600">
                  Click to upload image
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            )}
            <p className="text-[11px] text-gray-500 mt-1.5">
              Recommended: <span className="font-semibold text-[#15181D]">800 × 600 px</span> (4:3) or <span className="font-semibold text-[#15181D]">800 × 800 px</span> (1:1) &middot; JPG / WebP &middot; Max 500 KB – 1 MB
            </p>
          </div>
        </div>

        {/* Grow With Us Banner */}
        <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Grow With Us Banner
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                Info Tag
              </label>
              <input
                type="text"
                value={formData.growTag}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, growTag: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. GROW WITH US"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                Heading
              </label>
              <input
                type="text"
                value={formData.growHeading}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, growHeading: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. Your Skills. Your Passion. Our Growth Together."
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
              Description
            </label>
            <textarea
              rows={3}
              value={formData.growDescription}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, growDescription: e.target.value }));
                clearMessages();
              }}
              placeholder="Write banner description..."
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white resize-y"
            />
          </div>
        </div>

        {/* Job Openings Header & Send Resume Email */}
        <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Job Openings Header &amp; Email
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                Info Tag
              </label>
              <input
                type="text"
                value={formData.jobsTag}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, jobsTag: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. OPPORTUNITIES"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                Heading
              </label>
              <input
                type="text"
                value={formData.jobsHeading}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, jobsHeading: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. Current Job Openings"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                Send Resume Email
              </label>
              <input
                type="email"
                value={formData.applyEmail ?? ""}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, applyEmail: e.target.value }));
                  clearMessages();
                }}
                placeholder="careers@precimacengineering.com"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>
          </div>
        </div>

        {(savedMsg || errorMsg) && (
          <div
            className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${
              savedMsg
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {savedMsg ? (
              <CheckCircle2 size={16} aria-hidden="true" />
            ) : (
              <AlertCircle size={16} aria-hidden="true" />
            )}
            <span>{savedMsg || errorMsg}</span>
          </div>
        )}

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleReset}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 px-4 py-2.5 text-sm font-semibold text-gray-700 cursor-pointer transition-colors disabled:opacity-50"
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span>Reset</span>
          </button>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#F28C28] hover:bg-[#dc7b1d] px-5 py-2.5 text-sm font-semibold text-white shadow-sm cursor-pointer transition-colors disabled:opacity-60"
          >
            <Save size={15} aria-hidden="true" />
            <span>{saving ? "Saving..." : "Save Changes"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

