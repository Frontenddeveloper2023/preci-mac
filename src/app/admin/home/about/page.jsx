"use client";

import { useEffect, useState } from "react";
import { RotateCcw, Save, CheckCircle2, Lightbulb, ShieldCheck, AlertCircle } from "lucide-react";
import TextEditor from "@/components/common/TextEditor";
import {
  useGetHomeContentQuery,
  useUpdateHomeSectionMutation,
} from "@/lib/Redux/homeApi";

const EMPTY_ABOUT = {
  infoTag: "",
  header1: "",
  header2: "",
  content: "",
  card1Title: "",
  card1Description: "",
  card2Title: "",
  card2Description: "",
};

function normalizeAbout(data) {
  return {
    infoTag: data?.infoTag || "",
    header1: data?.header1 || "",
    header2: data?.header2 || "",
    content: data?.content || "",
    card1Title: data?.card1Title || "",
    card1Description: data?.card1Description || "",
    card2Title: data?.card2Title || "",
    card2Description: data?.card2Description || "",
  };
}

export default function AdminHomeAboutPage() {
  const { data: fetchedData, isLoading: loading, error: fetchError } = useGetHomeContentQuery(undefined, {
    selectFromResult: ({ data, isLoading, error }) => ({
      data: data?.about,
      isLoading,
      error,
    }),
  });
  const [updateSection, { isLoading: saving }] = useUpdateHomeSectionMutation();
  const [initialData, setInitialData] = useState(EMPTY_ABOUT);
  const [formData, setFormData] = useState(EMPTY_ABOUT);
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!fetchedData) return;
    const normalized = normalizeAbout(fetchedData);
    setInitialData(normalized);
    setFormData(normalized);
  }, [fetchedData]);

  useEffect(() => {
    if (fetchError) {
      setErrorMsg(fetchError?.data?.message || "Failed to load About Us section.");
    }
  }, [fetchError]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (savedMsg) setSavedMsg("");
    if (errorMsg) setErrorMsg("");
  };

  const handleContentChange = (html) => {
    setFormData((prev) => ({ ...prev, content: html }));
    if (savedMsg) setSavedMsg("");
    if (errorMsg) setErrorMsg("");
  };

  const handleReset = () => {
    setFormData(initialData);
    setSavedMsg("");
    setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSavedMsg("");
    setErrorMsg("");

    try {
      const updated = await updateSection({ section: "about", data: formData }).unwrap();
      const normalized = normalizeAbout(updated);
      setInitialData(normalized);
      setFormData(normalized);
      setSavedMsg("Changes saved successfully.");
    } catch (err) {
      setErrorMsg(err?.data?.message || err?.message || "Failed to save About Us section.");
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto w-full rounded-2xl border border-gray-200/80 bg-white p-8 text-sm text-gray-500">
        Loading About Us section...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
          About Us Section Content
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Edit the info tag, headings, body content, and highlight cards displayed in the homepage About Us section.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5"
      >
        <div>
          <label
            htmlFor="infoTag"
            className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
          >
            Info Tag
          </label>
          <input
            id="infoTag"
            name="infoTag"
            type="text"
            value={formData.infoTag}
            onChange={handleChange}
            placeholder="Enter info tag"
            required
            className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-3 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="header1"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
            >
              Header 1 (H1)
            </label>
            <input
              id="header1"
              name="header1"
              type="text"
              value={formData.header1}
              onChange={handleChange}
              placeholder="Enter header 1"
              required
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-3 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="header2"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
            >
              Header 2 (H2) <span className="text-[#F28C28] normal-case">(Highlight)</span>
            </label>
            <input
              id="header2"
              name="header2"
              type="text"
              value={formData.header2}
              onChange={handleChange}
              placeholder="Enter header 2"
              required
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-3 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors"
            />
          </div>
        </div>

        <TextEditor
          label="Content (Text Editor)"
          value={formData.content}
          onChange={handleContentChange}
          placeholder="Write about PRECI-MAC Engineering Enterprises..."
          minHeight="200px"
        />

        <div className="pt-2 border-t border-gray-100">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-4">
            Highlight Cards
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl border border-gray-200 bg-[#F3F5F9]/40 p-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#F28C28]/10 text-[#F28C28] flex items-center justify-center shrink-0">
                  <Lightbulb size={16} aria-hidden="true" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#15181D]">
                  Card 1
                </span>
              </div>

              <div>
                <label
                  htmlFor="card1Title"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
                >
                  Title
                </label>
                <input
                  id="card1Title"
                  name="card1Title"
                  type="text"
                  value={formData.card1Title}
                  onChange={handleChange}
                  placeholder="Card 1 title"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="card1Description"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
                >
                  Description
                </label>
                <textarea
                  id="card1Description"
                  name="card1Description"
                  rows={3}
                  value={formData.card1Description}
                  onChange={handleChange}
                  placeholder="Card 1 description"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:outline-none transition-colors resize-y"
                />
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-[#F3F5F9]/40 p-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#F28C28]/10 text-[#F28C28] flex items-center justify-center shrink-0">
                  <ShieldCheck size={16} aria-hidden="true" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#15181D]">
                  Card 2
                </span>
              </div>

              <div>
                <label
                  htmlFor="card2Title"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
                >
                  Title
                </label>
                <input
                  id="card2Title"
                  name="card2Title"
                  type="text"
                  value={formData.card2Title}
                  onChange={handleChange}
                  placeholder="Card 2 title"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="card2Description"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
                >
                  Description
                </label>
                <textarea
                  id="card2Description"
                  name="card2Description"
                  rows={3}
                  value={formData.card2Description}
                  onChange={handleChange}
                  placeholder="Card 2 description"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:outline-none transition-colors resize-y"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-gray-100">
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
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-gray-700 transition-colors cursor-pointer"
            >
              <RotateCcw size={15} aria-hidden="true" />
              <span>Reset</span>
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#F28C28] hover:bg-[#dc7b1d] disabled:opacity-60 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm shadow-[#F28C28]/25 transition-colors cursor-pointer"
            >
              <Save size={15} aria-hidden="true" />
              <span>{saving ? "Saving..." : "Save Changes"}</span>
            </button>
          </div>
        </div>
      </form>

      <div className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 shadow-[0_2px_10px_rgba(21,24,29,0.05)]">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
          Live Preview
        </p>

        <div className="rounded-xl border border-gray-100 bg-white p-6 sm:p-8 flex gap-5 items-start">
          <div className="hidden sm:flex flex-col items-center shrink-0 pt-1 select-none" aria-hidden="true">
            <span className="text-[10px] font-semibold tracking-[0.22em] text-[#F28C28] uppercase [writing-mode:vertical-rl] rotate-180">
              ABOUT
            </span>
            <span className="w-[1.5px] h-16 bg-[#F28C28] mt-2.5" />
            <span className="w-2 h-2 rounded-full bg-[#F28C28] -mt-0.5" />
          </div>

          <div className="flex-1 min-w-0">
            {formData.infoTag && (
              <span className="inline-block text-[10.5px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#F28C28] mb-2">
                {formData.infoTag}
              </span>
            )}

            <h3 className="text-[#15181D] text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight leading-tight mb-4">
              <span className="block">{formData.header1 || "HEADER 1"}</span>
              <span className="block text-[#F28C28] text-lg sm:text-xl lg:text-2xl mt-0.5">
                {formData.header2 || "HEADER 2"}
              </span>
            </h3>

            <div
              className="text-gray-600 text-xs sm:text-sm leading-[1.75] [&_p]:mb-3 [&_strong]:text-[#15181D] [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-3 [&_blockquote]:border-l-4 [&_blockquote]:border-[#F28C28] [&_blockquote]:pl-4 [&_blockquote]:italic [&_a]:text-[#F28C28] [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: formData.content }}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
              <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-[0_6px_24px_rgba(0,0,0,0.05)] flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-lg bg-[#F28C28]/10 text-[#F28C28] flex items-center justify-center shrink-0">
                  <Lightbulb size={18} aria-hidden="true" />
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#15181D] leading-snug mb-1">
                    {formData.card1Title || "Card 1 Title"}
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {formData.card1Description || "Card 1 description preview..."}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-[0_6px_24px_rgba(0,0,0,0.05)] flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-lg bg-[#F28C28]/10 text-[#F28C28] flex items-center justify-center shrink-0">
                  <ShieldCheck size={18} aria-hidden="true" />
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#15181D] leading-snug mb-1">
                    {formData.card2Title || "Card 2 Title"}
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {formData.card2Description || "Card 2 description preview..."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
