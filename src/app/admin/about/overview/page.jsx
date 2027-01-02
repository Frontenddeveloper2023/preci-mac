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
  useGetAboutContentQuery,
  useUpdateAboutSectionMutation,
} from "@/lib/Redux/aboutApi";
import { AdminFormSkeleton } from "@/components/common/AdminSkeleton";
import { uploadImageFile } from "@/lib/uploadImage";

const EMPTY_OVERVIEW = {
  infoTag: "",
  heading: "",
  image: "",
  content: "",
  stat1: {
    label: "MANUFACTURING FLOOR SPACE",
    value: "17,000",
    suffix: "sq.ft.",
    subtitle: "Modern Facility",
  },
  stat2: {
    label: "EXPERIENCE",
    value: "25",
    suffix: "+",
    subtitle: "Years of Excellence",
  },
  stat3: {
    label: "MAJOR OEM CUSTOMERS SERVED",
    value: "7",
    suffix: "+",
    subtitle: "Trusted OEM Partners",
  },
};

function normalizeOverview(data) {
  return {
    infoTag: data?.infoTag || "",
    heading: data?.heading || "",
    image: data?.image || "",
    content: data?.content || "",
    stat1: {
      label: data?.stat1?.label || "MANUFACTURING FLOOR SPACE",
      value: data?.stat1?.value || "17,000",
      suffix: data?.stat1?.suffix ?? "sq.ft.",
      subtitle: data?.stat1?.subtitle || "Modern Facility",
    },
    stat2: {
      label: data?.stat2?.label || "EXPERIENCE",
      value: data?.stat2?.value || "25",
      suffix: data?.stat2?.suffix ?? "+",
      subtitle: data?.stat2?.subtitle || "Years of Excellence",
    },
    stat3: {
      label: data?.stat3?.label || "MAJOR OEM CUSTOMERS SERVED",
      value: data?.stat3?.value || "7",
      suffix: data?.stat3?.suffix ?? "+",
      subtitle: data?.stat3?.subtitle || "Trusted OEM Partners",
    },
  };
}

export default function AdminAboutOverviewPage() {
  const {
    data: fetchedData,
    isLoading: loading,
    error: fetchError,
  } = useGetAboutContentQuery(undefined, {
    selectFromResult: ({ data, isLoading, error }) => ({
      data: data?.overview,
      isLoading,
      error,
    }),
  });
  const [updateSection, { isLoading: saving }] = useUpdateAboutSectionMutation();

  const [initialData, setInitialData] = useState(EMPTY_OVERVIEW);
  const [formData, setFormData] = useState(EMPTY_OVERVIEW);
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!fetchedData) return;
    const normalized = normalizeOverview(fetchedData);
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

  const handleStatChange = (statKey, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [statKey]: { ...prev[statKey], [field]: value },
    }));
    clearMessages();
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    clearMessages();
    try {
      const url = await uploadImageFile(file, {
        oldUrl: formData.image,
        prefix: "about-overview",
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
      const updated = await updateSection({
        section: "overview",
        data: formData,
      }).unwrap();
      const normalized = normalizeOverview(updated);
      setInitialData(normalized);
      setFormData(normalized);
      setSavedMsg("Changes saved successfully.");
    } catch (err) {
      setErrorMsg(err?.data?.message || "Unable to save changes right now.");
    }
  };

  if (loading) {
    return <AdminFormSkeleton cardCount={2} />;
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <Link
            href="/admin/about"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#F28C28] transition-colors mb-2"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to About Sections</span>
          </Link>
          <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
            Company Overview
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage the top overview heading, company photo, description, and highlight stats on the About page.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Main Content Card */}
        <div className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Overview Content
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
                placeholder="e.g. PRECI-MAC ENGINEERING ENTERPRISES"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] placeholder:text-gray-400 outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15 transition-all"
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
                placeholder="e.g. Engineering Precision. Delivering Quality. Building Trust."
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] placeholder:text-gray-400 outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15 transition-all"
              />
            </div>
          </div>

          {/* Overview Image */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
              Overview Image
            </span>
            {formData.image ? (
              <div className="relative rounded-xl border border-gray-200 bg-[#F3F5F9]/50 p-3 flex flex-col sm:flex-row sm:items-center gap-4">
                <img
                  src={formData.image}
                  alt="Overview preview"
                  className="h-32 w-full sm:w-48 rounded-lg object-cover border border-gray-200 bg-white shrink-0"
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
              <label className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-200 hover:border-[#F28C28] bg-[#F3F5F9]/50 hover:bg-[#F28C28]/5 py-8 px-4 cursor-pointer transition-colors">
                <ImagePlus size={22} className="text-gray-400" aria-hidden="true" />
                <span className="text-xs font-semibold text-gray-600">
                  Click to upload company image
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
              Recommended: <span className="font-semibold text-[#15181D]">800 × 1000 px</span> (4:5 Portrait) or <span className="font-semibold text-[#15181D]">800 × 800 px</span> (1:1) &middot; JPG / WebP &middot; Max 500 KB – 1 MB
            </p>
          </div>

          {/* Rich Text Editor */}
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
              placeholder="Write your company overview paragraphs here..."
            />
          </div>
        </div>

        {/* Highlight Stat Cards */}
        <div className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Highlight Stat Cards
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                key: "stat1",
                title: "FLOOR SPACE",
                subtitle: "Manufacturing Floor Space",
                placeholder: "e.g. 17,000",
                suffix: "sq.ft.",
              },
              {
                key: "stat2",
                title: "EXPERIENCE",
                subtitle: "Years of Excellence",
                placeholder: "e.g. 25",
                suffix: "+",
              },
              {
                key: "stat3",
                title: "OEM CUSTOMERS",
                subtitle: "Major OEM Customers Served",
                placeholder: "e.g. 7",
                suffix: "+",
              },
            ].map(({ key, title, subtitle, placeholder, suffix }) => (
              <div
                key={key}
                className="rounded-xl border border-gray-200 bg-[#F3F5F9]/45 p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#15181D]">
                    {title}
                  </span>
                  <span className="text-[11px] font-medium text-gray-500 text-right">
                    {subtitle}
                  </span>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1">
                    Value
                  </label>
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      value={formData[key].value}
                      onChange={(e) => handleStatChange(key, "value", e.target.value)}
                      placeholder={placeholder}
                      className={`w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-[#15181D] outline-none focus:border-[#F28C28] focus:ring-2 focus:ring-[#F28C28]/15 ${
                        suffix ? "pr-14" : ""
                      }`}
                    />
                    {suffix && (
                      <span className="pointer-events-none absolute right-3 text-xs font-bold text-[#F28C28]">
                        {suffix}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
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

