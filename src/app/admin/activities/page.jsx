"use client";

import { useState, useMemo } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  CalendarDays,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Images,
  Video,
} from "lucide-react";
import {
  useGetActivitiesQuery,
  useCreateActivityMutation,
  useUpdateActivityMutation,
  useDeleteActivityMutation,
} from "@/lib/Redux/activitiesApi";
import { HomeCardsSkeleton } from "@/components/common/AdminSkeleton";
import ActivityModal from "./components/ActivityModal";

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function AdminActivitiesPage() {
  const { data: activities = [], isLoading, isFetching } = useGetActivitiesQuery();
  const [createActivity, { isLoading: isCreating }] = useCreateActivityMutation();
  const [updateActivity, { isLoading: isUpdating }] = useUpdateActivityMutation();
  const [deleteActivity] = useDeleteActivityMutation();

  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });

  const filteredActivities = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return activities;
    return activities.filter((a) => a.title?.toLowerCase().includes(q));
  }, [activities, search]);

  const activeCount = activities.filter((a) => a.isActive !== false).length;

  const openAddModal = () => {
    setModalMode("add");
    setSelectedActivity(null);
    setModalOpen(true);
    setStatusMsg({ type: "", text: "" });
  };

  const openEditModal = (activity) => {
    setModalMode("edit");
    setSelectedActivity(activity);
    setModalOpen(true);
    setStatusMsg({ type: "", text: "" });
  };

  const handleModalSubmit = async (payload) => {
    try {
      if (modalMode === "edit" && selectedActivity?._id) {
        await updateActivity({ id: selectedActivity._id, data: payload }).unwrap();
        setStatusMsg({ type: "success", text: "Changes saved successfully." });
      } else {
        await createActivity(payload).unwrap();
        setStatusMsg({ type: "success", text: "Activity added successfully." });
      }
      setModalOpen(false);
      setSelectedActivity(null);
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: err?.data?.message || "Unable to save changes right now.",
      });
    }
  };

  const handleToggleActive = async (activity) => {
    try {
      await updateActivity({
        id: activity._id,
        data: { isActive: activity.isActive === false },
      }).unwrap();
    } catch {
      setStatusMsg({
        type: "error",
        text: "Unable to update visibility right now.",
      });
    }
  };

  const handleDelete = async (activity) => {
    const confirmed = window.confirm(`Remove "${activity.title}"?`);
    if (!confirmed) return;

    try {
      await deleteActivity(activity._id).unwrap();
      setStatusMsg({ type: "success", text: "Activity removed successfully." });
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: err?.data?.message || "Unable to remove activity right now.",
      });
    }
  };

  if (isLoading || (isFetching && activities.length === 0)) {
    return <HomeCardsSkeleton count={4} />;
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
            All Activities
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Most recent posts automatically appear first on both the homepage and the Activities page.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#15181D] shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>
              {activeCount} of {activities.length} visible
            </span>
          </span>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F28C28] hover:bg-[#dc7b1d] px-4 py-2 text-xs font-semibold text-white shadow-sm cursor-pointer transition-colors shrink-0"
          >
            <Plus size={15} aria-hidden="true" />
            <span>Add Activity</span>
          </button>
        </div>
      </div>

      {/* Search */}
      {activities.length > 0 && (
        <div className="relative max-w-sm">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search activities by title..."
            className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 py-2 text-sm text-[#15181D] outline-none focus:border-[#F28C28] focus:ring-2 focus:ring-[#F28C28]/15"
          />
        </div>
      )}

      {/* Status Message */}
      {statusMsg.text && (
        <div
          className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${
            statusMsg.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {statusMsg.type === "success" ? (
            <CheckCircle2 size={16} aria-hidden="true" />
          ) : (
            <AlertCircle size={16} aria-hidden="true" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Activities List */}
      {filteredActivities.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-14 px-4 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#F28C28]/10 text-[#F28C28] mx-auto flex items-center justify-center">
            <CalendarDays size={22} aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#15181D]">
              {activities.length === 0 ? "No activities yet" : "No matching activities"}
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              {activities.length === 0
                ? "Click Add Activity to publish your first milestone or event."
                : "Try searching with a different title."}
            </p>
          </div>
          {activities.length === 0 && (
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#15181D] hover:bg-[#F28C28] px-4 py-2 text-xs font-semibold text-white cursor-pointer transition-colors"
            >
              <Plus size={14} aria-hidden="true" />
              <span>Add First Activity</span>
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredActivities.map((activity) => {
            const visible = activity.isActive !== false;
            const photoCount = Array.isArray(activity.photos) ? activity.photos.length : 0;
            const videoCount = Array.isArray(activity.videos) ? activity.videos.length : 0;

            return (
              <div
                key={activity._id}
                className={`rounded-2xl border bg-white p-4 shadow-[0_2px_8px_rgba(21,24,29,0.04)] flex flex-col md:flex-row gap-4 items-stretch md:items-center transition-all ${
                  visible
                    ? "border-gray-200/80 hover:border-[#F28C28]/50"
                    : "border-gray-200/60 opacity-75"
                }`}
              >
                <div className="w-full md:w-44 h-32 md:h-28 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                  <img
                    src={activity.coverImage}
                    alt={activity.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold">
                    <span className="inline-flex items-center gap-1 text-[#F28C28]">
                      <CalendarDays size={12} aria-hidden="true" />
                      <span>{formatDate(activity.date)}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-gray-500">
                      <Images size={12} aria-hidden="true" />
                      <span>{photoCount}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-gray-500">
                      <Video size={12} aria-hidden="true" />
                      <span>{videoCount}</span>
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-[#15181D] line-clamp-1">
                    {activity.title}
                  </h3>

                  {activity.description && (
                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                      {activity.description}
                    </p>
                  )}
                </div>

                <div className="flex md:flex-col items-center md:items-end justify-between gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-gray-100 shrink-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                        visible ? "text-emerald-600" : "text-gray-400"
                      }`}
                    >
                      {visible ? (
                        <>
                          <Eye size={12} aria-hidden="true" />
                          <span>Visible</span>
                        </>
                      ) : (
                        <>
                          <EyeOff size={12} aria-hidden="true" />
                          <span>Hidden</span>
                        </>
                      )}
                    </span>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={visible}
                      aria-label={visible ? `Hide ${activity.title}` : `Show ${activity.title}`}
                      onClick={() => handleToggleActive(activity)}
                      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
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

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditModal(activity)}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#15181D] hover:bg-[#F28C28] px-3 py-1.5 text-[11px] font-semibold text-white cursor-pointer transition-colors"
                    >
                      <Pencil size={11} aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(activity)}
                      aria-label={`Delete ${activity.title}`}
                      className="p-1.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer transition-colors"
                    >
                      <Trash2 size={12} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ActivityModal
        isOpen={modalOpen}
        mode={modalMode}
        initialData={selectedActivity}
        onClose={() => {
          if (!isCreating && !isUpdating) {
            setModalOpen(false);
            setSelectedActivity(null);
          }
        }}
        onSubmit={handleModalSubmit}
        saving={isCreating || isUpdating}
      />
    </div>
  );
}

