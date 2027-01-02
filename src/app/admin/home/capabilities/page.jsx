"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  RotateCcw,
  Save,
  CheckCircle2,
  ImagePlus,
  AlertCircle,
  Pencil,
  GripVertical,
} from "lucide-react";
import {
  useGetHomeContentQuery,
  useUpdateHomeSectionMutation,
} from "@/lib/Redux/homeApi";
import { AdminFormSkeleton } from "@/components/common/AdminSkeleton";
import CapabilityCardModal from "./components/CapabilityCardModal";
import { uploadImageFile } from "@/lib/uploadImage";

const EMPTY_HEADER = { infoTag: "", heading: "", description: "" };
const EMPTY_CARD = { id: null, title: "", description: "", image: "" };

function normalizeCapabilities(data) {
  return {
    header: {
      infoTag: data?.infoTag || "",
      heading: data?.heading || "",
      description: data?.description || "",
    },
    items: Array.isArray(data?.items)
      ? data.items.map((item, idx) => ({
          id: item._id || item.id || `${Date.now()}-${idx}`,
          title: item.title || "",
          description: item.description || "",
          image: item.image || "",
        }))
      : [],
  };
}

export default function AdminHomeCapabilitiesPage() {
  const { data: fetchedData, isLoading: loading, error: fetchError } = useGetHomeContentQuery(undefined, {
    selectFromResult: ({ data, isLoading, error }) => ({
      data: data?.capabilities,
      isLoading,
      error,
    }),
  });
  const [updateSection, { isLoading: saving }] = useUpdateHomeSectionMutation();

  const [initialData, setInitialData] = useState({ header: EMPTY_HEADER, items: [] });
  const [header, setHeader] = useState(EMPTY_HEADER);
  const [items, setItems] = useState([]);
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Popup modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null); // null = Add new card
  const [draftCard, setDraftCard] = useState(EMPTY_CARD);

  // Drag-and-drop state
  const [dragIndex, setDragIndex] = useState(null);
  const [dropIndex, setDropIndex] = useState(null);

  useEffect(() => {
    if (!fetchedData) return;
    const normalized = normalizeCapabilities(fetchedData);
    setInitialData(normalized);
    setHeader(normalized.header);
    setItems(normalized.items);
  }, [fetchedData]);

  useEffect(() => {
    if (fetchError) {
      setErrorMsg(fetchError?.data?.message || "Failed to load capabilities section.");
    }
  }, [fetchError]);

  const handleHeaderChange = (e) => {
    const { name, value } = e.target;
    setHeader((prev) => ({ ...prev, [name]: value }));
    if (savedMsg) setSavedMsg("");
    if (errorMsg) setErrorMsg("");
  };

  const openAddModal = () => {
    setEditingIndex(null);
    setDraftCard({ ...EMPTY_CARD, id: Date.now() });
    setModalOpen(true);
  };

  const openEditModal = (idx) => {
    setEditingIndex(idx);
    setDraftCard({ ...items[idx] });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingIndex(null);
    setDraftCard(EMPTY_CARD);
  };

  const handleDraftImageFile = async (file) => {
    if (!file) return;
    if (errorMsg) setErrorMsg("");
    try {
      const url = await uploadImageFile(file, {
        oldUrl: draftCard.image,
        prefix: "capability",
      });
      setDraftCard((prev) => ({ ...prev, image: url }));
    } catch (err) {
      setErrorMsg(err?.message || "Unable to upload image right now.");
    }
  };

  const saveCardFromModal = (e) => {
    e.preventDefault();
    if (!draftCard.title.trim()) return;

    setItems((prev) => {
      if (editingIndex === null) {
        return [...prev, { ...draftCard, title: draftCard.title.trim() }];
      }
      return prev.map((item, i) =>
        i === editingIndex ? { ...draftCard, title: draftCard.title.trim() } : item
      );
    });
    if (savedMsg) setSavedMsg("");
    if (errorMsg) setErrorMsg("");
    closeModal();
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    if (savedMsg) setSavedMsg("");
  };

  const onDragStart = (e, index) => {
    setDragIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const onDragOver = (e, index) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (dropIndex !== index) {
      setDropIndex(index);
    }
  };

  const performDrop = (targetIndex) => {
    if (dragIndex === null || dragIndex === targetIndex) {
      setDragIndex(null);
      setDropIndex(null);
      return;
    }

    setItems((prev) => {
      const next = [...prev];
      const [moved] = next.splice(dragIndex, 1);
      if (!moved) return prev;
      next.splice(targetIndex, 0, moved);
      return next;
    });

    setDragIndex(null);
    setDropIndex(null);
    if (savedMsg) setSavedMsg("");
  };

  const onDragEnd = () => {
    setDragIndex(null);
    setDropIndex(null);
  };

  const handleReset = () => {
    setHeader(initialData.header);
    setItems(initialData.items);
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
        items: items.map(({ title, description, image }) => ({
          title,
          description,
          image,
        })),
      };
      const updated = await updateSection({
        section: "capabilities",
        data: payload,
      }).unwrap();
      const normalized = normalizeCapabilities(updated);
      setInitialData(normalized);
      setHeader(normalized.header);
      setItems(normalized.items);
      setSavedMsg("Changes saved successfully.");
    } catch (err) {
      setErrorMsg(err?.data?.message || err?.message || "Failed to save capabilities section.");
    }
  };

  if (loading) {
    return <AdminFormSkeleton cardCount={4} />;
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
          Capabilities Section Content
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Edit the info tag, heading, description, and capability cards displayed on the homepage.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section Header Card */}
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
              placeholder="Enter capabilities section description..."
              required
              className="w-full rounded-xl border border-gray-200 bg-[#F3F5F9]/60 px-4 py-3 text-sm text-[#15181D] placeholder:text-gray-400 focus:border-[#F28C28] focus:bg-white focus:outline-none transition-colors resize-y"
            />
          </div>
        </div>

        {/* Capability Cards Grid */}
        <div className="rounded-2xl border border-gray-200/80 bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_2px_10px_rgba(21,24,29,0.05)] space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
                Capability Cards ({items.length})
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                Click &ldquo;Add Card&rdquo; or &ldquo;Edit&rdquo; to open the popup editor. Drag and drop cards to reorder, then click &ldquo;Save Changes&rdquo;.
              </p>
            </div>

            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#15181D] hover:bg-[#F28C28] px-3.5 py-2 text-xs font-semibold text-white transition-colors cursor-pointer shrink-0"
            >
              <Plus size={15} aria-hidden="true" />
              <span>Add Card</span>
            </button>
          </div>

          {items.length === 0 ? (
            <div className="rounded-xl border border-dashed border-gray-300 bg-[#F3F5F9]/50 py-10 text-center text-xs text-gray-400">
              No capability cards yet. Click &ldquo;Add Card&rdquo; to create one.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((item, idx) => {
                const isDragging = dragIndex === idx;
                const isOver = dropIndex === idx && dragIndex !== null && dragIndex !== idx;

                return (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={(e) => onDragStart(e, idx)}
                    onDragOver={(e) => onDragOver(e, idx)}
                    onDrop={(e) => {
                      e.preventDefault();
                      performDrop(idx);
                    }}
                    onDragEnd={onDragEnd}
                    className={`group relative rounded-xl border bg-white overflow-hidden shadow-[0_2px_8px_rgba(21,24,29,0.04)] flex flex-col cursor-grab active:cursor-grabbing transition-all select-none ${
                      isDragging
                        ? "opacity-40 scale-95 border-[#F28C28]"
                        : isOver
                          ? "border-[#F28C28] ring-2 ring-[#F28C28]/30 scale-[1.02]"
                          : "border-gray-200 hover:border-[#F28C28]/60 hover:shadow-md"
                    }`}
                  >
                    <div className="relative h-32 w-full bg-[#F3F5F9] overflow-hidden flex items-center justify-center">
                      <span
                        className="absolute left-2 top-2 z-10 inline-flex items-center gap-1 rounded-md bg-white/90 px-1.5 py-0.5 text-[10px] font-bold text-[#15181D] shadow-sm backdrop-blur-xs"
                        aria-hidden="true"
                      >
                        <GripVertical
                          size={12}
                          className="text-gray-400 group-hover:text-[#F28C28] transition-colors"
                        />
                        <span>#{idx + 1}</span>
                      </span>

                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title || `Capability ${idx + 1}`}
                          draggable={false}
                          className="h-full w-full object-cover pointer-events-none"
                        />
                      ) : (
                        <ImagePlus size={22} className="text-gray-300" aria-hidden="true" />
                      )}
                    </div>

                    <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-bold text-[#15181D] truncate">
                          {item.title || `Card ${idx + 1}`}
                        </h3>
                        <p className="text-xs text-gray-500 line-clamp-2 mt-1 leading-relaxed">
                          {item.description || "No description"}
                        </p>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openEditModal(idx);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#15181D] hover:bg-[#F28C28] px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors cursor-pointer"
                        >
                          <Pencil size={12} aria-hidden="true" />
                          <span>Edit</span>
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeItem(item.id);
                          }}
                          aria-label={`Remove ${item.title || `Card ${idx + 1}`}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 hover:bg-red-500 hover:text-white px-2.5 py-1.5 text-[11px] font-semibold text-red-600 transition-colors cursor-pointer"
                        >
                          <Trash2 size={12} aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Save Bar */}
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
        </div>
      </form>

      {/* Add / Edit Card Popup Modal */}
      <CapabilityCardModal
        open={modalOpen}
        editingIndex={editingIndex}
        draftCard={draftCard}
        onChangeDraft={(field, value) =>
          setDraftCard((prev) => ({ ...prev, [field]: value }))
        }
        onSelectImage={handleDraftImageFile}
        onClose={closeModal}
        onSubmit={saveCardFromModal}
      />
    </div>
  );
}
