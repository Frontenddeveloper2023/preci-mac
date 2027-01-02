"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { ImagePlus, Save, X } from "lucide-react";

export default function CapabilityCardModal({
  open,
  editingIndex,
  draftCard,
  onChangeDraft,
  onSelectImage,
  onClose,
  onSubmit,
}) {
  // Close on Escape key & lock background scroll while open
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={editingIndex === null ? "Add Capability Card" : "Edit Capability Card"}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        className="w-full max-w-sm max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-2xl border border-gray-200 overflow-hidden admin-page-enter"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-[#15181D] text-white shrink-0">
          <h3 className="text-sm font-bold tracking-wide">
            {editingIndex === null ? "Add Capability Card" : `Edit Card ${editingIndex + 1}`}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close popup"
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#F28C28] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-4 space-y-3 overflow-y-auto">
          {/* Image Upload */}
          <label className="group relative flex h-28 w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-dashed border-gray-300 bg-[#F3F5F9]/60 hover:border-[#F28C28] transition-colors">
            {draftCard.image ? (
              <>
                <img
                  src={draftCard.image}
                  alt={draftCard.title || "Card preview"}
                  className="h-full w-full object-cover"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-xs font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  Change Image
                </span>
              </>
            ) : (
              <span className="flex flex-col items-center gap-1.5 text-gray-400">
                <ImagePlus size={24} aria-hidden="true" />
                <span className="text-xs font-medium">Upload Image</span>
              </span>
            )}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => onSelectImage(e.target.files?.[0])}
            />
          </label>
          <p className="text-[11px] text-gray-500 text-center leading-snug -mt-1.5">
            Recommended: <span className="font-semibold text-[#15181D]">800 × 600 px</span> (4:3) &middot; Max 500 KB – 1 MB
          </p>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Title
            </label>
            <input
              type="text"
              value={draftCard.title}
              onChange={(e) => onChangeDraft("title", e.target.value)}
              placeholder="Enter card title"
              required
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-3 py-2 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Description
            </label>
            <textarea
              rows={2}
              value={draftCard.description}
              onChange={(e) => onChangeDraft("description", e.target.value)}
              placeholder="Short description..."
              required
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-3 py-2 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors resize-y"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-200 bg-white hover:bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-700 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#F28C28] hover:bg-[#dc7b1d] px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-[#F28C28]/25 transition-colors cursor-pointer"
            >
              <Save size={14} aria-hidden="true" />
              <span>{editingIndex === null ? "Add Card" : "Update Card"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
