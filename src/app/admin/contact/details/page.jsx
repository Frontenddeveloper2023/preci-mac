"use client";

import { useEffect, useState } from "react";
import {
  RotateCcw,
  Save,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
} from "lucide-react";
import {
  useGetContactDetailsQuery,
  useUpdateContactDetailsMutation,
} from "@/lib/Redux/contactApi";
import { AdminFormSkeleton } from "@/components/common/AdminSkeleton";

const EMPTY_CONTACT = {
  infoTag: "",
  heading: "",
  sideHeading: "",
  sideDescription: "",
  address: "",
  phone: "",
  mobiles: [],
  whatsapp: "",
  emails: [],
  gstNo: "",
};

function normalizeContact(data) {
  return {
    infoTag: data?.infoTag || "",
    heading: data?.heading || "",
    sideHeading: data?.sideHeading || "",
    sideDescription: data?.sideDescription || "",
    address: data?.address || "",
    phone: data?.phone || "",
    mobiles: Array.isArray(data?.mobiles) ? data.mobiles : [],
    whatsapp: data?.whatsapp || "",
    emails: Array.isArray(data?.emails) ? data.emails : [],
    gstNo: data?.gstNo || "",
  };
}

export default function AdminContactDetailsPage() {
  const { data: fetchedData, isLoading, error: fetchError } = useGetContactDetailsQuery();
  const [updateDetails, { isLoading: saving }] = useUpdateContactDetailsMutation();

  const [initialData, setInitialData] = useState(EMPTY_CONTACT);
  const [formData, setFormData] = useState(EMPTY_CONTACT);
  const [newMobile, setNewMobile] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!fetchedData) return;
    const normalized = normalizeContact(fetchedData);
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

  const handleAddList = (key, value, clearInput) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    setFormData((prev) => ({ ...prev, [key]: [...prev[key], trimmed] }));
    clearInput("");
    clearMessages();
  };

  const handleUpdateList = (key, idx, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: prev[key].map((item, i) => (i === idx ? value : item)),
    }));
    clearMessages();
  };

  const handleRemoveList = (key, idx) => {
    setFormData((prev) => ({
      ...prev,
      [key]: prev[key].filter((_, i) => i !== idx),
    }));
    clearMessages();
  };

  const handleReset = () => {
    setFormData(initialData);
    setNewMobile("");
    setNewEmail("");
    clearMessages();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSavedMsg("");
    setErrorMsg("");

    const payload = {
      ...formData,
      mobiles: [
        ...formData.mobiles,
        ...(newMobile.trim() ? [newMobile.trim()] : []),
      ]
        .map((s) => s.trim())
        .filter(Boolean),
      emails: [
        ...formData.emails,
        ...(newEmail.trim() ? [newEmail.trim()] : []),
      ]
        .map((s) => s.trim())
        .filter(Boolean),
    };

    try {
      const updated = await updateDetails(payload).unwrap();
      const normalized = normalizeContact(updated);
      setInitialData(normalized);
      setFormData(normalized);
      setNewMobile("");
      setNewEmail("");
      setSavedMsg("Changes saved successfully.");
    } catch (err) {
      setErrorMsg(err?.data?.message || "Unable to save changes right now.");
    }
  };

  if (isLoading) {
    return <AdminFormSkeleton />;
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
          Contact Details
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Edit the Contact page headings, address, phone numbers, email addresses, and GST number.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Headings */}
        <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Page Headings
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                Form Info Tag
              </label>
              <input
                type="text"
                value={formData.infoTag ?? ""}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, infoTag: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. KEEP IN TOUCH"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                Form Heading
              </label>
              <input
                type="text"
                value={formData.heading ?? ""}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, heading: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. Get In Touch With Our Engineering Team"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                Info Column Heading
              </label>
              <input
                type="text"
                value={formData.sideHeading ?? ""}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, sideHeading: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. Contact Information"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                GST Number
              </label>
              <input
                type="text"
                value={formData.gstNo ?? ""}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, gstNo: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. 29AAJFP3953G1ZW"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
              Info Column Description
            </label>
            <textarea
              rows={2}
              value={formData.sideDescription ?? ""}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, sideDescription: e.target.value }));
                clearMessages();
              }}
              placeholder="Short intro beside the contact form..."
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white resize-y"
            />
          </div>
        </div>

        {/* Location & Phone */}
        <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Location &amp; Phone
          </h3>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
              Factory Address
            </label>
            <textarea
              rows={3}
              value={formData.address ?? ""}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, address: e.target.value }));
                clearMessages();
              }}
              placeholder={"Shed No B-57, KSSIDC Industrial Estate,\nKumbalagodu, Bengaluru - 560074,\nKarnataka, India"}
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white resize-y"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                Landline Phone
              </label>
              <input
                type="text"
                value={formData.phone ?? ""}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, phone: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. +91 80-28437343"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                WhatsApp Number
              </label>
              <input
                type="text"
                value={formData.whatsapp ?? ""}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, whatsapp: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. +91 9740 33 43 43"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>
          </div>

          {/* Mobile Numbers & Emails */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-1">
            {[
              {
                key: "mobiles",
                label: "Mobile Numbers",
                draft: newMobile,
                setDraft: setNewMobile,
                placeholder: "e.g. +91 9740334343",
              },
              {
                key: "emails",
                label: "Email Addresses",
                draft: newEmail,
                setDraft: setNewEmail,
                placeholder: "e.g. precimac2004@gmail.com",
              },
            ].map(({ key, label, draft, setDraft, placeholder }) => (
              <div
                key={key}
                className="rounded-xl border border-gray-200 bg-[#F3F5F9]/45 p-4 space-y-2.5"
              >
                <span className="block text-xs font-bold text-[#15181D]">
                  {label} ({formData[key].length})
                </span>

                {formData[key].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => handleUpdateList(key, idx, e.target.value)}
                      className="min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm outline-none focus:border-[#F28C28]"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveList(key, idx)}
                      aria-label="Remove item"
                      className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 cursor-pointer shrink-0"
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  </div>
                ))}

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddList(key, draft, setDraft);
                      }
                    }}
                    placeholder={placeholder}
                    className="min-w-0 flex-1 rounded-lg border border-dashed border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#F28C28]"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddList(key, draft, setDraft)}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#15181D] hover:bg-[#F28C28] px-3 py-2 text-xs font-semibold text-white cursor-pointer transition-colors shrink-0"
                  >
                    <Plus size={14} aria-hidden="true" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            ))}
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

