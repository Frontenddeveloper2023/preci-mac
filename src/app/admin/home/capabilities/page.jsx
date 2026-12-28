"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  RotateCcw,
  Save,
  CheckCircle2,
  ImagePlus,
  AlertCircle,
} from "lucide-react";
import {
  useGetHomeContentQuery,
  useUpdateHomeSectionMutation,
} from "@/lib/Redux/homeApi";

const EMPTY_HEADER = { infoTag: "", heading: "", description: "" };

function normalizeCapabilities(data) {
  return {
    header: {
      infoTag: data?.infoTag || "",
      heading: data?.heading || "",
      description: data?.description || "",
    },
    items: Array.isArray(data?.items)
      ? data.items.map((item, idx) => ({
          id: item._id || item.id || `${Date.now()}-${idx}`,
          title: item.title || "",
          description: item.description || "",
          image: item.image || "",
        }))
      : [],
  };
}

export default function AdminHomeCapabilitiesPage() {
  const { data: fetchedData, isLoading: loading, error: fetchError } = useGetHomeContentQuery(undefined, {
    selectFromResult: ({ data, isLoading, error }) => ({
      data: data?.capabilities,
      isLoading,
      error,
    }),
  });
  const [updateSection, { isLoading: saving }] = useUpdateHomeSectionMutation();
  const [initialData, setInitialData] = useState({ header: EMPTY_HEADER, items: [] });
  const [header, setHeader] = useState(EMPTY_HEADER);
  const [items, setItems] = useState([]);
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!fetchedData) return;
    const normalized = normalizeCapabilities(fetchedData);
    setInitialData(normalized);
    setHeader(normalized.header);
    setItems(normalized.items);
  }, [fetchedData]);

  useEffect(() => {
    if (fetchError) {
      setErrorMsg(fetchError?.data?.message || "Failed to load capabilities section.");
    }
  }, [fetchError]);

  const handleHeaderChange = (e) => {
    const { name, value } = e.target;
    setHeader((prev) => ({ ...prev, [name]: value }));
    if (savedMsg) setSavedMsg("");
    if (errorMsg) setErrorMsg("");
  };

  const handleItemChange = (id, field, value) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
    if (savedMsg) setSavedMsg("");
    if (errorMsg) setErrorMsg("");
  };

  const handleImageFile = (id, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => handleItemChange(id, "image", reader.result);
    reader.readAsDataURL(file);
  };

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { id: Date.now(), title: "", description: "", image: "" },
    ]);
    if (savedMsg) setSavedMsg("");
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    if (savedMsg) setSavedMsg("");
  };

  const handleReset = () => {
    setHeader(initialData.header);
    setItems(initialData.items);
    setSavedMsg("");
    setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSavedMsg("");
    setErrorMsg("");

    try {
      const payload = {
        ...header,
        items: items.map(({ title, description, image }) => ({
          title,
          description,
          image,
        })),
      };
      const updated = await updateSection({ section: "capabilities", data: payload }).unwrap();
      const normalized = normalizeCapabilities(updated);
      setInitialData(normalized);
      setHeader(normalized.header);
      setItems(normalized.items);
      setSavedMsg("Changes saved successfully.");
    } catch (err) {
      setErrorMsg(err?.data?.message || err?.message || "Failed to save capabilities section.");
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto w-full rounded-2xl border border-gray-200/80 bg-white p-8 text-sm text-gray-500">
        Loading capabilities section...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
          Capabilities Section Content
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Edit the info tag, heading, description, and capability cards displayed on the homepage.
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
              placeholder="Enter capabilities section description..."
              required
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-3 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors resize-y"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
                Capability Cards ({items.length})
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                Upload image, edit title &amp; description for each capability card.
              </p>
            </div>

            <button
              type="button"
              onClick={addItem}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#15181D] hover:bg-[#F28C28] px-3.5 py-2 text-xs font-semibold text-white transition-colors cursor-pointer shrink-0"
            >
              <Plus size={15} aria-hidden="true" />
              <span>Add Card</span>
            </button>
          </div>

          {items.length === 0 ? (
            <div className="rounded-xl border border-dashed border-gray-300 bg-[#F3F5F9]/50 py-10 text-center text-xs text-gray-400">
              No capability cards yet. Click &ldquo;Add Card&rdquo; to create one.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-gray-200 bg-[#F3F5F9]/40 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#15181D]">
                      Card {idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove Card ${idx + 1}`}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <Trash2 size={14} aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>

                  <label className="group relative flex h-36 w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-dashed border-gray-300 bg-white hover:border-[#F28C28] transition-colors">
                    {item.image ? (
                      <>
                        <img
                          src={item.image}
                          alt={item.title || `Capability ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-xs font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                          Change Image
                        </span>
                      </>
                    ) : (
                      <span className="flex flex-col items-center gap-1.5 text-gray-400">
                        <ImagePlus size={22} aria-hidden="true" />
                        <span className="text-xs font-medium">Upload Image</span>
                      </span>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageFile(item.id, e.target.files?.[0])}
                    />
                  </label>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1">
                      Title
                    </label>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => handleItemChange(item.id, "title", e.target.value)}
                      placeholder="Enter card title"
                      required
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      value={item.description}
                      onChange={(e) => handleItemChange(item.id, "description", e.target.value)}
                      placeholder="Short description..."
                      required
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:outline-none transition-colors resize-y"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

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
        </div>
      </form>
    </div>
  );
}
