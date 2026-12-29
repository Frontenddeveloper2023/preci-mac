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
import { withBasePath } from "@/lib/basePath";
import { AdminFormSkeleton } from "@/components/common/AdminSkeleton";

const EMPTY_FOOTER = {
  description: "",
  capabilitiesTitle: "Our Capabilities",
  capabilities: [],
  address: "",
  phone: "",
  emails: [],
};

function normalizeFooter(data) {
  return {
    description: data?.description || "",
    capabilitiesTitle: data?.capabilitiesTitle || "Our Capabilities",
    capabilities: Array.isArray(data?.capabilities) ? data.capabilities : [],
    address: data?.address || "",
    phone: data?.phone || "",
    emails: Array.isArray(data?.emails) ? data.emails : [],
  };
}

export default function AdminFooterPage() {
  const [initialData, setInitialData] = useState(EMPTY_FOOTER);
  const [formData, setFormData] = useState(EMPTY_FOOTER);
  const [newCapability, setNewCapability] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch(withBasePath("/api/footer"), {
          credentials: "include",
        });
        const json = await res.json();
        if (!active) return;
        if (json?.success && json?.data) {
          const normalized = normalizeFooter(json.data);
          setInitialData(normalized);
          setFormData(normalized);
        } else {
          setErrorMsg(json?.message || "Unable to load footer content.");
        }
      } catch {
        if (active) setErrorMsg("Unable to load footer content.");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const clearMessages = () => {
    if (savedMsg) setSavedMsg("");
    if (errorMsg) setErrorMsg("");
  };

  const handleAddCapability = () => {
    const trimmed = newCapability.trim();
    if (!trimmed) return;
    setFormData((prev) => ({
      ...prev,
      capabilities: [...prev.capabilities, trimmed],
    }));
    setNewCapability("");
    clearMessages();
  };

  const handleAddEmail = () => {
    const trimmed = newEmail.trim();
    if (!trimmed) return;
    setFormData((prev) => ({
      ...prev,
      emails: [...prev.emails, trimmed],
    }));
    setNewEmail("");
    clearMessages();
  };

  const handleReset = () => {
    setFormData(initialData);
    setNewCapability("");
    setNewEmail("");
    clearMessages();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearMessages();
    setSaving(true);

    const payload = {
      ...formData,
      capabilities: [
        ...formData.capabilities.map((c) => c.trim()).filter(Boolean),
        ...(newCapability.trim() ? [newCapability.trim()] : []),
      ],
      emails: [
        ...formData.emails.map((em) => em.trim()).filter(Boolean),
        ...(newEmail.trim() ? [newEmail.trim()] : []),
      ],
    };

    try {
      const res = await fetch(withBasePath("/api/footer"), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json?.success) {
        setErrorMsg(json?.message || "Unable to save footer changes.");
        return;
      }
      const normalized = normalizeFooter(json.data);
      setInitialData(normalized);
      setFormData(normalized);
      setNewCapability("");
      setNewEmail("");
      setSavedMsg("Footer changes saved successfully.");
    } catch {
      setErrorMsg("Unable to save footer changes right now.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <AdminFormSkeleton cardCount={3} />;
  }

  return (
    <div className="max-w-5xl mx-auto w-full space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
          Footer Content
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Edit the footer description, capabilities list, and contact details shown across the website.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 1. Brand Description */}
        <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-6 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            About Description
          </h3>
          <textarea
            rows={4}
            value={formData.description}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, description: e.target.value }));
              clearMessages();
            }}
            placeholder="Short description shown below the footer logo..."
            className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-3 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white resize-y"
          />
        </div>

        {/* 2. Our Capabilities Column */}
        <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-6 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Our Capabilities
          </h3>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
              Column Heading
            </label>
            <input
              type="text"
              value={formData.capabilitiesTitle}
              onChange={(e) => {
                setFormData((prev) => ({
                  ...prev,
                  capabilitiesTitle: e.target.value,
                }));
                clearMessages();
              }}
              placeholder="Our Capabilities"
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
            />
          </div>

          <div className="space-y-2.5">
            {formData.capabilities.map((cap, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="text"
                  value={cap}
                  onChange={(e) => {
                    const val = e.target.value;
                    setFormData((prev) => ({
                      ...prev,
                      capabilities: prev.capabilities.map((item, i) =>
                        i === idx ? val : item
                      ),
                    }));
                    clearMessages();
                  }}
                  className="flex-1 rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({
                      ...prev,
                      capabilities: prev.capabilities.filter((_, i) => i !== idx),
                    }));
                    clearMessages();
                  }}
                  aria-label="Remove capability"
                  className="p-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 size={15} aria-hidden="true" />
                </button>
              </div>
            ))}

            <div className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={newCapability}
                onChange={(e) => setNewCapability(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddCapability();
                  }
                }}
                placeholder="Add capability item..."
                className="flex-1 rounded-xl border border-dashed border-gray-300 bg-white px-4 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28]"
              />
              <button
                type="button"
                onClick={handleAddCapability}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#15181D] hover:bg-[#242933] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                <Plus size={14} aria-hidden="true" />
                <span>Add</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. Get In Touch Column */}
        <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-6 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Get In Touch
          </h3>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
              Address
            </label>
            <textarea
              rows={3}
              value={formData.address}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, address: e.target.value }));
                clearMessages();
              }}
              placeholder="Enter company address..."
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white resize-y"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
              Phone
            </label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, phone: e.target.value }));
                clearMessages();
              }}
              placeholder="e.g. +91 80-28437343"
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
            />
          </div>

          <div className="space-y-2.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600">
              Emails
            </label>
            {formData.emails.map((email, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    const val = e.target.value;
                    setFormData((prev) => ({
                      ...prev,
                      emails: prev.emails.map((item, i) =>
                        i === idx ? val : item
                      ),
                    }));
                    clearMessages();
                  }}
                  className="flex-1 rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({
                      ...prev,
                      emails: prev.emails.filter((_, i) => i !== idx),
                    }));
                    clearMessages();
                  }}
                  aria-label="Remove email"
                  className="p-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 size={15} aria-hidden="true" />
                </button>
              </div>
            ))}

            <div className="flex items-center gap-2 pt-1">
              <input
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddEmail();
                  }
                }}
                placeholder="Add email address..."
                className="flex-1 rounded-xl border border-dashed border-gray-300 bg-white px-4 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28]"
              />
              <button
                type="button"
                onClick={handleAddEmail}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#15181D] hover:bg-[#242933] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                <Plus size={14} aria-hidden="true" />
                <span>Add</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="text-xs sm:text-sm font-medium">
            {savedMsg && (
              <span className="inline-flex items-center gap-1.5 text-emerald-600">
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>{savedMsg}</span>
              </span>
            )}
            {errorMsg && (
              <span className="inline-flex items-center gap-1.5 text-red-600">
                <AlertCircle size={15} aria-hidden="true" />
                <span>{errorMsg}</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleReset}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-gray-700 cursor-pointer disabled:opacity-60"
            >
              <RotateCcw size={15} aria-hidden="true" />
              <span>Reset</span>
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#F28C28] hover:bg-[#dc7b1d] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm shadow-[#F28C28]/25 cursor-pointer disabled:opacity-60"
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

