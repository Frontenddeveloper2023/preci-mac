"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, ImagePlus, Trash2, Save, User } from "lucide-react";
import { uploadImageFile } from "@/lib/uploadImage";

const EMPTY_MEMBER = {
  name: "",
  designation: "",
  image: "",
  isActive: true,
};

export default function TeamMemberModal({
  isOpen,
  mode = "add",
  initialData = null,
  onClose,
  onSubmit,
  saving = false,
}) {
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState(EMPTY_MEMBER);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    if (mode === "edit" && initialData) {
      setFormData({
        name: initialData.name || "",
        designation: initialData.designation || "",
        image: initialData.image || "",
        isActive: initialData.isActive !== false,
      });
    } else {
      setFormData(EMPTY_MEMBER);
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
        prefix: "team",
      });
      setFormData((prev) => ({ ...prev, image: url }));
    } catch (err) {
      setErrorMsg(err?.message || "Unable to upload image right now.");
    }
    e.target.value = "";
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.designation.trim()) {
      setErrorMsg("Name and designation are required.");
      return;
    }
    setErrorMsg("");
    await onSubmit({
      name: formData.name.trim(),
      designation: formData.designation.trim(),
      image: formData.image,
      isActive: formData.isActive,
    });
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      }}
    >
      <div className="w-full max-w-sm max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-gray-200/80">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#15181D] text-white">
          <h3 className="text-sm font-bold">
            {mode === "edit" ? "Edit Team Member" : "Add Team Member"}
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
          {/* Photo Upload */}
          <div className="flex flex-col items-center gap-2">
            {formData.image ? (
              <div className="relative group">
                <img
                  src={formData.image}
                  alt={formData.name || "Member preview"}
                  className="w-24 h-24 rounded-full object-cover object-top border-2 border-[#F28C28]/40 bg-gray-100"
                />
                <button
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, image: "" }))}
                  aria-label="Remove photo"
                  className="absolute -top-1 -right-1 p-1.5 rounded-full bg-red-600 text-white shadow hover:bg-red-700 cursor-pointer"
                >
                  <Trash2 size={11} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div className="w-24 h-24 rounded-full border-2 border-dashed border-gray-300 bg-[#F3F5F9] flex items-center justify-center text-gray-400">
                <User size={30} aria-hidden="true" />
              </div>
            )}

            <label className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white hover:border-[#F28C28] px-3 py-1.5 text-xs font-semibold text-[#15181D] cursor-pointer transition-colors">
              <ImagePlus size={13} aria-hidden="true" />
              <span>{formData.image ? "Change Photo" : "Upload Photo"}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>

            <p className="text-[11px] text-gray-500 text-center leading-snug">
              Recommended: <span className="font-semibold text-[#15181D]">600 × 750 px</span> (4:5 Portrait) or <span className="font-semibold text-[#15181D]">600 × 600 px</span> (1:1) &middot; JPG / WebP &middot; Max 500 KB – 1 MB
            </p>
          </div>

          {/* Name */}
          <div>
            <label
              htmlFor="memberName"
              className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1"
            >
              Name
            </label>
            <input
              id="memberName"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="e.g. Mohan"
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-3.5 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
            />
          </div>

          {/* Designation */}
          <div>
            <label
              htmlFor="memberDesignation"
              className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1"
            >
              Designation
            </label>
            <input
              id="memberDesignation"
              type="text"
              value={formData.designation}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, designation: e.target.value }))
              }
              placeholder="e.g. Managing Partner"
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-3.5 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
            />
          </div>

          {/* Active */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-semibold text-gray-600">
              Visible on website
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={formData.isActive}
              onClick={() =>
                setFormData((prev) => ({ ...prev, isActive: !prev.isActive }))
              }
              className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                formData.isActive ? "bg-[#F28C28]" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow-xs transition-transform duration-200 ${
                  formData.isActive ? "translate-x-4.5" : "translate-x-1"
                }`}
              />
            </button>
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
                  : "Add Member"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}

