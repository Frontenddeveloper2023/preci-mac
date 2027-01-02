"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  RotateCcw,
  Save,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  ImagePlus,
} from "lucide-react";
import {
  useGetAboutContentQuery,
  useUpdateAboutSectionMutation,
} from "@/lib/Redux/aboutApi";
import { AdminFormSkeleton } from "@/components/common/AdminSkeleton";
import { uploadImageFile } from "@/lib/uploadImage";

const EMPTY_QUALITY = {
  infoTag: "",
  heading: "",
  description: "",
  points: [],
  isoTag: "",
  isoTitle: "",
  mainImage: "",
  topImage: "",
  bottomImage: "",
};

function normalizeQuality(data) {
  return {
    infoTag: data?.infoTag || "",
    heading: data?.heading || "",
    description: data?.description || "",
    points: Array.isArray(data?.points) ? data.points : [],
    isoTag: data?.isoTag || "",
    isoTitle: data?.isoTitle || "",
    mainImage: data?.mainImage || "",
    topImage: data?.topImage || "",
    bottomImage: data?.bottomImage || "",
  };
}

export default function AdminAboutQualityPage() {
  const {
    data: fetchedData,
    isLoading: loading,
    error: fetchError,
  } = useGetAboutContentQuery(undefined, {
    selectFromResult: ({ data, isLoading, error }) => ({
      data: data?.quality,
      isLoading,
      error,
    }),
  });
  const [updateSection, { isLoading: saving }] = useUpdateAboutSectionMutation();

  const [initialData, setInitialData] = useState(EMPTY_QUALITY);
  const [formData, setFormData] = useState(EMPTY_QUALITY);
  const [newPoint, setNewPoint] = useState("");
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!fetchedData) return;
    const normalized = normalizeQuality(fetchedData);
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    clearMessages();
  };

  const handleAddPoint = () => {
    const trimmed = newPoint.trim();
    if (!trimmed) return;
    setFormData((prev) => ({ ...prev, points: [...prev.points, trimmed] }));
    setNewPoint("");
    clearMessages();
  };

  const handlePointChange = (index, value) => {
    setFormData((prev) => ({
      ...prev,
      points: prev.points.map((pt, idx) => (idx === index ? value : pt)),
    }));
    clearMessages();
  };

  const handleRemovePoint = (index) => {
    setFormData((prev) => ({
      ...prev,
      points: prev.points.filter((_, idx) => idx !== index),
    }));
    clearMessages();
  };

  const handleImageUpload = async (slotKey, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    clearMessages();
    try {
      const url = await uploadImageFile(file, {
        oldUrl: formData[slotKey],
        prefix: "about-quality",
      });
      setFormData((prev) => ({
        ...prev,
        [slotKey]: url,
      }));
    } catch (err) {
      setErrorMsg(err?.message || "Unable to upload image right now.");
    }
    e.target.value = "";
  };

  const handleReset = () => {
    setFormData(initialData);
    setNewPoint("");
    clearMessages();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSavedMsg("");
    setErrorMsg("");

    const payload = {
      ...formData,
      points: formData.points.map((p) => p.trim()).filter(Boolean),
    };

    try {
      const updated = await updateSection({
        section: "quality",
        data: payload,
      }).unwrap();
      const normalized = normalizeQuality(updated);
      setInitialData(normalized);
      setFormData(normalized);
      setSavedMsg("Changes saved successfully.");
    } catch (err) {
      setErrorMsg(err?.data?.message || "Unable to save changes right now.");
    }
  };

  if (loading) {
    return <AdminFormSkeleton cardCount={3} />;
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      <div>
        <Link
          href="/admin/about"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#F28C28] transition-colors mb-2"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to About Sections</span>
        </Link>
        <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
          Quality Standards
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Edit the quality commitment text, checklist points, ISO certification box, and collage images.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Main Content */}
        <div className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Section Content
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
                name="infoTag"
                type="text"
                value={formData.infoTag}
                onChange={handleChange}
                placeholder="e.g. QUALITY STANDARDS"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15 transition-all"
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
                name="heading"
                type="text"
                value={formData.heading}
                onChange={handleChange}
                placeholder="e.g. Our Commitment to Quality"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15 transition-all"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              value={formData.description}
              onChange={handleChange}
              placeholder="Write quality commitment overview..."
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15 transition-all resize-y"
            />
          </div>

          {/* Checklist Points */}
          <div className="space-y-2.5 pt-1">
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-600">
              Quality Points ({formData.points.length})
            </span>

            {formData.points.map((point, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <span className="mt-2.5 w-2 h-2 rounded-full bg-[#F28C28] shrink-0" aria-hidden="true" />
                <textarea
                  rows={2}
                  value={point}
                  onChange={(e) => handlePointChange(idx, e.target.value)}
                  className="flex-1 rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-3.5 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15 resize-y"
                />
                <button
                  type="button"
                  onClick={() => handleRemovePoint(idx)}
                  aria-label="Remove point"
                  className="mt-1 p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 cursor-pointer transition-colors"
                >
                  <Trash2 size={15} aria-hidden="true" />
                </button>
              </div>
            ))}

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <input
                type="text"
                value={newPoint}
                onChange={(e) => setNewPoint(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddPoint();
                  }
                }}
                placeholder="Add a quality commitment point..."
                className="flex-1 rounded-xl border border-dashed border-gray-300 bg-white px-3.5 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:ring-2 focus:ring-[#F28C28]/15"
              />
              <button
                type="button"
                onClick={handleAddPoint}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#15181D] hover:bg-[#F28C28] px-4 py-2 text-xs font-semibold text-white cursor-pointer transition-colors shrink-0"
              >
                <Plus size={14} aria-hidden="true" />
                <span>Add Point</span>
              </button>
            </div>
          </div>
        </div>

        {/* ISO Certification Box & Quality Collage Images */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left: ISO Certification Box */}
          <div className="lg:col-span-5 rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-6 shadow-[0_2px_10px_rgba(21,24,29,0.05)] flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
                ISO Certification Box
              </h3>

              <div>
                <label
                  htmlFor="isoTag"
                  className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
                >
                  Certification Tag
                </label>
                <input
                  id="isoTag"
                  name="isoTag"
                  type="text"
                  value={formData.isoTag}
                  onChange={handleChange}
                  placeholder="e.g. ISO 9001:2015"
                  className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="isoTitle"
                  className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
                >
                  Title
                </label>
                <input
                  id="isoTitle"
                  name="isoTitle"
                  type="text"
                  value={formData.isoTitle}
                  onChange={handleChange}
                  placeholder="e.g. Certified Quality Management System"
                  className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
                />
              </div>
            </div>

            {/* Live ISO Box Preview */}
            <div className="rounded-xl border border-[#1e242b]/80 bg-[#f8fafc] p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#F28C28] truncate">
                  {formData.isoTag || "ISO 9001:2015"}
                </span>
                <span className="block text-xs sm:text-sm font-semibold text-[#15181D] truncate mt-0.5">
                  {formData.isoTitle || "Certified Quality Management System"}
                </span>
              </div>
              <span className="w-9 h-9 rounded-full bg-[#F28C28]/10 text-[#F28C28] flex items-center justify-center shrink-0 font-bold text-[11px]">
                ISO
              </span>
            </div>
          </div>

          {/* Right: Quality Collage Images in Exact Website Position */}
          <div className="lg:col-span-7 rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-6 shadow-[0_2px_10px_rgba(21,24,29,0.05)] flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
                Quality Collage Images
              </h3>
              <span className="text-[11px] text-gray-400">
                Click any shape to upload
              </span>
            </div>
            <p className="text-[11px] text-gray-500 leading-snug -mt-2">
              Main Oval: <span className="font-semibold text-[#15181D]">600 × 800 px</span> (3:4) &middot; Circles: <span className="font-semibold text-[#15181D]">500 × 500 px</span> (1:1) &middot; Max 500 KB – 1 MB
            </p>

            <div className="flex-1 flex items-center justify-center py-2">
              <div className="relative w-full max-w-[380px] h-[270px] sm:h-[310px]">
                {/* Main Left Tall Oval */}
                <div className="group absolute left-0 top-3 bottom-3 w-[62%]">
                  <label className="relative block w-full h-full rounded-full overflow-hidden border-4 border-white shadow-lg bg-[#F3F5F9] cursor-pointer">
                    {formData.mainImage ? (
                      <>
                        <img
                          src={formData.mainImage}
                          alt="Main oval image"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1 text-white">
                          <ImagePlus size={18} aria-hidden="true" />
                          <span className="text-[11px] font-semibold">Change</span>
                        </div>
                      </>
                    ) : (
                      <div className="w-full h-full border-2 border-dashed border-gray-300 group-hover:border-[#F28C28] rounded-full flex flex-col items-center justify-center gap-1.5 text-gray-400 group-hover:text-[#F28C28] transition-colors px-4 text-center">
                        <ImagePlus size={20} aria-hidden="true" />
                        <span className="text-[11px] font-semibold">Main Image</span>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload("mainImage", e)}
                      className="hidden"
                    />
                  </label>
                  {formData.mainImage && (
                    <button
                      type="button"
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, mainImage: "" }));
                        clearMessages();
                      }}
                      aria-label="Remove main image"
                      className="absolute top-3 left-6 z-10 p-1.5 rounded-full bg-red-600 text-white shadow hover:bg-red-700 cursor-pointer transition-colors"
                    >
                      <Trash2 size={12} aria-hidden="true" />
                    </button>
                  )}
                </div>

                {/* Top-Right Circle */}
                <div className="group absolute right-0 top-0 w-[44%] aspect-square z-10">
                  <label className="relative block w-full h-full rounded-full overflow-hidden border-4 border-white shadow-lg bg-[#F3F5F9] cursor-pointer">
                    {formData.topImage ? (
                      <>
                        <img
                          src={formData.topImage}
                          alt="Top-right circle image"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1 text-white">
                          <ImagePlus size={16} aria-hidden="true" />
                          <span className="text-[10px] font-semibold">Change</span>
                        </div>
                      </>
                    ) : (
                      <div className="w-full h-full border-2 border-dashed border-gray-300 group-hover:border-[#F28C28] rounded-full flex flex-col items-center justify-center gap-1 text-gray-400 group-hover:text-[#F28C28] transition-colors px-2 text-center">
                        <ImagePlus size={16} aria-hidden="true" />
                        <span className="text-[10px] font-semibold">Top Circle</span>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload("topImage", e)}
                      className="hidden"
                    />
                  </label>
                  {formData.topImage && (
                    <button
                      type="button"
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, topImage: "" }));
                        clearMessages();
                      }}
                      aria-label="Remove top-right image"
                      className="absolute top-1 right-1 z-20 p-1.5 rounded-full bg-red-600 text-white shadow hover:bg-red-700 cursor-pointer transition-colors"
                    >
                      <Trash2 size={11} aria-hidden="true" />
                    </button>
                  )}
                </div>

                {/* Bottom-Right Circle */}
                <div className="group absolute right-2 bottom-0 w-[42%] aspect-square z-10">
                  <label className="relative block w-full h-full rounded-full overflow-hidden border-4 border-white shadow-lg bg-[#F3F5F9] cursor-pointer">
                    {formData.bottomImage ? (
                      <>
                        <img
                          src={formData.bottomImage}
                          alt="Bottom-right circle image"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1 text-white">
                          <ImagePlus size={16} aria-hidden="true" />
                          <span className="text-[10px] font-semibold">Change</span>
                        </div>
                      </>
                    ) : (
                      <div className="w-full h-full border-2 border-dashed border-gray-300 group-hover:border-[#F28C28] rounded-full flex flex-col items-center justify-center gap-1 text-gray-400 group-hover:text-[#F28C28] transition-colors px-2 text-center">
                        <ImagePlus size={16} aria-hidden="true" />
                        <span className="text-[10px] font-semibold">Bottom Circle</span>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload("bottomImage", e)}
                      className="hidden"
                    />
                  </label>
                  {formData.bottomImage && (
                    <button
                      type="button"
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, bottomImage: "" }));
                        clearMessages();
                      }}
                      aria-label="Remove bottom-right image"
                      className="absolute bottom-1 right-1 z-20 p-1.5 rounded-full bg-red-600 text-white shadow hover:bg-red-700 cursor-pointer transition-colors"
                    >
                      <Trash2 size={11} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Status & Actions */}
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

