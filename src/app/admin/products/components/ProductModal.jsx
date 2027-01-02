"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, ImagePlus, Trash2, Save } from "lucide-react";
import { uploadImageFile } from "@/lib/uploadImage";

const EMPTY_PRODUCT = {
  name: "",
  image: "",
};

export default function ProductModal({
  isOpen,
  mode = "add",
  initialData = null,
  onClose,
  onSubmit,
  saving = false,
}) {
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState(EMPTY_PRODUCT);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    if (mode === "edit" && initialData) {
      setFormData({
        name: initialData.name || "",
        image: initialData.image || "",
      });
    } else {
      setFormData(EMPTY_PRODUCT);
    }
    setErrorMsg("");
  }, [isOpen, mode, initialData]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape" && !saving) onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, saving, onClose]);

  if (!isOpen || !mounted) return null;

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg("");
    try {
      const url = await uploadImageFile(file, {
        oldUrl: formData.image,
        prefix: "product",
      });
      setFormData((prev) => ({ ...prev, image: url }));
    } catch (err) {
      setErrorMsg(err?.message || "Unable to upload image right now.");
    }
    e.target.value = "";
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.image) {
      setErrorMsg("Product name and image are required.");
      return;
    }
    setErrorMsg("");
    await onSubmit({
      name: formData.name.trim(),
      image: formData.image,
    });
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      }}
    >
      <div className="w-full max-w-sm rounded-2xl overflow-hidden bg-white shadow-2xl border border-gray-200/80">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#15181D] text-white">
          <h3 className="text-sm font-bold">
            {mode === "edit" ? "Edit Product" : "Add Product"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close modal"
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer transition-colors disabled:opacity-50"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleFormSubmit} className="p-5 space-y-4">
          {/* Image Upload */}
          <div>
            {formData.image ? (
              <div className="relative rounded-xl border border-gray-200 bg-[#F3F5F9] overflow-hidden h-40 flex items-center justify-center p-2">
                <img
                  src={formData.image}
                  alt={formData.name || "Product preview"}
                  className="max-h-full max-w-full object-contain"
                />
                <div className="absolute top-2 right-2 flex items-center gap-1.5">
                  <label className="p-1.5 rounded-lg bg-white/95 border border-gray-200 text-[#15181D] hover:border-[#F28C28] shadow cursor-pointer">
                    <ImagePlus size={13} aria-hidden="true" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, image: "" }))}
                    aria-label="Remove image"
                    className="p-1.5 rounded-lg bg-red-600 text-white shadow hover:bg-red-700 cursor-pointer"
                  >
                    <Trash2 size={13} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center gap-1.5 h-36 rounded-xl border-2 border-dashed border-gray-300 hover:border-[#F28C28] bg-[#F3F5F9]/60 cursor-pointer transition-colors">
                <ImagePlus size={22} className="text-gray-400" aria-hidden="true" />
                <span className="text-xs font-semibold text-gray-500">
                  Upload Product Image
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            )}
            <p className="text-[11px] text-gray-500 text-center mt-1.5 leading-snug">
              Recommended: <span className="font-semibold text-[#15181D]">800 × 600 px</span> (4:3) or <span className="font-semibold text-[#15181D]">800 × 800 px</span> (1:1) &middot; Max 500 KB – 1 MB
            </p>
          </div>

          {/* Product Name */}
          <div>
            <label
              htmlFor="productName"
              className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1"
            >
              Product Name
            </label>
            <input
              id="productName"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="e.g. Hydraulic End Cover"
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-3.5 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
            />
          </div>

          {errorMsg && (
            <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {errorMsg}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-xl border border-gray-200 bg-white hover:bg-gray-50 px-3.5 py-2 text-xs font-semibold text-gray-700 cursor-pointer transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#F28C28] hover:bg-[#dc7b1d] px-4 py-2 text-xs font-semibold text-white cursor-pointer transition-colors disabled:opacity-60"
            >
              <Save size={13} aria-hidden="true" />
              <span>
                {saving
                  ? "Saving..."
                  : mode === "edit"
                  ? "Save Changes"
                  : "Add Product"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
