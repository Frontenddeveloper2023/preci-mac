"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  X,
  ImagePlus,
  Trash2,
  Save,
  Plus,
  Video,
  Images,
} from "lucide-react";
import { uploadImageFile } from "@/lib/uploadImage";

const EMPTY_ACTIVITY = {
  title: "",
  date: "",
  coverImage: "",
  description: "",
  photos: [],
  videos: [],
};

function toDateInputValue(value) {
  if (!value) {
    return new Date().toISOString().slice(0, 10);
  }
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) {
    return new Date().toISOString().slice(0, 10);
  }
  return d.toISOString().slice(0, 10);
}

export default function ActivityModal({
  isOpen,
  mode = "add",
  initialData = null,
  onClose,
  onSubmit,
  saving = false,
}) {
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState(EMPTY_ACTIVITY);
  const [newVideoSrc, setNewVideoSrc] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    if (mode === "edit" && initialData) {
      setFormData({
        title: initialData.title || "",
        date: toDateInputValue(initialData.date),
        coverImage: initialData.coverImage || "",
        description: initialData.description || "",
        photos: Array.isArray(initialData.photos) ? initialData.photos : [],
        videos: Array.isArray(initialData.videos) ? initialData.videos : [],
      });
    } else {
      setFormData({
        ...EMPTY_ACTIVITY,
        date: new Date().toISOString().slice(0, 10),
      });
    }
    setNewVideoSrc("");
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

  const handleCoverUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg("");
    try {
      const url = await uploadImageFile(file, {
        oldUrl: formData.coverImage,
        prefix: "activity-cover",
      });
      setFormData((prev) => ({
        ...prev,
        coverImage: url,
      }));
    } catch (err) {
      setErrorMsg(err?.message || "Unable to upload cover image right now.");
    }
    e.target.value = "";
  };

  const handleAddPhotos = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setErrorMsg("");
    try {
      const urls = await Promise.all(
        files.map((file) => uploadImageFile(file, { prefix: "activity" }))
      );
      setFormData((prev) => ({
        ...prev,
        photos: [
          ...prev.photos,
          ...urls.map((src) => ({ src, caption: "" })),
        ],
      }));
    } catch (err) {
      setErrorMsg(err?.message || "Unable to upload one or more photos.");
    }
    e.target.value = "";
  };

  const handlePhotoCaption = (idx, caption) => {
    setFormData((prev) => ({
      ...prev,
      photos: prev.photos.map((p, i) => (i === idx ? { ...p, caption } : p)),
    }));
  };

  const handleRemovePhoto = (idx) => {
    setFormData((prev) => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== idx),
    }));
  };

  const handleAddVideo = () => {
    const trimmed = newVideoSrc.trim();
    if (!trimmed) return;
    setFormData((prev) => ({
      ...prev,
      videos: [...prev.videos, { src: trimmed }],
    }));
    setNewVideoSrc("");
  };

  const handleRemoveVideo = (idx) => {
    setFormData((prev) => ({
      ...prev,
      videos: prev.videos.filter((_, i) => i !== idx),
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.coverImage) {
      setErrorMsg("Title and cover image are required.");
      return;
    }
    setErrorMsg("");

    const finalVideos = [
      ...formData.videos,
      ...(newVideoSrc.trim() ? [{ src: newVideoSrc.trim() }] : []),
    ];

    await onSubmit({
      title: formData.title.trim(),
      date: formData.date || new Date().toISOString().slice(0, 10),
      coverImage: formData.coverImage,
      description: formData.description.trim(),
      photos: formData.photos.filter((p) => p?.src),
      videos: finalVideos.filter((v) => v?.src?.trim()),
    });
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl overflow-hidden bg-white shadow-2xl border border-gray-200/80">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#15181D] text-white shrink-0">
          <h3 className="text-sm font-bold">
            {mode === "edit" ? "Edit Activity" : "Add Activity"}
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

        <form onSubmit={handleFormSubmit} className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Cover Image */}
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Cover Image
            </span>
            {formData.coverImage ? (
              <div className="relative rounded-xl border border-gray-200 bg-[#F3F5F9] overflow-hidden h-40">
                <img
                  src={formData.coverImage}
                  alt={formData.title || "Cover preview"}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2 flex items-center gap-1.5">
                  <label className="p-1.5 rounded-lg bg-white/95 border border-gray-200 text-[#15181D] hover:border-[#F28C28] shadow cursor-pointer">
                    <ImagePlus size={13} aria-hidden="true" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleCoverUpload}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, coverImage: "" }))}
                    aria-label="Remove cover image"
                    className="p-1.5 rounded-lg bg-red-600 text-white shadow hover:bg-red-700 cursor-pointer"
                  >
                    <Trash2 size={13} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center gap-1.5 h-32 rounded-xl border-2 border-dashed border-gray-300 hover:border-[#F28C28] bg-[#F3F5F9]/60 cursor-pointer transition-colors">
                <ImagePlus size={20} className="text-gray-400" aria-hidden="true" />
                <span className="text-xs font-semibold text-gray-500">
                  Upload Cover Image
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverUpload}
                  className="hidden"
                />
              </label>
            )}
            <p className="text-[11px] text-gray-500 mt-1.5">
              Recommended: <span className="font-semibold text-[#15181D]">900 × 600 px</span> (3:2 Landscape) &middot; JPG / WebP &middot; Max 500 KB – 1 MB
            </p>
          </div>

          {/* Title & Date */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label
                htmlFor="activityTitle"
                className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1"
              >
                Title
              </label>
              <input
                id="activityTitle"
                type="text"
                value={formData.title}
                onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="e.g. Export Excellence Award"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-3.5 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
              />
            </div>

            <div>
              <label
                htmlFor="activityDate"
                className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1"
              >
                Event Date
              </label>
              <input
                id="activityDate"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-3.5 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="activityDesc"
              className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1"
            >
              Description
            </label>
            <textarea
              id="activityDesc"
              rows={4}
              value={formData.description}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, description: e.target.value }))
              }
              placeholder="Write activity details..."
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-3.5 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15 resize-y"
            />
          </div>

          {/* Photographs */}
          <div className="rounded-xl border border-gray-200 bg-[#F3F5F9]/45 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15181D]">
                <Images size={14} className="text-[#F28C28]" aria-hidden="true" />
                <span>Photographs ({formData.photos.length})</span>
              </span>
              <label className="inline-flex items-center gap-1 rounded-lg bg-[#15181D] hover:bg-[#F28C28] px-3 py-1.5 text-[11px] font-semibold text-white cursor-pointer transition-colors">
                <Plus size={12} aria-hidden="true" />
                <span>Add Photos</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleAddPhotos}
                  className="hidden"
                />
              </label>
            </div>
            <p className="text-[11px] text-gray-500 -mt-1.5">
              Recommended: <span className="font-semibold text-[#15181D]">900 × 600 px</span> (3:2 Landscape) &middot; Max 500 KB – 1 MB each
            </p>

            {formData.photos.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {formData.photos.map((photo, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white p-2"
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption || `Photo ${idx + 1}`}
                      className="w-12 h-10 rounded object-cover shrink-0 bg-gray-100"
                    />
                    <input
                      type="text"
                      value={photo.caption || ""}
                      onChange={(e) => handlePhotoCaption(idx, e.target.value)}
                      placeholder="Caption (optional)"
                      className="min-w-0 flex-1 text-xs border border-gray-200 rounded px-2 py-1 outline-none focus:border-[#F28C28]"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(idx)}
                      aria-label="Remove photo"
                      className="p-1 text-gray-400 hover:text-red-600 cursor-pointer shrink-0"
                    >
                      <Trash2 size={13} aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Videos */}
          <div className="rounded-xl border border-gray-200 bg-[#F3F5F9]/45 p-4 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15181D]">
              <Video size={14} className="text-[#F28C28]" aria-hidden="true" />
              <span>Videos ({formData.videos.length})</span>
            </span>

            {formData.videos.length > 0 && (
              <div className="space-y-2">
                {formData.videos.map((vid, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs"
                  >
                    <p className="min-w-0 flex-1 font-medium text-[#15181D] truncate">
                      {vid.src}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleRemoveVideo(idx)}
                      aria-label="Remove video"
                      className="p-1 text-gray-400 hover:text-red-600 cursor-pointer shrink-0"
                    >
                      <Trash2 size={13} aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2">
              <input
                type="url"
                value={newVideoSrc}
                onChange={(e) => setNewVideoSrc(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddVideo();
                  }
                }}
                placeholder="Paste video link (e.g. https://.../video.mp4)"
                className="min-w-0 flex-1 rounded-lg border border-dashed border-gray-300 bg-white px-3 py-2 text-xs sm:text-sm outline-none focus:border-[#F28C28]"
              />
              <button
                type="button"
                onClick={handleAddVideo}
                className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#15181D] hover:bg-[#F28C28] px-3.5 py-2 text-xs font-semibold text-white cursor-pointer transition-colors shrink-0"
              >
                <Plus size={13} aria-hidden="true" />
                <span>Add</span>
              </button>
            </div>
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
                  : "Add Activity"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}

