"use client";

import { useEffect, useState } from "react";
import { RotateCcw, Save, ShieldCheck, CheckCircle2, ArrowRight, AlertCircle } from "lucide-react";
import {
  useGetHomeContentQuery,
  useUpdateHomeSectionMutation,
} from "@/lib/Redux/homeApi";

const EMPTY_HERO = {
  infoTag: "",
  header1: "",
  header2: "",
  description: "",
};

export default function AdminHeroSectionPage() {
  const { data: fetchedData, isLoading: loading, error: fetchError } = useGetHomeContentQuery(undefined, {
    selectFromResult: ({ data, isLoading, error }) => ({
      data: data?.hero,
      isLoading,
      error,
    }),
  });
  const [updateSection, { isLoading: saving }] = useUpdateHomeSectionMutation();
  const [initialData, setInitialData] = useState(EMPTY_HERO);
  const [formData, setFormData] = useState(EMPTY_HERO);
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!fetchedData) return;
    const normalized = {
      infoTag: fetchedData.infoTag || "",
      header1: fetchedData.header1 || "",
      header2: fetchedData.header2 || "",
      description: fetchedData.description || "",
    };
    setInitialData(normalized);
    setFormData(normalized);
  }, [fetchedData]);

  useEffect(() => {
    if (fetchError) {
      setErrorMsg(fetchError?.data?.message || "Failed to load hero section.");
    }
  }, [fetchError]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (savedMsg) setSavedMsg("");
    if (errorMsg) setErrorMsg("");
  };

  const handleReset = () => {
    setFormData(initialData);
    setSavedMsg("");
    setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSavedMsg("");
    setErrorMsg("");

    try {
      const updated = await updateSection({ section: "hero", data: formData }).unwrap();
      const normalized = {
        infoTag: updated?.infoTag || "",
        header1: updated?.header1 || "",
        header2: updated?.header2 || "",
        description: updated?.description || "",
      };
      setInitialData(normalized);
      setFormData(normalized);
      setSavedMsg("Changes saved successfully.");
    } catch (err) {
      setErrorMsg(err?.data?.message || err?.message || "Failed to save hero section.");
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto w-full rounded-2xl border border-gray-200/80 bg-white p-8 text-sm text-gray-500">
        Loading hero section...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
          Hero Section Content
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Edit the information tag, headings, and description shown on the homepage hero banner.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5"
      >
        <div>
          <label
            htmlFor="infoTag"
            className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
          >
            Information Tag
          </label>
          <input
            id="infoTag"
            name="infoTag"
            type="text"
            value={formData.infoTag}
            onChange={handleChange}
            placeholder="Enter information tag"
            required
            className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-3 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="header1"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
            >
              Header 1
            </label>
            <input
              id="header1"
              name="header1"
              type="text"
              value={formData.header1}
              onChange={handleChange}
              placeholder="Enter header 1"
              required
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-3 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="header2"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
            >
              Header 2 <span className="text-[#F28C28] normal-case">(Highlight)</span>
            </label>
            <input
              id="header2"
              name="header2"
              type="text"
              value={formData.header2}
              onChange={handleChange}
              placeholder="Enter header 2"
              required
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-3 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors"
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
            rows={4}
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter hero banner description..."
            required
            className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-3 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors resize-y"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-gray-100">
          <div className="min-h-[20px]">
            {savedMsg && (
              <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-emerald-600">
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>{savedMsg}</span>
              </p>
            )}
            {errorMsg && (
              <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-red-600">
                <AlertCircle size={16} aria-hidden="true" />
                <span>{errorMsg}</span>
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-gray-700 transition-colors cursor-pointer"
            >
              <RotateCcw size={15} aria-hidden="true" />
              <span>Reset</span>
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#F28C28] hover:bg-[#dc7b1d] disabled:opacity-60 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm shadow-[#F28C28]/25 transition-colors cursor-pointer"
            >
              <Save size={15} aria-hidden="true" />
              <span>{saving ? "Saving..." : "Save Changes"}</span>
            </button>
          </div>
        </div>
      </form>

      <div className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 shadow-[0_2px_10px_rgba(21,24,29,0.05)]">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
          Live Preview
        </p>

        <div className="rounded-xl bg-[#15181D] px-5 py-10 sm:py-12 text-center flex flex-col items-center">
          {formData.infoTag && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] sm:text-xs font-medium uppercase tracking-wider text-white mb-4">
              <ShieldCheck size={14} className="text-[#F28C28] shrink-0" aria-hidden="true" />
              <span>{formData.infoTag}</span>
            </span>
          )}

          <h3 className="text-lg sm:text-2xl font-bold uppercase tracking-tight leading-snug text-white">
            <span className="block">{formData.header1 || "HEADER 1"}</span>
            <span className="block text-[#F28C28]">{formData.header2 || "HEADER 2"}</span>
          </h3>

          <p className="max-w-xl text-xs sm:text-sm text-gray-300 leading-relaxed mt-3 mb-5">
            {formData.description || "Hero description preview..."}
          </p>

          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/30 px-5 py-2 text-xs font-semibold text-white">
            <span>Explore More</span>
            <ArrowRight size={14} aria-hidden="true" />
          </span>
        </div>
      </div>
    </div>
  );
}
