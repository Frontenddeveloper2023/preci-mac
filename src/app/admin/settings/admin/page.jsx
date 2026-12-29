"use client";

import { useEffect, useState } from "react";
import {
  Shield,
  UserCheck,
  KeyRound,
  Eye,
  EyeOff,
  Save,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { withBasePath } from "@/lib/basePath";

export default function AdminAccountSettingsPage() {
  const [username, setUsername] = useState("admin");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("precimac_admin_auth");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.username) setUsername(parsed.username);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const clearMessages = () => {
    if (savedMsg) setSavedMsg("");
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearMessages();

    if (!currentPassword || !newPassword || !confirmPassword) {
      setErrorMsg("Please fill in all password fields.");
      return;
    }
    if (newPassword.length < 6) {
      setErrorMsg("New password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg("New password and confirm password do not match.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch(withBasePath("/api/admin/password"), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json?.success) {
        setErrorMsg(json?.message || "Unable to update password right now.");
        return;
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setSavedMsg("Admin password updated successfully.");
    } catch {
      setErrorMsg("Unable to update password right now.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto w-full space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
          Admin Account
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          View your account details and change your admin login password.
        </p>
      </div>

      {/* Account Info Card */}
      <div className="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#F28C28]/10 text-[#F28C28] flex items-center justify-center shrink-0">
            <Shield size={22} aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#15181D]">{username}</h3>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
              <UserCheck size={13} aria-hidden="true" />
              <span>Active Administrator</span>
            </span>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="rounded-xl bg-[#F3F5F9]/70 px-4 py-3">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500">
              Username
            </span>
            <span className="font-semibold text-[#15181D] mt-0.5 block">
              {username}
            </span>
          </div>

          <div className="rounded-xl bg-[#F3F5F9]/70 px-4 py-3">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500">
              Role
            </span>
            <span className="font-semibold text-[#15181D] mt-0.5 block">
              Admin
            </span>
          </div>
        </div>
      </div>

      {/* Change Password Card */}
      <form
        onSubmit={handleSubmit}
        autoComplete="off"
        className="rounded-2xl border border-gray-200/80 bg-white p-6 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5"
      >
        <div className="flex items-center gap-2.5">
          <KeyRound size={17} className="text-[#F28C28]" aria-hidden="true" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Change Admin Password
          </h3>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
              Current Password
            </label>
            <div className="relative">
              <input
                type={showCurrent ? "text" : "password"}
                autoComplete="current-password"
                value={currentPassword}
                onChange={(e) => {
                  setCurrentPassword(e.target.value);
                  clearMessages();
                }}
                placeholder="Enter current password"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 pl-4 pr-10 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
              />
              <button
                type="button"
                onClick={() => setShowCurrent((p) => !p)}
                aria-label={showCurrent ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#15181D] cursor-pointer"
              >
                {showCurrent ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showNew ? "text" : "password"}
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    clearMessages();
                  }}
                  placeholder="Min. 6 characters"
                  className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 pl-4 pr-10 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowNew((p) => !p)}
                  aria-label={showNew ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#15181D] cursor-pointer"
                >
                  {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    clearMessages();
                  }}
                  placeholder="Re-enter new password"
                  className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 pl-4 pr-10 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((p) => !p)}
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#15181D] cursor-pointer"
                >
                  {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-100">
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

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#F28C28] hover:bg-[#dc7b1d] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm shadow-[#F28C28]/25 transition-colors cursor-pointer disabled:opacity-60"
          >
            <Save size={15} aria-hidden="true" />
            <span>{saving ? "Updating..." : "Update Password"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
