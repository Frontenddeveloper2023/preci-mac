"use client";

import { useEffect, useState } from "react";
import {
  RotateCcw,
  Save,
  CheckCircle2,
  ImagePlus,
  GripVertical,
  X,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";
import {
  useGetHomeContentQuery,
  useUpdateHomeSectionMutation,
} from "@/lib/Redux/homeApi";
import { AdminFormSkeleton } from "@/components/common/AdminSkeleton";
import { uploadImageFile } from "@/lib/uploadImage";

const EMPTY_HEADER = { infoTag: "", heading: "", description: "" };

function normalizeCustomers(data) {
  const mapLogos = (list) =>
    Array.isArray(list)
      ? list.map((item, idx) => ({
          id: item._id || item.id || `${Date.now()}-${idx}`,
          name: item.name || "",
          src: item.src || "",
        }))
      : [];

  return {
    header: {
      infoTag: data?.infoTag || "",
      heading: data?.heading || "",
      description: data?.description || "",
    },
    rows: {
      row1: mapLogos(data?.rowOne),
      row2: mapLogos(data?.rowTwo),
    },
  };
}

export default function AdminHomeCustomersPage() {
  const { data: fetchedData, isLoading: loading, error: fetchError } = useGetHomeContentQuery(undefined, {
    selectFromResult: ({ data, isLoading, error }) => ({
      data: data?.customers,
      isLoading,
      error,
    }),
  });
  const [updateSection, { isLoading: saving }] = useUpdateHomeSectionMutation();
  const [initialData, setInitialData] = useState({
    header: EMPTY_HEADER,
    rows: { row1: [], row2: [] },
  });
  const [header, setHeader] = useState(EMPTY_HEADER);
  const [rows, setRows] = useState({ row1: [], row2: [] });
  const [dragItem, setDragItem] = useState(null);
  const [dropTarget, setDropTarget] = useState(null);
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!fetchedData) return;
    const normalized = normalizeCustomers(fetchedData);
    setInitialData(normalized);
    setHeader(normalized.header);
    setRows(normalized.rows);
  }, [fetchedData]);

  useEffect(() => {
    if (fetchError) {
      setErrorMsg(fetchError?.data?.message || "Failed to load customers section.");
    }
  }, [fetchError]);

  const handleHeaderChange = (e) => {
    const { name, value } = e.target;
    setHeader((prev) => ({ ...prev, [name]: value }));
    if (savedMsg) setSavedMsg("");
    if (errorMsg) setErrorMsg("");
  };

  const handleUploadFiles = async (rowKey, fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    if (savedMsg) setSavedMsg("");
    if (errorMsg) setErrorMsg("");

    try {
      const added = await Promise.all(
        files.map(async (file, idx) => {
          const src = await uploadImageFile(file, { prefix: "customer" });
          return {
            id: `${Date.now()}-${idx}`,
            name: file.name.replace(/\.[^/.]+$/, ""),
            src,
          };
        })
      );
      setRows((prev) => ({ ...prev, [rowKey]: [...prev[rowKey], ...added] }));
    } catch (err) {
      setErrorMsg(err?.message || "Unable to upload one or more images.");
    }
  };

  const removeLogo = (rowKey, id) => {
    setRows((prev) => ({
      ...prev,
      [rowKey]: prev[rowKey].filter((item) => item.id !== id),
    }));
    if (savedMsg) setSavedMsg("");
  };

  const onDragStart = (e, rowKey, index) => {
    setDragItem({ rowKey, index });
    e.dataTransfer.effectAllowed = "move";
  };

  const onDragOverTile = (e, rowKey, index) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (!dropTarget || dropTarget.rowKey !== rowKey || dropTarget.index !== index) {
      setDropTarget({ rowKey, index });
    }
  };

  const onDragOverZone = (e, rowKey) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (!dropTarget || dropTarget.rowKey !== rowKey || dropTarget.index !== null) {
      setDropTarget({ rowKey, index: null });
    }
  };

  const performDrop = (targetRowKey, targetIndex) => {
    if (!dragItem) return;
    const { rowKey: sourceRowKey, index: sourceIndex } = dragItem;

    setRows((prev) => {
      const sourceList = [...prev[sourceRowKey]];
      const [moved] = sourceList.splice(sourceIndex, 1);
      if (!moved) return prev;

      if (sourceRowKey === targetRowKey) {
        const insertAt = targetIndex === null ? sourceList.length : targetIndex;
        sourceList.splice(insertAt, 0, moved);
        return { ...prev, [sourceRowKey]: sourceList };
      }

      const targetList = [...prev[targetRowKey]];
      const insertAt = targetIndex === null ? targetList.length : targetIndex;
      targetList.splice(insertAt, 0, moved);
      return {
        ...prev,
        [sourceRowKey]: sourceList,
        [targetRowKey]: targetList,
      };
    });

    setDragItem(null);
    setDropTarget(null);
    if (savedMsg) setSavedMsg("");
  };

  const onDragEnd = () => {
    setDragItem(null);
    setDropTarget(null);
  };

  const handleReset = () => {
    setHeader(initialData.header);
    setRows(initialData.rows);
    setSavedMsg("");
    setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSavedMsg("");
    setErrorMsg("");

    try {
      const payload = {
        ...header,
        rowOne: rows.row1.map(({ name, src }) => ({ name, src })),
        rowTwo: rows.row2.map(({ name, src }) => ({ name, src })),
      };
      const updated = await updateSection({ section: "customers", data: payload }).unwrap();
      const normalized = normalizeCustomers(updated);
      setInitialData(normalized);
      setHeader(normalized.header);
      setRows(normalized.rows);
      setSavedMsg("Changes saved successfully.");
    } catch (err) {
      setErrorMsg(err?.data?.message || err?.message || "Failed to save customers section.");
    }
  };

  const renderRowBox = (rowKey, title, subtitle, directionIcon) => {
    const list = rows[rowKey];
    const isZoneHovered =
      dropTarget?.rowKey === rowKey && dropTarget?.index === null;

    return (
      <div
        onDragOver={(e) => onDragOverZone(e, rowKey)}
        onDrop={(e) => {
          e.preventDefault();
          performDrop(rowKey, null);
        }}
        className={`rounded-2xl border bg-[#FFFFFF] p-5 sm:p-6 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-4 transition-colors ${
          isZoneHovered ? "border-[#F28C28] bg-[#F28C28]/5" : "border-gray-200/80"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F28C28]">
              {directionIcon}
              <span>
                {title} ({list.length})
              </span>
            </p>
            <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
            <p className="text-[11px] text-gray-400 mt-1">
              Recommended: <span className="font-semibold text-[#15181D]">300 × 120 px</span> (Transparent PNG / WebP) &middot; Max 500 KB – 1 MB
            </p>
          </div>

          <label className="inline-flex items-center gap-2 rounded-xl bg-[#15181D] hover:bg-[#F28C28] px-3.5 py-2 text-xs font-semibold text-white transition-colors cursor-pointer w-fit shrink-0">
            <ImagePlus size={15} aria-hidden="true" />
            <span>Upload Logos</span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                handleUploadFiles(rowKey, e.target.files);
                e.target.value = "";
              }}
            />
          </label>
        </div>

        {list.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-[#F3F5F9]/50 py-10 text-center text-xs text-gray-400">
            Drag logos here or click &ldquo;Upload Logos&rdquo;
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
            {list.map((logo, idx) => {
              const isDragging =
                dragItem?.rowKey === rowKey && dragItem?.index === idx;
              const isOver =
                dropTarget?.rowKey === rowKey && dropTarget?.index === idx;

              return (
                <div
                  key={logo.id}
                  draggable
                  onDragStart={(e) => onDragStart(e, rowKey, idx)}
                  onDragOver={(e) => onDragOverTile(e, rowKey, idx)}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    performDrop(rowKey, idx);
                  }}
                  onDragEnd={onDragEnd}
                  className={`group relative flex h-24 items-center justify-center rounded-xl border bg-white p-3 cursor-grab active:cursor-grabbing transition-all select-none ${
                    isDragging
                      ? "opacity-40 scale-95 border-[#F28C28]"
                      : isOver
                        ? "border-[#F28C28] ring-2 ring-[#F28C28]/30 scale-[1.03]"
                        : "border-gray-200 hover:border-[#F28C28]/60 hover:shadow-sm"
                  }`}
                >
                  <GripVertical
                    size={14}
                    className="absolute left-1.5 top-1.5 text-gray-300 group-hover:text-[#F28C28] transition-colors"
                    aria-hidden="true"
                  />

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeLogo(rowKey, logo.id);
                    }}
                    aria-label={`Remove ${logo.name || "logo"}`}
                    className="absolute right-1.5 top-1.5 w-5 h-5 rounded-full bg-gray-100 hover:bg-red-500 text-gray-500 hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                  >
                    <X size={12} aria-hidden="true" />
                  </button>

                  <img
                    src={logo.src}
                    alt={logo.name}
                    draggable={false}
                    className="max-h-14 max-w-full object-contain pointer-events-none"
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return <AdminFormSkeleton cardCount={2} />;
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
          Customers Section Content
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Upload logos into Row 1 (L → R) or Row 2 (R → L). Drag and drop any logo to reorder or move between rows.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            Section Header
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
                value={header.infoTag}
                onChange={handleHeaderChange}
                placeholder="Enter info tag"
                required
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-3 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="heading"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
              >
                Heading (H1)
              </label>
              <input
                id="heading"
                name="heading"
                type="text"
                value={header.heading}
                onChange={handleHeaderChange}
                placeholder="Enter heading"
                required
                className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-3 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              value={header.description}
              onChange={handleHeaderChange}
              placeholder="Enter customers section description..."
              required
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-3 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors resize-y"
            />
          </div>
        </div>

        {renderRowBox(
          "row1",
          "Left → Right (Row 1)",
          "Logos scroll continuously from left to right. Drag to reorder or move to Row 2.",
          <ArrowRight size={15} aria-hidden="true" />
        )}

        {renderRowBox(
          "row2",
          "Right → Left (Row 2)",
          "Logos scroll continuously from right to left. Drag to reorder or move to Row 1.",
          <ArrowLeft size={15} aria-hidden="true" />
        )}

        <div className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-4 sm:p-5 shadow-[0_2px_10px_rgba(21,24,29,0.05)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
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
    </div>
  );
}
