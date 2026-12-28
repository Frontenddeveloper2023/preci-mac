"use client";

import Link from "next/link";
import {
  MonitorPlay,
  Factory,
  Cog,
  Boxes,
  Compass,
  Award,
  Users,
  ArrowRight,
  Eye,
  EyeOff,
} from "lucide-react";
import {
  useGetHomeContentQuery,
  useToggleHomeSectionVisibilityMutation,
} from "@/lib/Redux/homeApi";

const HOME_SECTIONS = [
  {
    key: "hero",
    label: "Hero Section",
    description: "Top banner tag, headings, and intro description.",
    href: "/admin/home/hero",
    icon: MonitorPlay,
  },
  {
    key: "about",
    label: "About Us",
    description: "Company overview, text editor content, and highlight cards.",
    href: "/admin/home/about",
    icon: Factory,
  },
  {
    key: "capabilities",
    label: "Capabilities",
    description: "Manufacturing capabilities header and image cards.",
    href: "/admin/home/capabilities",
    icon: Cog,
  },
  {
    key: "productsSection",
    label: "Our Products",
    description: "Homepage products section header and display count.",
    href: "/admin/home/products",
    icon: Boxes,
  },
  {
    key: "strategicFocus",
    label: "Strategic Focus",
    description: "Section header, four strategic pillars, and masked image.",
    href: "/admin/home/strategic-focus",
    icon: Compass,
  },
  {
    key: "activitiesSection",
    label: "Activities",
    description: "Homepage milestones header and latest post count.",
    href: "/admin/home/activities",
    icon: Award,
  },
  {
    key: "customers",
    label: "Customers",
    description: "Section header and drag-and-drop marquee logo rows.",
    href: "/admin/home/customers",
    icon: Users,
  },
];

export default function AdminHomePage() {
  const { data: homeContent, isLoading } = useGetHomeContentQuery();
  const [toggleVisibility, { isLoading: isToggling }] =
    useToggleHomeSectionVisibilityMutation();

  const isSectionVisible = (key) => homeContent?.[key]?.isVisible !== false;

  const handleToggle = async (key) => {
    const nextVal = !isSectionVisible(key);
    try {
      await toggleVisibility({ section: key, isVisible: nextVal }).unwrap();
    } catch {
      // Previous state remains intact on error
    }
  };

  const visibleCount = HOME_SECTIONS.filter((s) => isSectionVisible(s.key)).length;

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto w-full rounded-2xl border border-gray-200/80 bg-white p-8 text-sm text-gray-500">
        Loading home sections...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
            Home Page Sections
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Toggle which sections appear on the homepage and click Edit to manage content.
          </p>
        </div>

        <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#15181D] w-fit shrink-0">
          <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
          <span>
            {visibleCount} of {HOME_SECTIONS.length} visible
          </span>
        </span>
      </div>

      {/* Section Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
        {HOME_SECTIONS.map((section) => {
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
