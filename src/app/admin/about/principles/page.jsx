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
  Eye,
  Target,
  ShieldCheck,
} from "lucide-react";
import {
  useGetAboutContentQuery,
  useUpdateAboutSectionMutation,
} from "@/lib/Redux/aboutApi";
import { AdminFormSkeleton } from "@/components/common/AdminSkeleton";

const EMPTY_PRINCIPLES = {
  visionDescription: "",
  missionDescription: "",
  valuesPoints: [],
};

function normalizePrinciples(data) {
  return {
    visionDescription: data?.visionDescription || "",
    missionDescription: data?.missionDescription || "",
    valuesPoints: Array.isArray(data?.valuesPoints) ? data.valuesPoints : [],
  };
}

export default function AdminAboutPrinciplesPage() {
  const {
    data: fetchedData,
    isLoading: loading,
    error: fetchError,
  } = useGetAboutContentQuery(undefined, {
    selectFromResult: ({ data, isLoading, error }) => ({
      data: data?.principles,
      isLoading,
      error,
    }),
  });
  const [updateSection, { isLoading: saving }] = useUpdateAboutSectionMutation();

  const [initialData, setInitialData] = useState(EMPTY_PRINCIPLES);
  const [formData, setFormData] = useState(EMPTY_PRINCIPLES);
  const [newPoint, setNewPoint] = useState("");
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!fetchedData) return;
    const normalized = normalizePrinciples(fetchedData);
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
    setFormData((prev) => ({
      ...prev,
      valuesPoints: [...prev.valuesPoints, trimmed],
    }));
    setNewPoint("");
    clearMessages();
  };

  const handlePointChange = (index, value) => {
    setFormData((prev) => ({
      ...prev,
      valuesPoints: prev.valuesPoints.map((pt, idx) => (idx === index ? value : pt)),
    }));
    clearMessages();
  };

  const handleRemovePoint = (index) => {
    setFormData((prev) => ({
      ...prev,
      valuesPoints: prev.valuesPoints.filter((_, idx) => idx !== index),
    }));
    clearMessages();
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
      visionDescription: formData.visionDescription,
      missionDescription: formData.missionDescription,
      valuesPoints: formData.valuesPoints.map((p) => p.trim()).filter(Boolean),
    };

    try {
      const updated = await updateSection({
        section: "principles",
        data: payload,
      }).unwrap();
      const normalized = normalizePrinciples(updated);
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
          Vision, Mission &amp; Values
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Edit the content inside the Vision, Mission, and Core Values cards.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Vision Card */}
          <div className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-6 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#F28C28]/10 text-[#F28C28] flex items-center justify-center">
                  <Eye size={16} aria-hidden="true" />
                </span>
                <h3 className="text-sm font-bold text-[#15181D]">Our Vision</h3>
              </div>
              <span className="font-mono text-xs font-bold text-gray-400">01</span>
            </div>

            <div>
              <label
                htmlFor="visionDescription"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
              >
                Content
              </label>
              <textarea
                id="visionDescription"
                name="visionDescription"
                rows={4}
                value={formData.visionDescription}
                onChange={handleChange}
                placeholder="Enter vision statement..."
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15 transition-all resize-y"
              />
            </div>
          </div>

          {/* Mission Card */}
          <div className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-6 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#F28C28]/10 text-[#F28C28] flex items-center justify-center">
                  <Target size={16} aria-hidden="true" />
                </span>
                <h3 className="text-sm font-bold text-[#15181D]">Our Mission</h3>
              </div>
              <span className="font-mono text-xs font-bold text-gray-400">02</span>
            </div>

            <div>
              <label
                htmlFor="missionDescription"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
              >
                Content
              </label>
              <textarea
                id="missionDescription"
                name="missionDescription"
                rows={4}
                value={formData.missionDescription}
                onChange={handleChange}
                placeholder="Enter mission statement..."
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15 transition-all resize-y"
              />
            </div>
          </div>
        </div>

        {/* Core Values Card */}
        <div className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-6 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-[#F28C28]/10 text-[#F28C28] flex items-center justify-center">
                <ShieldCheck size={16} aria-hidden="true" />
              </span>
              <h3 className="text-sm font-bold text-[#15181D]">Our Core Values</h3>
            </div>
            <span className="font-mono text-xs font-bold text-gray-400">03</span>
          </div>

          <div className="space-y-2.5">
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-600">
              Value Points ({formData.valuesPoints.length})
            </span>

            {formData.valuesPoints.map((point, idx) => (
              <div key={idx} className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#F28C28] shrink-0" aria-hidden="true" />
                <input
                  type="text"
                  value={point}
                  onChange={(e) => handlePointChange(idx, e.target.value)}
                  className="flex-1 rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-3.5 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
                />
                <button
                  type="button"
                  onClick={() => handleRemovePoint(idx)}
                  aria-label="Remove point"
                  className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 cursor-pointer transition-colors"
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
                placeholder="Add a core value (e.g. Integrity)"
                className="flex-1 rounded-xl border border-dashed border-gray-300 bg-white px-3.5 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:ring-2 focus:ring-[#F28C28]/15"
              />
              <button
                type="button"
                onClick={handleAddPoint}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#15181D] hover:bg-[#F28C28] px-4 py-2 text-xs font-semibold text-white cursor-pointer transition-colors shrink-0"
              >
                <Plus size={14} aria-hidden="true" />
                <span>Add Value</span>
              </button>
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
