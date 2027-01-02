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
  useGetAboutContentQuery,
  useUpdateAboutSectionMutation,
} from "@/lib/Redux/aboutApi";
import { AdminFormSkeleton } from "@/components/common/AdminSkeleton";
import { uploadImageFile } from "@/lib/uploadImage";

const DEFAULT_MACHINES = [
  { count: "20", title: "CNC Turning Centres" },
  { count: "8", title: "Vertical Machining Centres" },
  { count: "12", title: "Milling Machines" },
  {
    count: "13",
    title: "6- Surface Grinders, 4-Centerless grinding, 3- Cylindrical grinding",
  },
  { count: "12", title: "Drilling / Multi-head Units" },
  { count: "2", title: "Lapping Machines" },
];

const EMPTY_FACILITIES = {
  infoTag: "FACILITIES",
  heading: "Infrastructure Currently Installed",
  description:
    "Our state-of-the-art manufacturing setup is equipped with advanced machinery and spacious facilities to deliver precision and excellence.",
  image: "",
  unit1Title: "Unit – I",
  unit1Area: "17,000",
  unit1Label: "SQ. FT. FLOOR SPACE",
  unit2Title: "Unit – II",
  unit2Area: "8,000",
  unit2Label: "SQ. FT. FLOOR SPACE",
  totalTitle: "TOTAL AREA IN OPERATION",
  totalArea: "25,000",
  totalDescription:
    "Sq. Feet across two manufacturing units, with additional capacity reserved for planned expansion.",
  capabilitiesHeading: "Manufacturing Capabilities",
  machines: DEFAULT_MACHINES,
  tagline:
    "At Preci-Mac, we maintain sufficient space for present activities and for any proposed expansion.",
};

function normalizeFacilities(data) {
  const savedMachines = Array.isArray(data?.machines) ? data.machines : [];
  return {
    infoTag: data?.infoTag || EMPTY_FACILITIES.infoTag,
    heading: data?.heading || EMPTY_FACILITIES.heading,
    description: data?.description || EMPTY_FACILITIES.description,
    image: data?.image || "",
    unit1Title: data?.unit1Title || EMPTY_FACILITIES.unit1Title,
    unit1Area: data?.unit1Area || EMPTY_FACILITIES.unit1Area,
    unit1Label: data?.unit1Label || EMPTY_FACILITIES.unit1Label,
    unit2Title: data?.unit2Title || EMPTY_FACILITIES.unit2Title,
    unit2Area: data?.unit2Area || EMPTY_FACILITIES.unit2Area,
    unit2Label: data?.unit2Label || EMPTY_FACILITIES.unit2Label,
    totalTitle: data?.totalTitle || EMPTY_FACILITIES.totalTitle,
    totalArea: data?.totalArea || EMPTY_FACILITIES.totalArea,
    totalDescription: data?.totalDescription || EMPTY_FACILITIES.totalDescription,
    capabilitiesHeading:
      data?.capabilitiesHeading || EMPTY_FACILITIES.capabilitiesHeading,
    machines: DEFAULT_MACHINES.map((fallback, idx) => ({
      count: savedMachines[idx]?.count ?? fallback.count,
      title: savedMachines[idx]?.title ?? fallback.title,
    })),
    tagline: data?.tagline || EMPTY_FACILITIES.tagline,
  };
}

