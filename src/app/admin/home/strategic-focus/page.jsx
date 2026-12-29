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
      const url = await uploadImageFile(file);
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
          Edit the section header, four strategic pillar descriptions, and the masked image displayed on the homepage.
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
              Upload any photo — it automatically clips into the 5-pill SVG shape on the homepage.
            </p>

            <div className="rounded-xl bg-[#15181D] p-5 flex items-center justify-center">
              {image ? (
                <svg
                  viewBox="0 0 392 407"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full max-w-[260px] h-auto block"
                  role="img"
                  aria-label="Strategic Focus Preview"
                >
                  <defs>
                    <clipPath id="admin-sf-preview-clip">
                      <path d="M157.465 11.9562C168.359 11.7666 178.881 15.9129 186.718 23.4816C194.555 31.0503 199.065 41.4223 199.254 52.3156C199.444 63.2089 195.298 73.7317 187.73 81.5685L70.6293 202.819C63.0606 210.655 52.6886 215.164 41.7953 215.354C30.9019 215.543 20.3792 211.398 12.5424 203.829C4.70557 196.261 0.195897 185.889 0.00622807 174.995C-0.183379 164.102 3.96296 153.579 11.5316 145.742L128.631 24.4924C136.2 16.6555 146.572 12.1459 157.465 11.9562Z" />
                      <path d="M290.153 0.00525855C301.381 -0.171604 312.219 4.11914 320.283 11.933C328.348 19.7472 332.978 30.4454 333.155 41.6732C333.332 52.9011 329.042 63.7397 321.228 71.8041L200.697 196.194C192.883 204.258 182.185 208.888 170.957 209.065C159.729 209.242 148.892 204.951 140.827 197.137C132.763 189.323 128.132 178.626 127.955 167.398C127.778 156.17 132.069 145.331 139.883 137.267L260.413 12.8773C268.227 4.8129 278.926 0.182213 290.153 0.00525855Z" />
                      <path d="M110.313 187.931C121.145 187.686 131.631 191.753 139.465 199.239C147.298 206.724 151.838 217.015 152.086 227.847C152.326 238.341 148.518 248.51 141.477 256.259L140.785 257.001L77.7949 322.921C70.3075 330.753 60.0158 335.291 49.1836 335.536C38.3514 335.78 27.8657 331.712 20.0322 324.227C12.1987 316.742 7.65872 306.452 7.4111 295.62C7.16354 284.787 11.2284 274.3 18.7119 266.464L81.7021 200.544C89.1895 192.713 99.4813 188.176 110.313 187.931Z" />
                      <path d="M335.537 81.6833C345.154 81.5677 354.422 85.276 361.305 91.9929C368.188 98.7098 372.121 107.885 372.24 117.502C372.359 127.118 368.654 136.388 361.94 143.273L115.46 395.843C108.741 402.724 99.5629 406.654 89.9464 406.77C80.33 406.886 71.0616 403.177 64.1788 396.461C57.296 389.744 53.3623 380.568 53.2433 370.952C53.1243 361.335 56.8295 352.065 63.5441 345.179L310.025 92.6101C316.744 85.7294 325.921 81.799 335.537 81.6833Z" />
                      <path d="M352.885 173.781C362.971 173.695 372.678 177.618 379.873 184.688C387.067 191.757 391.159 201.395 391.25 211.481C391.34 221.566 387.42 231.275 380.353 238.472L274.463 346.233C267.391 353.424 257.752 357.512 247.667 357.599C237.581 357.685 227.873 353.763 220.678 346.693C213.484 339.624 209.392 329.986 209.302 319.9C209.212 309.815 213.131 300.105 220.198 292.908L326.087 185.149C333.16 177.957 342.799 173.868 352.885 173.781Z" />
                    </clipPath>
                  </defs>
                  <image
                    href={image}
                    width="392"
                    height="407"
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#admin-sf-preview-clip)"
                  />
                </svg>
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
