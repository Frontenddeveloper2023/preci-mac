"use client";

import { useEffect, useState } from "react";
import { RotateCcw, Save, CheckCircle2, ImagePlus, AlertCircle } from "lucide-react";
import {
  useGetHomeContentQuery,
  useUpdateHomeSectionMutation,
} from "@/lib/Redux/homeApi";
import { AdminFormSkeleton } from "@/components/common/AdminSkeleton";
import { uploadImageFile } from "@/lib/uploadImage";

const PILLAR_SLOTS = [
  { number: "01", title: "Customer Experience" },
  { number: "02", title: "People" },
  { number: "03", title: "Process Excellence" },
  { number: "04", title: "Growth" },
];

const EMPTY_HEADER = { infoTag: "", heading: "", description: "" };

function normalizeStrategicFocus(data) {
  const savedPillars = Array.isArray(data?.pillars) ? data.pillars : [];
  return {
    header: {
      infoTag: data?.infoTag || "",
      heading: data?.heading || "",
      description: data?.description || "",
    },
    image: data?.image || "",
    pillars: PILLAR_SLOTS.map((slot) => {
      const match = savedPillars.find((p) => p.number === slot.number);
      return {
        number: slot.number,
        title: slot.title,
        description: match?.description || "",
      };
    }),
  };
}

export default function AdminHomeStrategicFocusPage() {
  const { data: fetchedData, isLoading: loading, error: fetchError } = useGetHomeContentQuery(undefined, {
    selectFromResult: ({ data, isLoading, error }) => ({
      data: data?.strategicFocus,
      isLoading,
      error,
    }),
  });
  const [updateSection, { isLoading: saving }] = useUpdateHomeSectionMutation();
  const [initialData, setInitialData] = useState(() => normalizeStrategicFocus(null));
  const [header, setHeader] = useState(EMPTY_HEADER);
  const [pillars, setPillars] = useState(() => normalizeStrategicFocus(null).pillars);
  const [image, setImage] = useState("");
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!fetchedData) return;
    const normalized = normalizeStrategicFocus(fetchedData);
    setInitialData(normalized);
    setHeader(normalized.header);
    setPillars(normalized.pillars);
    setImage(normalized.image);
  }, [fetchedData]);

  useEffect(() => {
    if (fetchError) {
      setErrorMsg(fetchError?.data?.message || "Failed to load Strategic Focus section.");
    }
  }, [fetchError]);

  const handleHeaderChange = (e) => {
    const { name, value } = e.target;
    setHeader((prev) => ({ ...prev, [name]: value }));
    if (savedMsg) setSavedMsg("");
    if (errorMsg) setErrorMsg("");
  };

  const handlePillarChange = (number, value) => {
    setPillars((prev) =>
      prev.map((item) => (item.number === number ? { ...item, description: value } : item))
    );
    if (savedMsg) setSavedMsg("");
    if (errorMsg) setErrorMsg("");
  };

  const handleImageFile = async (file) => {
    if (!file) return;
    if (savedMsg) setSavedMsg("");
    if (errorMsg) setErrorMsg("");
    try {
      const url = await uploadImageFile(file, {
        oldUrl: image,
        prefix: "strategic-focus",
      });
      setImage(url);
    } catch (err) {
      setErrorMsg(err?.message || "Unable to upload image right now.");
    }
  };

  const handleReset = () => {
    setHeader(initialData.header);
    setPillars(initialData.pillars);
    setImage(initialData.image);
    setSavedMsg("");
    setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSavedMsg("");
    setErrorMsg("");

    try {
      const payload = { ...header, image, pillars };
      const updated = await updateSection({ section: "strategicFocus", data: payload }).unwrap();
      const normalized = normalizeStrategicFocus(updated);
      setInitialData(normalized);
      setHeader(normalized.header);
      setPillars(normalized.pillars);
      setImage(normalized.image);
      setSavedMsg("Changes saved successfully.");
    } catch (err) {
      setErrorMsg(err?.data?.message || err?.message || "Failed to save Strategic Focus section.");
    }
  };

  if (loading) {
    return <AdminFormSkeleton cardCount={4} />;
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
          Strategic Focus Section Content
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Edit the section header, four strategic pillar descriptions, and the image displayed on the homepage.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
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
                value={header.infoTag}
                onChange={handleHeaderChange}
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
                value={header.heading}
                onChange={handleHeaderChange}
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
              value={header.description}
              onChange={handleHeaderChange}
              placeholder="Enter strategic focus description..."
              required
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-3 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors resize-y"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
              Strategic Pillars ({pillars.length})
            </p>

            <div className="space-y-4">
              {pillars.map((pillar) => (
                <div
                  key={pillar.number}
                  className="rounded-xl border border-gray-200 bg-[#F3F5F9]/40 p-4 space-y-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#F28C28] tracking-widest">
                      {pillar.number}
                    </span>
                    <span className="h-px w-4 bg-[#F28C28]/50" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-[#15181D]">
                      {pillar.title}
                    </h3>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={pillar.description}
                      onChange={(e) => handlePillarChange(pillar.number, e.target.value)}
                      placeholder="Pillar description..."
                      required
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:outline-none transition-colors resize-y"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
              Section Image
            </p>
            <p className="text-xs text-gray-500">
              Upload any photo — it displays in full on the homepage.
            </p>

            <div className="rounded-xl overflow-hidden bg-[#15181D] flex items-center justify-center">
              {image ? (
                <img
                  src={image}
                  alt="Strategic Focus Preview"
                  className="w-full h-auto block object-cover"
                />
              ) : (
                <div className="py-12 text-gray-400 text-xs">No image uploaded</div>
              )}
            </div>

            <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 bg-[#F3F5F9]/60 hover:border-[#F28C28] hover:bg-white py-3 text-xs sm:text-sm font-semibold text-[#15181D] transition-colors">
              <ImagePlus size={16} className="text-[#F28C28]" aria-hidden="true" />
              <span>Upload / Change Image</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleImageFile(e.target.files?.[0])}
              />
            </label>
            <p className="text-[11px] text-gray-500 text-center leading-snug">
              Recommended: <span className="font-semibold text-[#15181D]">900 × 675 px</span> (4:3 Landscape) &middot; JPG / WebP &middot; Max 500 KB – 1 MB
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-4 sm:p-5 shadow-[0_2px_10px_rgba(21,24,29,0.05)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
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
    </div>
  );
}
