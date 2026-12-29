"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { withBasePath } from "@/lib/basePath";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please enter both username and password.");
      return;
    }

    setLoading(true);
    try {
      const [result] = await Promise.all([
        onLogin?.({ username: username.trim(), password }),
        new Promise((resolve) => setTimeout(resolve, 900)),
      ]);
      if (result && result.success === false) {
        setError(result.message || "Invalid credentials.");
        setLoading(false);
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b0d10] px-4 py-10 overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className={`absolute -top-28 right-1/4 w-96 h-96 rounded-full bg-[#F28C28]/15 blur-3xl transition-transform duration-700 ease-out ${
            loading ? "scale-125 translate-y-10" : "scale-100"
          }`}
        />
        <div className="absolute -bottom-28 left-1/4 w-96 h-96 rounded-full bg-slate-600/15 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md px-2 sm:px-4">
        {/* 1. Single Brand Logo that smoothly transforms to center on Sign In */}
        <div
          className={`relative z-20 flex flex-col items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            loading
              ? "translate-y-[145px] sm:translate-y-[150px] scale-[1.18] sm:scale-[1.28]"
              : "translate-y-0 scale-100"
          }`}
        >
          <div className="flex items-center justify-center gap-3.5 pb-5">
            <div className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 shrink-0">
              {/* Orange Loading Ring fades & scales in around the logo */}
              <span
                className={`pointer-events-none absolute -inset-1.5 rounded-full border-[3px] border-[#F28C28]/20 transition-all duration-500 ${
                  loading ? "opacity-100 scale-100" : "opacity-0 scale-75"
                }`}
                aria-hidden="true"
              />
              <span
                className={`pointer-events-none absolute -inset-1.5 rounded-full border-[3px] border-transparent border-t-[#F28C28] border-r-[#F28C28] shadow-[0_0_22px_rgba(242,140,40,0.4)] transition-all duration-500 ${
                  loading ? "opacity-100 scale-100 animate-spin" : "opacity-0 scale-75"
                }`}
                aria-hidden="true"
              />

              {/* Circular PEE Logo */}
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#1e242b] flex items-center justify-center overflow-hidden ring-1 ring-[#F28C28]/50 shadow-md">
                <img
                  src={withBasePath("/preci-logo.png")}
                  alt="PRECI-MAC Icon"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <img
              src={withBasePath("/images/logo4.png")}
              alt="PRECI-MAC Engineering Enterprises"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </div>

          {/* Loading label fades in below the transformed logo */}
          <p
            className={`text-[11px] sm:text-xs font-medium tracking-wide text-gray-400 transition-all duration-500 ${
              loading
                ? "opacity-100 translate-y-0 delay-200"
                : "opacity-0 -translate-y-2 pointer-events-none h-0 overflow-hidden"
            }`}
          >
            Signing in...
          </p>
        </div>

        {/* Form & Headings smoothly fade & shrink away */}
        <div
          className={`transition-all duration-500 ease-out origin-top ${
            loading
              ? "opacity-0 scale-95 translate-y-3 pointer-events-none"
              : "opacity-100 scale-100 translate-y-0"
          }`}
        >
          {/* 2. Wide Divider Line */}
          <div className="w-full h-px bg-white/15 mb-5" aria-hidden="true" />

          {/* 3. Centered Short Heading + Short Divider Line */}
          <div className="text-center mb-7">
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Admin Login
            </h1>
            <div
              className="mx-auto mt-3 h-[2px] w-28 rounded-full bg-[#F28C28]"
              aria-hidden="true"
            />
          </div>

          {/* Error Alert */}
          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs sm:text-sm text-red-300"
            >
              {error}
            </div>
          )}

          {/* 4. Two Clean Stacked Inputs + Submit */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2"
              >
                Username / Email
              </label>
              <input
                id="admin-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username or email"
                autoComplete="username"
                required
                className="w-full rounded-xl border border-white/10 bg-[#0b0d10] px-4 py-3.5 text-sm text-white placeholder:text-gray-500 focus:border-[#F28C28] focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  autoComplete="current-password"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#0b0d10] px-4 py-3.5 pr-11 text-sm text-white placeholder:text-gray-500 focus:border-[#F28C28] focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff size={18} strokeWidth={1.8} aria-hidden="true" />
                  ) : (
                    <Eye size={18} strokeWidth={1.8} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#F28C28] hover:bg-[#dc7b1d] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm py-3.5 shadow-lg shadow-[#F28C28]/25 transition-colors cursor-pointer"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
