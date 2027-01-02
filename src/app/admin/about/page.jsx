"use client";

import Link from "next/link";
import {
  Building2,
  Target,
  ShieldCheck,
  Factory,
  ArrowRight,
  Eye,
  EyeOff,
} from "lucide-react";
import {
  useGetAboutContentQuery,
  useToggleAboutSectionVisibilityMutation,
} from "@/lib/Redux/aboutApi";
import { HomeCardsSkeleton } from "@/components/common/AdminSkeleton";

const ABOUT_SECTIONS = [
  {
    key: "overview",
    label: "Company Overview",
    description: "Info tag, heading, company photo, description, and highlight stats.",
    href: "/admin/about/overview",
    icon: Building2,
  },
  {
    key: "principles",
    label: "Vision, Mission & Values",
    description: "Section heading along with Vision, Mission, and Core Values cards.",
    href: "/admin/about/principles",
    icon: Target,
  },
  {
    key: "quality",
    label: "Quality Standards",
    description: "Quality commitment text, checklist points, ISO badge, and collage images.",
    href: "/admin/about/quality",
    icon: ShieldCheck,
  },
  {
    key: "facilities",
    label: "Facilities",
    description: "Infrastructure photo, floor space units, total area, and machine counts.",
    href: "/admin/about/facilities",
    icon: Factory,
  },
];

export default function AdminAboutPage() {
  const { data: aboutContent, isLoading, isFetching } = useGetAboutContentQuery();
  const [toggleVisibility, { isLoading: isToggling }] =
    useToggleAboutSectionVisibilityMutation();

  const isSectionVisible = (key) => aboutContent?.[key]?.isVisible !== false;

  const handleToggle = async (key) => {
    const nextVal = !isSectionVisible(key);
    try {
      await toggleVisibility({ section: key, isVisible: nextVal }).unwrap();
    } catch {
      // Previous state remains intact on error
    }
  };

  const visibleCount = ABOUT_SECTIONS.filter((s) => isSectionVisible(s.key)).length;

  if (isLoading || (isFetching && !aboutContent)) {
    return <HomeCardsSkeleton count={4} />;
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
            About Page Sections
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Toggle which sections appear on the About page and click Edit to manage content.
          </p>
        </div>

        <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#15181D] w-fit shrink-0">
          <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
          <span>
            {visibleCount} of {ABOUT_SECTIONS.length} visible
          </span>
        </span>
      </div>

      {/* Section Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {ABOUT_SECTIONS.map((section) => {
          const Icon = section.icon;
          const visible = isSectionVisible(section.key);

          return (
            <div
              key={section.key}
              className={`rounded-xl border bg-[#FFFFFF] p-4 shadow-[0_2px_8px_rgba(21,24,29,0.04)] flex flex-col justify-between gap-3.5 transition-all ${
                visible
                  ? "border-gray-200/80 hover:border-[#F28C28]/50"
                  : "border-gray-200/60 opacity-75"
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      visible
                        ? "bg-[#F28C28]/10 text-[#F28C28]"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                  </span>

                  {/* Show / Hide Toggle Switch */}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={visible}
                    aria-label={visible ? `Hide ${section.label}` : `Show ${section.label}`}
                    disabled={isToggling}
                    onClick={() => handleToggle(section.key)}
                    className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer disabled:opacity-50 ${
                      visible ? "bg-[#F28C28]" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow-xs transition-transform duration-200 ${
                        visible ? "translate-x-4.5" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#15181D]">
                    {section.label}
                  </h3>
                  <p className="text-[11.5px] text-gray-500 leading-snug mt-0.5 line-clamp-2">
                    {section.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2.5 border-t border-gray-100">
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                    visible ? "text-emerald-600" : "text-gray-400"
                  }`}
                >
                  {visible ? (
                    <>
                      <Eye size={13} aria-hidden="true" />
                      <span>Visible</span>
                    </>
                  ) : (
                    <>
                      <EyeOff size={13} aria-hidden="true" />
                      <span>Hidden</span>
                    </>
                  )}
                </span>

                <Link
                  href={section.href}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#15181D] hover:bg-[#F28C28] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors"
                >
                  <span>Edit</span>
                  <ArrowRight size={12} aria-hidden="true" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

