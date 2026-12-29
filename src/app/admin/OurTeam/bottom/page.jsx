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
} from "lucide-react";
import {
  useGetTeamIntroQuery,
  useUpdateTeamIntroMutation,
} from "@/lib/Redux/teamApi";
import { AdminFormSkeleton } from "@/components/common/AdminSkeleton";

const EMPTY_BOTTOM = {
  marqueeRow1: [],
  marqueeRow2: [],
  bottomInfoTag: "",
  bottomHeading: "",
  bottomDescription: "",
};

function normalizeBottom(data) {
  return {
    marqueeRow1: Array.isArray(data?.marqueeRow1) ? data.marqueeRow1 : [],
    marqueeRow2: Array.isArray(data?.marqueeRow2) ? data.marqueeRow2 : [],
    bottomInfoTag: data?.bottomInfoTag || "",
    bottomHeading: data?.bottomHeading || "",
    bottomDescription: data?.bottomDescription || "",
  };
}

export default function AdminTeamBottomPage() {
  const { data: fetchedData, isLoading, error: fetchError } = useGetTeamIntroQuery();
  const [updateIntro, { isLoading: saving }] = useUpdateTeamIntroMutation();

  const [initialData, setInitialData] = useState(EMPTY_BOTTOM);
  const [formData, setFormData] = useState(EMPTY_BOTTOM);
  const [newRow1, setNewRow1] = useState("");
  const [newRow2, setNewRow2] = useState("");
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!fetchedData) return;
    const normalized = normalizeBottom(fetchedData);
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

  const handleAddItem = (rowKey, value, clearInput) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    setFormData((prev) => ({
      ...prev,
      [rowKey]: [...prev[rowKey], trimmed],
    }));
    clearInput("");
    clearMessages();
  };

  const handleUpdateItem = (rowKey, idx, value) => {
    setFormData((prev) => ({
      ...prev,
      [rowKey]: prev[rowKey].map((item, i) => (i === idx ? value : item)),
    }));
    clearMessages();
  };

  const handleRemoveItem = (rowKey, idx) => {
    setFormData((prev) => ({
      ...prev,
      [rowKey]: prev[rowKey].filter((_, i) => i !== idx),
    }));
    clearMessages();
  };

  const handleReset = () => {
    setFormData(initialData);
    setNewRow1("");
    setNewRow2("");
    clearMessages();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSavedMsg("");
    setErrorMsg("");

    const nextRow1 = [
      ...formData.marqueeRow1,
      ...(newRow1.trim() ? [newRow1.trim()] : []),
    ]
      .map((s) => s.trim())
      .filter(Boolean);
    const nextRow2 = [
      ...formData.marqueeRow2,
      ...(newRow2.trim() ? [newRow2.trim()] : []),
    ]
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      marqueeRow1: nextRow1,
      marqueeRow2: nextRow2,
      bottomInfoTag: formData.bottomInfoTag,
      bottomHeading: formData.bottomHeading,
      bottomDescription: formData.bottomDescription,
    };

    try {
      const updated = await updateIntro(payload).unwrap();
      const normalized = normalizeBottom(updated);
      setInitialData(normalized);
      setFormData(normalized);
      setNewRow1("");
      setNewRow2("");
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
          href="/admin/OurTeam"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#F28C28] transition-colors mb-2"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to All Members</span>
        </Link>
        <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
          Marquee &amp; Bottom Section
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Manage the scrolling marquee strips and closing section displayed on the Our Team page.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Marquee Ticker Strips */}
        <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Marquee Ticker Strips
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {[
              {
                key: "marqueeRow1",
                label: "Top Strip (White Background)",
                value: newRow1,
                setter: setNewRow1,
                placeholder: "e.g. PRECISION MACHINING",
              },
              {
                key: "marqueeRow2",
                label: "Bottom Strip (Orange Background)",
                value: newRow2,
                setter: setNewRow2,
                placeholder: "e.g. QUALITY ASSURANCE",
              },
            ].map(({ key, label, value, setter, placeholder }) => (
              <div
                key={key}
                className="rounded-xl border border-gray-200 bg-[#F3F5F9]/45 p-4 space-y-2.5"
              >
                <span className="block text-xs font-bold text-[#15181D]">
                  {label} ({formData[key].length})
                </span>

                <div className="space-y-2">
                  {formData[key].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={item}
                        onChange={(e) => handleUpdateItem(key, idx, e.target.value)}
                        className="min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs sm:text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:ring-2 focus:ring-[#F28C28]/15"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(key, idx)}
                        aria-label="Remove item"
                        className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 cursor-pointer transition-colors shrink-0"
                      >
                        <Trash2 size={14} aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    value={value}
                    onChange={(e) => setter(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddItem(key, value, setter);
                      }
                    }}
                    placeholder={placeholder}
                    className="min-w-0 flex-1 rounded-lg border border-dashed border-gray-300 bg-white px-3 py-2 text-xs sm:text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:ring-2 focus:ring-[#F28C28]/15"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddItem(key, value, setter)}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#15181D] hover:bg-[#F28C28] px-3 py-2 text-xs font-semibold text-white cursor-pointer transition-colors shrink-0"
                  >
                    <Plus size={14} aria-hidden="true" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Bottom Section
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="bottomInfoTag"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
              >
                Info Tag
              </label>
              <input
                id="bottomInfoTag"
                type="text"
                value={formData.bottomInfoTag}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, bottomInfoTag: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. OUR STRENGTH, OUR PEOPLE"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
              />
            </div>

            <div>
              <label
                htmlFor="bottomHeading"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
              >
                Heading
              </label>
              <input
                id="bottomHeading"
                type="text"
                value={formData.bottomHeading}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, bottomHeading: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. The People Behind Our Engineering Excellence"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="bottomDescription"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
            >
              Description
            </label>
            <textarea
              id="bottomDescription"
              rows={3}
              value={formData.bottomDescription}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, bottomDescription: e.target.value }));
                clearMessages();
              }}
              placeholder="Write a short closing statement..."
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15 resize-y"
            />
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

