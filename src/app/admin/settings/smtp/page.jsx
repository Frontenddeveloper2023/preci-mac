"use client";

import { useEffect, useState } from "react";
import {
  RotateCcw,
  Save,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
} from "lucide-react";
import { withBasePath } from "@/lib/basePath";
import { AdminFormSkeleton } from "@/components/common/AdminSkeleton";

const EMPTY_SMTP = {
  host: "",
  port: 587,
  encryption: "tls",
  username: "",
  password: "",
  hasPassword: false,
  fromName: "",
  fromEmail: "",
  receiverEmail: "",
};

function normalizeSmtp(data) {
  return {
    host: data?.host || "",
    port: Number(data?.port) || 587,
    encryption: data?.encryption || "tls",
    username: data?.username || "",
    password: "",
    hasPassword: Boolean(data?.hasPassword),
    fromName: data?.fromName || "",
    fromEmail: data?.fromEmail || "",
    receiverEmail: data?.receiverEmail || "",
  };
}

export default function AdminSmtpSettingsPage() {
  const [initialData, setInitialData] = useState(EMPTY_SMTP);
  const [formData, setFormData] = useState(EMPTY_SMTP);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch(withBasePath("/api/settings/smtp"), {
          credentials: "include",
        });
        const json = await res.json();
        if (!active) return;
        if (json?.success && json?.data) {
          const normalized = normalizeSmtp(json.data);
          setInitialData(normalized);
          setFormData(normalized);
        }
      } catch {
        if (active) setErrorMsg("Unable to load mail settings right now.");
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

  const handleReset = () => {
    setFormData(initialData);
    clearMessages();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSavedMsg("");
    setErrorMsg("");
    setSaving(true);

    try {
      const res = await fetch(withBasePath("/api/settings/smtp"), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(formData),
      });
      const json = await res.json();
      if (!res.ok || !json?.success) {
        setErrorMsg(json?.message || "Unable to save mail settings right now.");
        return;
      }
      const normalized = normalizeSmtp(json.data);
      setInitialData(normalized);
      setFormData(normalized);
      setSavedMsg("Changes saved successfully.");
    } catch {
      setErrorMsg("Unable to save mail settings right now.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <AdminFormSkeleton />;
  }

  return (
    <div className="max-w-4xl mx-auto w-full space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
          SMTP Settings
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Configure outgoing email server settings for website notifications.
        </p>
      </div>

      <form onSubmit={handleSubmit} autoComplete="off" className="space-y-6">
        <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Mail Server Configuration
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                SMTP Host
              </label>
              <input
                type="text"
                value={formData.host ?? ""}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, host: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. smtp.gmail.com"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                Port
              </label>
              <input
                type="number"
                value={formData.port ?? 587}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, port: Number(e.target.value) }));
                  clearMessages();
                }}
                placeholder="587"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                From Email
              </label>
              <input
                type="email"
                name="smtp_from_email"
                autoComplete="off"
                value={formData.fromEmail ?? ""}
                onChange={(e) => {
                  const val = e.target.value;
                  setFormData((prev) => ({ ...prev, fromEmail: val, username: val }));
                  clearMessages();
                }}
                placeholder="e.g. yourname@gmail.com"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                SMTP App Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  name="smtp_app_secret"
                  autoComplete="new-password"
                  value={formData.password ?? ""}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, password: e.target.value }));
                    clearMessages();
                  }}
                  placeholder={
                    formData.hasPassword
                      ? "Saved — leave blank to keep current password"
                      : "Enter 16-letter App Password"
                  }
                  className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 pl-4 pr-10 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((prev) => !prev)}
                  aria-label={showPass ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#15181D] cursor-pointer"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <p className="text-[11px] text-gray-500 mt-1.5">
                Use your email provider&apos;s App Password (not your Admin login password).
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                From Name
              </label>
              <input
                type="text"
                value={formData.fromName ?? ""}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, fromName: e.target.value }));
                  clearMessages();
                }}
                placeholder="e.g. PRECI-MAC Engineering"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                Encryption
              </label>
              <select
                value={formData.encryption ?? "tls"}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, encryption: e.target.value }));
                  clearMessages();
                }}
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              >
                <option value="tls">TLS</option>
                <option value="ssl">SSL</option>
                <option value="none">None</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                Receiver Email
              </label>
              <input
                type="email"
                value={formData.receiverEmail ?? ""}
                onChange={(e) => {
                  setFormData((prev) => ({
                    ...prev,
                    receiverEmail: e.target.value,
                  }));
                  clearMessages();
                }}
                placeholder="e.g. info@precimac.com"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
            </div>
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

