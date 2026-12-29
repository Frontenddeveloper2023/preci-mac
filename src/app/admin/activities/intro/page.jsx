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
import {
  useGetActivityIntroQuery,
  useUpdateActivityIntroMutation,
} from "@/lib/Redux/activitiesApi";
import { AdminFormSkeleton } from "@/components/common/AdminSkeleton";
import { uploadImageFile } from "@/lib/uploadImage";

const EMPTY_INTRO = {
  listTag: "",
  listHeading: "",
  introTag: "",
  introHeading: "",
  introImage: "",
  card1: "",
  card2: "",
  card3: "",
  card4: "",
};

function normalizeIntro(data) {
  return {
    listTag: data?.listTag || "",
    listHeading: data?.listHeading || "",
    introTag: data?.introTag || "",
    introHeading: data?.introHeading || "",
    introImage: data?.introImage || "",
    card1: data?.card1 || "",
    card2: data?.card2 || "",
    card3: data?.card3 || "",
    card4: data?.card4 || "",
  };
}

export default function AdminActivitiesIntroPage() {
  const { data: fetchedData, isLoading, error: fetchError } = useGetActivityIntroQuery();
  const [updateIntro, { isLoading: saving }] = useUpdateActivityIntroMutation();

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

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    clearMessages();
    try {
      const url = await uploadImageFile(file);
      setFormData((prev) => ({ ...prev, introImage: url }));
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

  if (isLoading) {
    return <AdminFormSkeleton cardCount={2} />;
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      <div>
        <Link
          href="/admin/activities"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#F28C28] transition-colors mb-2"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to All Activities</span>
        </Link>
        <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
          Activities Intro Section
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Edit the Event Highlights header and the bottom editorial section on the Activities page.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Events List Header */}
        <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Event Highlights Header
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="listTag"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
              >
                Info Tag
              </label>
              <input
                id="listTag"
                type="text"
                value={formData.listTag}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, listTag: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. EVENT HIGHLIGHTS"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
              />
            </div>

            <div>
              <label
                htmlFor="listHeading"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
              >
                Heading
              </label>
              <input
                id="listHeading"
                type="text"
                value={formData.listHeading}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, listHeading: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. Moments, Milestones & Gatherings"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
              />
            </div>
          </div>
        </div>

        {/* Bottom Dark Editorial Intro */}
        <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Editorial Intro Section
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="introTag"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
              >
                Info Tag
              </label>
              <input
                id="introTag"
                type="text"
                value={formData.introTag}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, introTag: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. COMPANY ACTIVITIES"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
              />
            </div>

            <div>
              <label
                htmlFor="introHeading"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
              >
                Heading
              </label>
              <input
                id="introHeading"
                type="text"
                value={formData.introHeading}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, introHeading: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. Celebrating Moments. Connecting People. Creating Milestones."
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
              />
            </div>
          </div>

          {/* Image */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
              Section Image
            </span>
            {formData.introImage ? (
              <div className="relative rounded-xl border border-gray-200 bg-[#F3F5F9]/50 p-3 flex flex-col sm:flex-row sm:items-center gap-4">
                <img
                  src={formData.introImage}
                  alt="Activities intro preview"
                  className="h-28 w-full sm:w-48 rounded-lg object-cover border border-gray-200 bg-white shrink-0"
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
                      setFormData((prev) => ({ ...prev, introImage: "" }));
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
          </div>

          {/* 4 Narrative Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {["card1", "card2", "card3", "card4"].map((key, idx) => (
              <div key={key}>
                <label
                  htmlFor={key}
                  className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5"
                >
                  Narrative Card {idx + 1}
                </label>
                <textarea
                  id={key}
                  rows={3}
                  value={formData[key]}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, [key]: e.target.value }));
                    clearMessages();
                  }}
                  placeholder={`Enter text for card ${idx + 1}...`}
                  className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-3.5 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15 resize-y"
                />
              </div>
            ))}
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

