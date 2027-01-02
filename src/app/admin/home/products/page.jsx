"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  RotateCcw,
  Save,
  CheckCircle2,
  ArrowRight,
  Package,
  AlertCircle,
  Check,
  X,
  ListChecks,
} from "lucide-react";
import {
  useGetHomeContentQuery,
  useUpdateHomeSectionMutation,
} from "@/lib/Redux/homeApi";
import { useGetProductsQuery } from "@/lib/Redux/productsApi";
import { AdminFormSkeleton } from "@/components/common/AdminSkeleton";

const EMPTY_PRODUCTS_SECTION = {
  infoTag: "",
  heading: "",
  description: "",
  showCount: 8,
  selectedProductIds: [],
};

function normalizeProductsSection(data) {
  return {
    infoTag: data?.infoTag || "",
    heading: data?.heading || "",
    description: data?.description || "",
    showCount: Number(data?.showCount) || 8,
    selectedProductIds: Array.isArray(data?.selectedProductIds)
      ? data.selectedProductIds.map(String)
      : [],
  };
}

export default function AdminHomeProductsPage() {
  const { data: fetchedData, isLoading: loading, error: fetchError } = useGetHomeContentQuery(undefined, {
    selectFromResult: ({ data, isLoading, error }) => ({
      data: data?.productsSection,
      isLoading,
      error,
    }),
  });
  const { data: allProducts = [], isLoading: loadingProducts } = useGetProductsQuery();
  const [updateSection, { isLoading: saving }] = useUpdateHomeSectionMutation();

  const [initialData, setInitialData] = useState(EMPTY_PRODUCTS_SECTION);
  const [formData, setFormData] = useState(EMPTY_PRODUCTS_SECTION);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!fetchedData) return;
    const normalized = normalizeProductsSection(fetchedData);
    setInitialData(normalized);
    setFormData(normalized);
  }, [fetchedData]);

  // Clean up any stale/deleted product IDs once products list is loaded
  useEffect(() => {
    if (loadingProducts) return;
    const validIdsSet = new Set(allProducts.map((p) => String(p._id)));
    setFormData((prev) => {
      const cleaned = prev.selectedProductIds.filter((id) => validIdsSet.has(String(id)));
      if (cleaned.length === prev.selectedProductIds.length) return prev;
      return { ...prev, selectedProductIds: cleaned };
    });
  }, [allProducts, loadingProducts]);

  useEffect(() => {
    if (fetchError) {
      setErrorMsg(fetchError?.data?.message || "Failed to load products section.");
    }
  }, [fetchError]);

  useEffect(() => {
    if (!pickerOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setPickerOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [pickerOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      if (name === "showCount") {
        const nextCount = Number(value);
        return {
          ...prev,
          showCount: nextCount,
          selectedProductIds: prev.selectedProductIds.slice(0, nextCount),
        };
      }
      return { ...prev, [name]: value };
    });
    if (savedMsg) setSavedMsg("");
    if (errorMsg) setErrorMsg("");
  };

  const toggleProductSelect = (id) => {
    const strId = String(id);
    setFormData((prev) => {
      const exists = prev.selectedProductIds.includes(strId);
      if (exists) {
        return {
          ...prev,
          selectedProductIds: prev.selectedProductIds.filter((pid) => pid !== strId),
        };
      }
      if (prev.selectedProductIds.length >= prev.showCount) {
        return prev;
      }
      return {
        ...prev,
        selectedProductIds: [...prev.selectedProductIds, strId],
      };
    });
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
      const validIdsSet = new Set(allProducts.map((p) => String(p._id)));
      const cleanedPayload = loadingProducts
        ? formData
        : {
            ...formData,
            selectedProductIds: formData.selectedProductIds.filter((id) =>
              validIdsSet.has(String(id))
            ),
          };
      const updated = await updateSection({
        section: "productsSection",
        data: cleanedPayload,
      }).unwrap();
      const normalized = normalizeProductsSection(updated);
      setInitialData(normalized);
      setFormData(normalized);
      setSavedMsg("Changes saved successfully.");
    } catch (err) {
      setErrorMsg(err?.data?.message || err?.message || "Failed to save products section.");
    }
  };

  const validSelectedIds = loadingProducts
    ? formData.selectedProductIds
    : formData.selectedProductIds.filter((id) =>
        allProducts.some((p) => String(p._id) === String(id))
      );

  const selectedProducts = allProducts.filter((p) =>
    validSelectedIds.includes(String(p._id))
  );

  if (loading) {
    return <AdminFormSkeleton />;
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
          Our Products Section (Homepage)
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Edit the homepage section heading here. Product images are managed once in the{" "}
          <Link href="/admin/products" className="font-semibold text-[#F28C28] hover:underline">
            Products
          </Link>{" "}
          page and synced automatically.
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
            placeholder="Enter products section description..."
            required
            className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-3 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors resize-y"
          />
        </div>

        <div className="space-y-3">
          <label
            htmlFor="showCount"
            className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
          >
            Number of Products to Show on Home
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <select
              id="showCount"
              name="showCount"
              value={formData.showCount}
              onChange={handleChange}
              className="w-full sm:w-56 rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors"
            >
              <option value={4}>4 Products</option>
              <option value={8}>8 Products</option>
              <option value={12}>12 Products</option>
            </select>

            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#15181D] hover:bg-[#F28C28] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              <ListChecks size={16} aria-hidden="true" />
              <span>
                Select Products ({validSelectedIds.length}/{formData.showCount})
              </span>
            </button>
          </div>

          {selectedProducts.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {selectedProducts.map((product) => (
                <span
                  key={product._id}
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-[#F3F5F9]/70 pl-1.5 pr-2.5 py-1 text-xs font-medium text-[#15181D]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-6 h-6 rounded object-contain bg-white border border-gray-100"
                  />
                  <span className="truncate max-w-[140px]">{product.name}</span>
                  <button
                    type="button"
                    onClick={() => toggleProductSelect(product._id)}
                    aria-label={`Remove ${product.name}`}
                    className="text-gray-400 hover:text-red-500 cursor-pointer"
                  >
                    <X size={12} aria-hidden="true" />
                  </button>
                </span>
              ))}
            </div>
          )}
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
            <Package size={14} aria-hidden="true" />
            <span>Manage Product Items</span>
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Product images are loaded from the Products collection — no duplicate uploads needed here.
          </p>
        </div>

        <Link
          href="/admin/products"
          className="inline-flex items-center gap-2 rounded-xl bg-[#15181D] hover:bg-[#F28C28] px-4 py-2 text-xs font-semibold text-white transition-colors w-fit shrink-0"
        >
          <span>Go to Products</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      {/* Product Picker Modal */}
      {pickerOpen &&
        mounted &&
        createPortal(
          <div
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setPickerOpen(false);
            }}
          >
            <div className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl overflow-hidden bg-white shadow-2xl border border-gray-200/80">
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#15181D] text-white shrink-0">
                <div>
                  <h3 className="text-sm font-bold">Select Products for Homepage</h3>
                  <p className="text-[11px] text-gray-400">
                    {validSelectedIds.length} of {formData.showCount} selected
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPickerOpen(false)}
                  aria-label="Close picker"
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5">
                {loadingProducts ? (
                  <p className="text-sm text-gray-500 text-center py-8">Loading products...</p>
                ) : allProducts.length === 0 ? (
                  <div className="text-center py-10 space-y-2">
                    <p className="text-sm font-semibold text-[#15181D]">No products found</p>
                    <Link
                      href="/admin/products"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F28C28] hover:underline"
                    >
                      <span>Add products first</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {allProducts.map((product) => {
                      const isSelected = validSelectedIds.includes(
                        String(product._id)
                      );
                      const limitReached =
                        !isSelected &&
                        validSelectedIds.length >= formData.showCount;
                      return (
                        <button
                          key={product._id}
                          type="button"
                          disabled={limitReached}
                          onClick={() => toggleProductSelect(product._id)}
                          className={`group relative rounded-xl border p-2.5 text-left transition-all ${
                            isSelected
                              ? "border-[#F28C28] bg-[#F28C28]/5 ring-2 ring-[#F28C28]/20 cursor-pointer"
                              : limitReached
                              ? "border-gray-200 bg-gray-50 opacity-45 cursor-not-allowed"
                              : "border-gray-200 bg-white hover:border-[#F28C28]/50 cursor-pointer"
                          }`}
                        >
                          <span
                            className={`absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center border transition-colors ${
                              isSelected
                                ? "bg-[#F28C28] border-[#F28C28] text-white"
                                : "bg-white border-gray-300 text-transparent"
                            }`}
                          >
                            <Check size={12} strokeWidth={3} aria-hidden="true" />
                          </span>

                          <div className="h-24 rounded-lg bg-[#F3F5F9]/70 flex items-center justify-center p-2 mb-2">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                          <p className="text-xs font-semibold text-[#15181D] truncate">
                            {product.name}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between px-5 py-3.5 border-t border-gray-100 bg-gray-50/70 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, selectedProductIds: [] }))
                  }
                  className="text-xs font-semibold text-gray-500 hover:text-red-600 cursor-pointer transition-colors"
                >
                  Clear Selection
                </button>
                <button
                  type="button"
                  onClick={() => setPickerOpen(false)}
                  className="rounded-xl bg-[#F28C28] hover:bg-[#dc7b1d] px-5 py-2 text-xs font-semibold text-white cursor-pointer transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
