"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RotateCcw, Save, CheckCircle2, ArrowRight, CalendarDays, AlertCircle } from "lucide-react";
import {
  useGetHomeContentQuery,
  useUpdateHomeSectionMutation,
} from "@/lib/Redux/homeApi";

const EMPTY_ACTIVITIES_SECTION = {
  infoTag: "",
  heading: "",
  description: "",
  showCount: 4,
};

function normalizeActivitiesSection(data) {
  return {
    infoTag: data?.infoTag || "",
    heading: data?.heading || "",
    description: data?.description || "",
    showCount: Number(data?.showCount) || 4,
  };
}

export default function AdminHomeActivitiesPage() {
  const { data: fetchedData, isLoading: loading, error: fetchError } = useGetHomeContentQuery(undefined, {
    selectFromResult: ({ data, isLoading, error }) => ({
      data: data?.activitiesSection,
      isLoading,
      error,
    }),
  });
  const [updateSection, { isLoading: saving }] = useUpdateHomeSectionMutation();
  const [initialData, setInitialData] = useState(EMPTY_ACTIVITIES_SECTION);
  const [formData, setFormData] = useState(EMPTY_ACTIVITIES_SECTION);
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!fetchedData) return;
    const normalized = normalizeActivitiesSection(fetchedData);
    setInitialData(normalized);
    setFormData(normalized);
  }, [fetchedData]);

  useEffect(() => {
    if (fetchError) {
      setErrorMsg(fetchError?.data?.message || "Failed to load activities section.");
    }
  }, [fetchError]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "showCount" ? Number(value) : value,
    }));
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
      const updated = await updateSection({ section: "activitiesSection", data: formData }).unwrap();
      const normalized = normalizeActivitiesSection(updated);
      setInitialData(normalized);
      setFormData(normalized);
      setSavedMsg("Changes saved successfully.");
    } catch (err) {
      setErrorMsg(err?.data?.message || err?.message || "Failed to save activities section.");
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto w-full rounded-2xl border border-gray-200/80 bg-white p-8 text-sm text-gray-500">
        Loading activities section...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
          Activities Section (Homepage)
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Edit the homepage section heading here. Activities are managed once in the{" "}
          <Link href="/admin/activities" className="font-semibold text-[#F28C28] hover:underline">
            Activities
          </Link>{" "}
          page — latest posts appear first automatically by date.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5"
      >
        <p className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
          Section Header
        </p>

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
              placeholder="Enter info tag"
              required
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-3 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="heading"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
            >
              Heading (H1)
            </label>
            <input
              id="heading"
              name="heading"
              type="text"
              value={formData.heading}
              onChange={handleChange}
              placeholder="Enter heading"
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
            rows={3}
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter activities section description..."
            required
            className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-3 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors resize-y"
          />
        </div>

        <div className="max-w-xs">
          <label
            htmlFor="showCount"
            className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
          >
            Number of Activities to Show on Home
          </label>
          <select
            id="showCount"
            name="showCount"
            value={formData.showCount}
            onChange={handleChange}
            className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors"
          >
            <option value={4}>4 Latest Activities</option>
            <option value={8}>8 Latest Activities</option>
          </select>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-3 border-t border-gray-100">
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

      <div className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            <CalendarDays size={14} aria-hidden="true" />
            <span>Manage Activities</span>
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Sorted by date descending — recently posted activities appear first on the homepage.
          </p>
        </div>

        <Link
          href="/admin/activities"
          className="inline-flex items-center gap-2 rounded-xl bg-[#15181D] hover:bg-[#F28C28] px-4 py-2 text-xs font-semibold text-white transition-colors w-fit shrink-0"
        >
          <span>Go to Activities</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
