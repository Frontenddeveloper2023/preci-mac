"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  RotateCcw,
  Save,
  CheckCircle2,
  AlertCircle,
  Settings,
} from "lucide-react";
import TextEditor from "@/components/common/TextEditor";
import {
  useGetTeamIntroQuery,
  useUpdateTeamIntroMutation,
} from "@/lib/Redux/teamApi";
import { AdminFormSkeleton } from "@/components/common/AdminSkeleton";

const EMPTY_INTRO = {
  infoTag: "",
  heading: "",
  content: "",
  card1: { title: "", description: "" },
  card2: { title: "", description: "" },
  card3: { title: "", description: "" },
};

function normalizeIntro(data) {
  return {
    infoTag: data?.infoTag || "",
    heading: data?.heading || "",
    content: data?.content || "",
    card1: {
      title: data?.card1?.title || "",
      description: data?.card1?.description || "",
    },
    card2: {
      title: data?.card2?.title || "",
      description: data?.card2?.description || "",
    },
    card3: {
      title: data?.card3?.title || "",
      description: data?.card3?.description || "",
    },
  };
}

export default function AdminTeamIntroPage() {
  const { data: fetchedData, isLoading, error: fetchError } = useGetTeamIntroQuery();
  const [updateIntro, { isLoading: saving }] = useUpdateTeamIntroMutation();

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

  const handleCardChange = (cardKey, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [cardKey]: { ...prev[cardKey], [field]: value },
    }));
    clearMessages();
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
    return <AdminFormSkeleton cardCount={3} />;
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
          Our Team Intro Section
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Edit the intro heading, body content, and the three highlight cards shown at the top of the Our Team page.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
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
                placeholder="e.g. OUR TEAM"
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
                placeholder="e.g. The People Behind Our Engineering Excellence"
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
              placeholder="Write about your team..."
            />
          </div>
        </div>

        {/* 3 Highlight Cards (matches public stacked left-border design) */}
        <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
              Highlight Cards
            </h3>
            <span className="text-[11px] text-gray-400">
              Stacked beside intro on Our Team page
            </span>
          </div>

          <div className="space-y-3.5">
            {[
              {
                key: "card1",
                badge: "01",
                borderClass: "border-l-[#F28C28]",
                placeholder: "e.g. Management & Engineering",
                descPlaceholder: "Technical knowledge and strategic leadership driving precision.",
              },
              {
                key: "card2",
                badge: "02",
                borderClass: "border-l-[#15181D]",
                placeholder: "e.g. Production & Machining",
                descPlaceholder: "Skilled CNC & VMC specialists maintaining tight tolerances.",
              },
              {
                key: "card3",
                badge: "03",
                borderClass: "border-l-[#F28C28]",
                placeholder: "e.g. Quality Control & Operations",
                descPlaceholder: "Ensuring reliability, efficiency, and on-time delivery.",
              },
            ].map(({ key, badge, borderClass, placeholder, descPlaceholder }) => (
              <div
                key={key}
                className={`rounded-xl border border-gray-200/80 border-l-4 ${borderClass} bg-[#F8FAFC] p-4 shadow-[0_2px_6px_rgba(21,24,29,0.03)] space-y-3`}
              >
                <div className="flex items-center gap-2.5">
                  <Settings
                    size={15}
                    className="text-[#F28C28] shrink-0"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={formData[key].title}
                    onChange={(e) => handleCardChange(key, "title", e.target.value)}
                    placeholder={placeholder}
                    className="flex-1 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-[#F28C28] px-1 py-0.5 text-sm sm:text-[15px] font-bold text-[#15181D] outline-none transition-colors"
                  />
                  <span className="font-mono text-[11px] font-bold text-gray-400 shrink-0">
                    {badge}
                  </span>
                </div>

                <textarea
                  rows={2}
                  value={formData[key].description}
                  onChange={(e) => handleCardChange(key, "description", e.target.value)}
                  placeholder={descPlaceholder}
                  className="w-full rounded-lg border border-gray-200/80 bg-white px-3 py-2 text-xs sm:text-sm text-gray-600 outline-none focus:border-[#F28C28] focus:ring-2 focus:ring-[#F28C28]/15 resize-none transition-all"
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