export default function AdminAboutFacilitiesPage() {
  const {
    data: fetchedData,
    isLoading: loading,
    error: fetchError,
  } = useGetAboutContentQuery(undefined, {
    selectFromResult: ({ data, isLoading, error }) => ({
      data: data?.facilities,
      isLoading,
      error,
    }),
  });
  const [updateSection, { isLoading: saving }] = useUpdateAboutSectionMutation();

  const [initialData, setInitialData] = useState(EMPTY_FACILITIES);
  const [formData, setFormData] = useState(EMPTY_FACILITIES);
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!fetchedData) return;
    const normalized = normalizeFacilities(fetchedData);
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

  const handleMachineChange = (idx, field, value) => {
    setFormData((prev) => ({
      ...prev,
      machines: prev.machines.map((item, i) =>
        i === idx ? { ...item, [field]: value } : item
      ),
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
        prefix: "facilities",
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
        section: "facilities",
        data: formData,
      }).unwrap();
      const normalized = normalizeFacilities(updated);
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
          Facilities &amp; Infrastructure
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Manage the Facilities heading, factory photo, floor space units, total area, and manufacturing machine counts.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Header & Image */}
        <div className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Section Header &amp; Photo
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
                name="heading"
                type="text"
                value={formData.heading}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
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
              rows={2}
              value={formData.description}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15 resize-y"
            />
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
              Right Side Factory Image
            </span>
            {formData.image ? (
              <div className="rounded-xl border border-gray-200 bg-[#F3F5F9]/50 p-3 flex flex-col sm:flex-row sm:items-center gap-4">
                <img
                  src={formData.image}
                  alt="Facilities preview"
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
              <label className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-200 hover:border-[#F28C28] bg-[#F3F5F9]/50 hover:bg-[#F28C28]/5 py-7 px-4 cursor-pointer transition-colors">
                <ImagePlus size={20} className="text-gray-400" aria-hidden="true" />
                <span className="text-xs font-semibold text-gray-600">
                  Click to upload factory image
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
              Recommended: <span className="font-semibold text-[#15181D]">1200 × 600 px</span> (2:1 Landscape) &middot; JPG / WebP &middot; Max 500 KB – 1 MB
            </p>
          </div>
        </div>

        {/* Floor Space Cards */}
        <div className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Floor Space Cards
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Unit I */}
            <div className="rounded-xl border border-gray-200 bg-[#F3F5F9]/45 p-4 space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#15181D]">
                Unit I
              </span>
              <input
                type="text"
                name="unit1Title"
                value={formData.unit1Title}
                onChange={handleChange}
                placeholder="Unit – I"
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28]"
              />
              <input
                type="text"
                name="unit1Area"
                value={formData.unit1Area}
                onChange={handleChange}
                placeholder="17,000"
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-bold text-[#F28C28] outline-none focus:border-[#F28C28]"
              />
              <input
                type="text"
                name="unit1Label"
                value={formData.unit1Label}
                onChange={handleChange}
                placeholder="SQ. FT. FLOOR SPACE"
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-600 outline-none focus:border-[#F28C28]"
              />
            </div>

            {/* Unit II */}
            <div className="rounded-xl border border-gray-200 bg-[#F3F5F9]/45 p-4 space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#15181D]">
                Unit II
              </span>
              <input
                type="text"
                name="unit2Title"
                value={formData.unit2Title}
                onChange={handleChange}
                placeholder="Unit – II"
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28]"
              />
              <input
                type="text"
                name="unit2Area"
                value={formData.unit2Area}
                onChange={handleChange}
                placeholder="8,000"
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-bold text-[#F28C28] outline-none focus:border-[#F28C28]"
              />
              <input
                type="text"
                name="unit2Label"
                value={formData.unit2Label}
                onChange={handleChange}
                placeholder="SQ. FT. FLOOR SPACE"
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-600 outline-none focus:border-[#F28C28]"
              />
            </div>

            {/* Total Area */}
            <div className="rounded-xl border border-[#0f2942]/20 bg-[#0f2942]/5 p-4 space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0f2942]">
                Total Area (Dark Card)
              </span>
              <input
                type="text"
                name="totalTitle"
                value={formData.totalTitle}
                onChange={handleChange}
                placeholder="TOTAL AREA IN OPERATION"
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-[#15181D] outline-none focus:border-[#F28C28]"
              />
              <input
                type="text"
                name="totalArea"
                value={formData.totalArea}
                onChange={handleChange}
                placeholder="25,000"
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-bold text-[#0f2942] outline-none focus:border-[#F28C28]"
              />
              <textarea
                rows={2}
                name="totalDescription"
                value={formData.totalDescription}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-600 outline-none focus:border-[#F28C28] resize-none"
              />
            </div>
          </div>
        </div>

        {/* Manufacturing Capabilities */}
        <div className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
              Manufacturing Capabilities (6 Machines)
            </h3>
            <input
              type="text"
              name="capabilitiesHeading"
              value={formData.capabilitiesHeading}
              onChange={handleChange}
              placeholder="Manufacturing Capabilities"
              className="w-full sm:w-64 rounded-lg border border-gray-200 bg-[#F3F5F9]/60 px-3 py-1.5 text-xs font-semibold text-[#15181D] outline-none focus:border-[#F28C28]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {formData.machines.map((machine, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-gray-200 bg-[#F3F5F9]/45 p-4 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-bold text-gray-400">
                    0{idx + 1}
                  </span>
                  <input
                    type="text"
                    value={machine.count}
                    onChange={(e) => handleMachineChange(idx, "count", e.target.value)}
                    placeholder="Count"
                    className="w-20 rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-sm font-bold text-[#F28C28] outline-none focus:border-[#F28C28]"
                  />
                </div>
                <textarea
                  rows={2}
                  value={machine.title}
                  onChange={(e) => handleMachineChange(idx, "title", e.target.value)}
                  placeholder="Machine name / breakdown..."
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs sm:text-sm text-[#15181D] outline-none focus:border-[#F28C28] resize-none"
                />
              </div>
            ))}
          </div>

          <div className="pt-2">
            <label
              htmlFor="tagline"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
            >
              Bottom Tagline
            </label>
            <input
              id="tagline"
              name="tagline"
              type="text"
              value={formData.tagline}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm italic text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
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

