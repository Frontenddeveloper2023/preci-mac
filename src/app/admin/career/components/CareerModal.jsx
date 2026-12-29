"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, Save, Plus, Trash2 } from "lucide-react";

const EMPTY_JOB = {
  title: "",
  department: "Manufacturing",
  type: "Full-time",
  experience: "",
  description: "",
  responsibilities: [],
  qualifications: [],
  skills: [],
  emailSubject: "",
};

function StringListEditor({ label, items, onChange, placeholder }) {
  const [draft, setDraft] = useState("");

  const addItem = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onChange([...items, trimmed]);
    setDraft("");
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-[#F3F5F9]/45 p-3.5 space-y-2">
      <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-600">
        {label} ({items.length})
      </span>

      {items.map((item, idx) => (
        <div key={idx} className="flex items-center gap-2">
          <input
            type="text"
            value={item}
            onChange={(e) =>
              onChange(items.map((v, i) => (i === idx ? e.target.value : v)))
            }
            className="min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#F28C28]"
          />
          <button
            type="button"
            onClick={() => onChange(items.filter((_, i) => i !== idx))}
            aria-label="Remove item"
            className="p-1 text-gray-400 hover:text-red-600 cursor-pointer shrink-0"
          >
            <Trash2 size={13} aria-hidden="true" />
          </button>
        </div>
      ))}

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addItem();
            }
          }}
          placeholder={placeholder}
          className="min-w-0 flex-1 rounded-lg border border-dashed border-gray-300 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#F28C28]"
        />
        <button
          type="button"
          onClick={addItem}
          className="inline-flex items-center gap-1 rounded-lg bg-[#15181D] hover:bg-[#F28C28] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer transition-colors shrink-0"
        >
          <Plus size={12} aria-hidden="true" />
          <span>Add</span>
        </button>
      </div>
    </div>
  );
}

export default function CareerModal({
  isOpen,
  mode = "add",
  initialData = null,
  onClose,
  onSubmit,
  saving = false,
}) {
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState(EMPTY_JOB);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    if (mode === "edit" && initialData) {
      setFormData({
        title: initialData.title || "",
        department: initialData.department || "Manufacturing",
        type: initialData.type || "Full-time",
        experience: initialData.experience || "",
        description: initialData.description || "",
        responsibilities: Array.isArray(initialData.responsibilities)
          ? initialData.responsibilities
          : [],
        qualifications: Array.isArray(initialData.qualifications)
          ? initialData.qualifications
          : [],
        skills: Array.isArray(initialData.skills) ? initialData.skills : [],
        emailSubject: initialData.emailSubject || "",
      });
    } else {
      setFormData(EMPTY_JOB);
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

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setErrorMsg("Job title is required.");
      return;
    }
    setErrorMsg("");
    await onSubmit({
      ...formData,
      title: formData.title.trim(),
      department: formData.department.trim() || "Manufacturing",
      type: formData.type.trim() || "Full-time",
      experience: formData.experience.trim(),
      description: formData.description.trim(),
      responsibilities: formData.responsibilities.map((s) => s.trim()).filter(Boolean),
      qualifications: formData.qualifications.map((s) => s.trim()).filter(Boolean),
      skills: formData.skills.map((s) => s.trim()).filter(Boolean),
      emailSubject:
        formData.emailSubject.trim() ||
        `Application for ${formData.title.trim()} Position`,
    });
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl overflow-hidden bg-white shadow-2xl border border-gray-200/80">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#15181D] text-white shrink-0">
          <h3 className="text-sm font-bold">
            {mode === "edit" ? "Edit Job Opening" : "Add Job Opening"}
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

        <form onSubmit={handleFormSubmit} className="flex-1 overflow-y-auto p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1">
                Job Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="e.g. CNC / VMC Machine Operator"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-3.5 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1">
                Department
              </label>
              <input
                type="text"
                value={formData.department}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, department: e.target.value }))
                }
                placeholder="e.g. Manufacturing"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-3.5 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1">
                Employment Type
              </label>
              <input
                type="text"
                value={formData.type}
                onChange={(e) => setFormData((prev) => ({ ...prev, type: e.target.value }))}
                placeholder="e.g. Full-time"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-3.5 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1">
                Experience
              </label>
              <input
                type="text"
                value={formData.experience}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, experience: e.target.value }))
                }
                placeholder="e.g. 1–3 Years Experience"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-3.5 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1">
                Resume Email Subject
              </label>
              <input
                type="text"
                value={formData.emailSubject}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, emailSubject: e.target.value }))
                }
                placeholder="Auto-generated if left blank"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-3.5 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1">
              Short Description
            </label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, description: e.target.value }))
              }
              placeholder="Write a brief overview of this role..."
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-3.5 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white resize-y"
            />
          </div>

          <StringListEditor
            label="Key Responsibilities"
            items={formData.responsibilities}
            onChange={(responsibilities) =>
              setFormData((prev) => ({ ...prev, responsibilities }))
            }
            placeholder="Add responsibility..."
          />

          <StringListEditor
            label="Qualifications"
            items={formData.qualifications}
            onChange={(qualifications) =>
              setFormData((prev) => ({ ...prev, qualifications }))
            }
            placeholder="Add qualification..."
          />

          <StringListEditor
            label="Required Skills"
            items={formData.skills}
            onChange={(skills) => setFormData((prev) => ({ ...prev, skills }))}
            placeholder="Add skill..."
          />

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
                  : "Add Opening"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}

