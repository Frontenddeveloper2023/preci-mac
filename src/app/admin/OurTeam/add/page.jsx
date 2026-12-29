"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ImagePlus,
  Trash2,
  User,
  Save,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { useCreateTeamMemberMutation } from "@/lib/Redux/teamApi";

export default function AdminAddTeamMemberPage() {
  const router = useRouter();
  const [createMember, { isLoading: saving }] = useCreateTeamMemberMutation();

  const [formData, setFormData] = useState({
    name: "",
    designation: "",
    image: "",
    sortOrder: 0,
    isActive: true,
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [savedMsg, setSavedMsg] = useState("");

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({ ...prev, image: String(reader.result || "") }));
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSavedMsg("");

    if (!formData.name.trim() || !formData.designation.trim()) {
      setErrorMsg("Name and designation are required.");
      return;
    }

    try {
      await createMember({
        name: formData.name.trim(),
        designation: formData.designation.trim(),
        image: formData.image,
        sortOrder: Number(formData.sortOrder) || 0,
        isActive: formData.isActive,
      }).unwrap();

      setSavedMsg("Team member added successfully.");
      setTimeout(() => {
        router.push("/admin/OurTeam");
      }, 600);
    } catch (err) {
      setErrorMsg(err?.data?.message || "Unable to add team member right now.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto w-full space-y-6">
      <div>
        <Link
          href="/admin/OurTeam"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#F28C28] transition-colors mb-2"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to All Members</span>
        </Link>
        <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
          Add Team Member
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Add a new member to display on the Our Team page.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5"
      >
        {/* Photo */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          {formData.image ? (
            <div className="relative w-24 h-24 shrink-0">
              <img
                src={formData.image}
                alt="Member preview"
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
            <div className="w-24 h-24 rounded-full border-2 border-dashed border-gray-300 bg-[#F3F5F9] flex items-center justify-center text-gray-400 shrink-0">
              <User size={30} aria-hidden="true" />
            </div>
          )}

          <div className="space-y-1.5">
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-600">
              Member Photo
            </span>
            <label className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white hover:border-[#F28C28] px-3.5 py-2 text-xs font-semibold text-[#15181D] cursor-pointer transition-colors">
              <ImagePlus size={14} aria-hidden="true" />
              <span>{formData.image ? "Change Photo" : "Upload Photo"}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="name"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="e.g. Mohan"
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
            />
          </div>

          <div>
            <label
              htmlFor="designation"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
            >
              Designation
            </label>
            <input
              id="designation"
              type="text"
              value={formData.designation}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, designation: e.target.value }))
              }
              placeholder="e.g. Managing Partner"
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 pt-1">
          <div className="w-28">
            <label
              htmlFor="sortOrder"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
            >
              Display Order
            </label>
            <input
              id="sortOrder"
              type="number"
              value={formData.sortOrder}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, sortOrder: e.target.value }))
              }
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-3.5 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
            />
          </div>

          <div className="flex items-center gap-2.5 pt-5">
            <span className="text-xs font-semibold text-gray-600">Visible on site</span>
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

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
          <Link
            href="/admin/OurTeam"
            className="rounded-xl border border-gray-200 bg-white hover:bg-gray-50 px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#F28C28] hover:bg-[#dc7b1d] px-5 py-2.5 text-sm font-semibold text-white shadow-sm cursor-pointer transition-colors disabled:opacity-60"
          >
            <Save size={15} aria-hidden="true" />
            <span>{saving ? "Saving..." : "Add Member"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

