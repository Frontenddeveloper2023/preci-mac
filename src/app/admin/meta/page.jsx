"use client";

import { useEffect, useState } from "react";
import {
  RotateCcw,
  Save,
  CheckCircle2,
  AlertCircle,
  Home,
  Info,
  Users,
  Package,
  CalendarDays,
  Briefcase,
  PhoneCall,
} from "lucide-react";
import { withBasePath } from "@/lib/basePath";
import { AdminFormSkeleton } from "@/components/common/AdminSkeleton";

const META_PAGES = [
  { key: "home", label: "Home", route: "/", icon: Home },
  { key: "about", label: "About", route: "/about", icon: Info },
  { key: "ourTeam", label: "Our Team", route: "/our-team", icon: Users },
  { key: "products", label: "Products", route: "/our-product", icon: Package },
  { key: "activities", label: "Activities", route: "/activities", icon: CalendarDays },
  { key: "career", label: "Career", route: "/career", icon: Briefcase },
  { key: "contact", label: "Contact", route: "/contact", icon: PhoneCall },
];

function createEmptyMeta() {
  const obj = {};
  for (const page of META_PAGES) {
    obj[page.key] = { title: "", description: "", keywords: "" };
  }
  return obj;
}

function normalizeMeta(data) {
  const obj = {};
  for (const page of META_PAGES) {
    obj[page.key] = {
      title: data?.[page.key]?.title || "",
      description: data?.[page.key]?.description || "",
      keywords: data?.[page.key]?.keywords || "",
    };
  }
  return obj;
}

export default function AdminMetaDetailsPage() {
  const [activeKey, setActiveKey] = useState("home");
  const [initialData, setInitialData] = useState(createEmptyMeta);
  const [formData, setFormData] = useState(createEmptyMeta);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch(withBasePath("/api/meta"), {
          credentials: "include",
        });
        const json = await res.json();
        if (!active) return;
        if (json?.success && json?.data) {
          const normalized = normalizeMeta(json.data);
          setInitialData(normalized);
          setFormData(normalized);
        }
      } catch {
        if (active) setErrorMsg("Unable to load meta details right now.");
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

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [activeKey]: {
        ...prev[activeKey],
        [field]: value,
      },
    }));
    clearMessages();
  };

  const handleResetCurrent = () => {
    setFormData((prev) => ({
      ...prev,
      [activeKey]: initialData[activeKey],
    }));
    clearMessages();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSavedMsg("");
    setErrorMsg("");
    setSaving(true);

    try {
      const res = await fetch(withBasePath("/api/meta"), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ [activeKey]: formData[activeKey] }),
      });
      const json = await res.json();
      if (!res.ok || !json?.success) {
        setErrorMsg(json?.message || "Unable to save meta details right now.");
        return;
      }
      const normalized = normalizeMeta(json.data);
      setInitialData(normalized);
      setFormData(normalized);
      setSavedMsg("Changes saved successfully.");
    } catch {
      setErrorMsg("Unable to save meta details right now.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <AdminFormSkeleton />;
  }

  const currentPage = META_PAGES.find((p) => p.key === activeKey) || META_PAGES[0];
  const currentMeta = formData[activeKey] || { title: "", description: "", keywords: "" };

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
          Meta Details
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Manage SEO meta title, description, and keywords for each page on the website.
        </p>
      </div>

      {/* Menu Tabs */}
      <div className="flex flex-wrap gap-2">
        {META_PAGES.map((page) => {
          const Icon = page.icon;
          const isActive = activeKey === page.key;
          return (
            <button
              key={page.key}
              type="button"
              onClick={() => {
                setActiveKey(page.key);
                clearMessages();
              }}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isActive
                  ? "bg-[#F28C28] text-white shadow-sm shadow-[#F28C28]/30"
                  : "bg-white border border-gray-200 text-gray-600 hover:border-[#F28C28]/60 hover:text-[#15181D]"
              }`}
            >
              <Icon size={15} aria-hidden="true" />
              <span>{page.label}</span>
            </button>
          );
        })}
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
          <h3 className="text-sm font-bold text-[#15181D]">
            {currentPage.label} Page SEO
          </h3>
          <span className="text-xs font-mono text-gray-400">
            {currentPage.route}
          </span>
        </div>

        {/* Meta Title */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="metaTitle"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
            >
              Meta Title
            </label>
            <span className="text-[11px] text-gray-400">
              {currentMeta.title.length} / 60 chars
            </span>
          </div>
          <input
            id="metaTitle"
            type="text"
            value={currentMeta.title}
            onChange={(e) => handleFieldChange("title", e.target.value)}
            placeholder={`e.g. ${currentPage.label} | PRECI-MAC ENGINEERING ENTERPRISES`}
            className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
          />
        </div>

        {/* Meta Description */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="metaDescription"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
            >
              Meta Description
            </label>
            <span className="text-[11px] text-gray-400">
              {currentMeta.description.length} / 160 chars
            </span>
          </div>
          <textarea
            id="metaDescription"
            rows={3}
            value={currentMeta.description}
            onChange={(e) => handleFieldChange("description", e.target.value)}
            placeholder="Write a clear summary for search engines..."
            className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15 resize-y"
          />
        </div>

        {/* Meta Keywords */}
        <div>
          <label
            htmlFor="metaKeywords"
            className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
          >
            Meta Keywords
          </label>
          <input
            id="metaKeywords"
            type="text"
            value={currentMeta.keywords}
            onChange={(e) => handleFieldChange("keywords", e.target.value)}
            placeholder="e.g. CNC machining, hydraulic gear pump, Bengaluru, precision components"
            className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-2.5 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:bg-white focus:ring-2 focus:ring-[#F28C28]/15"
          />
          <p className="text-[11px] text-gray-400 mt-1.5">
            Separate keywords with commas.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-3 border-t border-gray-100">
          <div className="min-h-[20px]">
            {savedMsg && (
              <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-emerald-600">
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>{savedMsg}</span>
              </p>
            )}
            {errorMsg && (
              <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-red-600">
                <AlertCircle size={16} aria-hidden="true" />
                <span>{errorMsg}</span>
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button
              type="button"
              onClick={handleResetCurrent}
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
        </div>
      </form>
    </div>
  );
}
