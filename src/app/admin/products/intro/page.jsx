"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  RotateCcw,
  Save,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import TextEditor from "@/components/common/TextEditor";
import {
  useGetProductIntroQuery,
  useUpdateProductIntroMutation,
} from "@/lib/Redux/productsApi";
import { AdminFormSkeleton } from "@/components/common/AdminSkeleton";

const EMPTY_INTRO = {
  infoTag: "",
  heading: "",
  content: "",
  tagline: "",
  galleryTag: "",
  galleryHeading: "",
};

function normalizeIntro(data) {
  return {
    infoTag: data?.infoTag || "",
    heading: data?.heading || "",
    content: data?.content || "",
    tagline: data?.tagline || "",
    galleryTag: data?.galleryTag || "",
    galleryHeading: data?.galleryHeading || "",
  };
}

export default function AdminProductsIntroPage() {
  const { data: fetchedData, isLoading, error: fetchError } = useGetProductIntroQuery();
  const [updateIntro, { isLoading: saving }] = useUpdateProductIntroMutation();

  const [initialData, setInitialData] = useState(EMPTY_INTRO);
  const [formData, setFormData] = useState(EMPTY_INTRO);
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!fetchedData) return;
    const normalized = normalizeIntro(fetchedData);
    setInitialData(normalized);
    setFormData(normalized);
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

  if (isLoading) {
    return <AdminFormSkeleton />;
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      <div>
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#F28C28] transition-colors mb-2"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to All Products</span>
        </Link>
        <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
          Products Intro Section
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Edit the intro content, highlight tagline, and gallery heading on the Our Products page.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Intro Content */}
        <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Intro Content
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="infoTag"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
              >
                Info Tag
              </label>
              <input
                id="infoTag"
                type="text"
                value={formData.infoTag}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, infoTag: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. OUR PRODUCTS"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
              />
            </div>

            <div>
              <label
                htmlFor="heading"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
              >
                Heading
              </label>
              <input
                id="heading"
                type="text"
                value={formData.heading}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, heading: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. Precision-Engineered Components. Quality You Can Trust."
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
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
              placeholder="Write your products overview here..."
            />
          </div>

          <div>
            <label
              htmlFor="tagline"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
            >
              Bottom Tagline
            </label>
            <input
              id="tagline"
              type="text"
              value={formData.tagline}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, tagline: e.target.value }));
                clearMessages();
              }}
              placeholder="e.g. Quality in Every Component. Precision in Every Detail."
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
            />
          </div>
        </div>

        {/* Gallery Section Header */}
        <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Product Gallery Header
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="galleryTag"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
              >
                Info Tag
              </label>
              <input
                id="galleryTag"
                type="text"
                value={formData.galleryTag}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, galleryTag: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. PRECISION MACHINED SOLUTIONS"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
              />
            </div>

            <div>
              <label
                htmlFor="galleryHeading"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
              >
                Heading
              </label>
              <input
                id="galleryHeading"
                type="text"
                value={formData.galleryHeading}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, galleryHeading: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. Precision Components for Industrial Excellence"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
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

