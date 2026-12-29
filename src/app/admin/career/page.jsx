"use client";

import { useState, useMemo } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Briefcase,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
} from "lucide-react";
import {
  useGetCareersQuery,
  useCreateCareerMutation,
  useUpdateCareerMutation,
  useDeleteCareerMutation,
} from "@/lib/Redux/careersApi";
import { HomeCardsSkeleton } from "@/components/common/AdminSkeleton";
import CareerModal from "./components/CareerModal";

export default function AdminCareerPage() {
  const { data: jobs = [], isLoading, isFetching } = useGetCareersQuery();
  const [createJob, { isLoading: isCreating }] = useCreateCareerMutation();
  const [updateJob, { isLoading: isUpdating }] = useUpdateCareerMutation();
  const [deleteJob] = useDeleteCareerMutation();

  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [selectedJob, setSelectedJob] = useState(null);
  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });

  const filteredJobs = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return jobs;
    return jobs.filter(
      (j) =>
        j.title?.toLowerCase().includes(q) ||
        j.department?.toLowerCase().includes(q)
    );
  }, [jobs, search]);

  const activeCount = jobs.filter((j) => j.isActive !== false).length;

  const openAddModal = () => {
    setModalMode("add");
    setSelectedJob(null);
    setModalOpen(true);
    setStatusMsg({ type: "", text: "" });
  };

  const openEditModal = (job) => {
    setModalMode("edit");
    setSelectedJob(job);
    setModalOpen(true);
    setStatusMsg({ type: "", text: "" });
  };

  const handleModalSubmit = async (payload) => {
    try {
      if (modalMode === "edit" && selectedJob?._id) {
        await updateJob({ id: selectedJob._id, data: payload }).unwrap();
        setStatusMsg({ type: "success", text: "Changes saved successfully." });
      } else {
        await createJob(payload).unwrap();
        setStatusMsg({ type: "success", text: "Job opening added successfully." });
      }
      setModalOpen(false);
      setSelectedJob(null);
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: err?.data?.message || "Unable to save changes right now.",
      });
    }
  };

  const handleToggleActive = async (job) => {
    try {
      await updateJob({
        id: job._id,
        data: { isActive: job.isActive === false },
      }).unwrap();
    } catch {
      setStatusMsg({
        type: "error",
        text: "Unable to update visibility right now.",
      });
    }
  };

  const handleDelete = async (job) => {
    const confirmed = window.confirm(`Remove "${job.title}"?`);
    if (!confirmed) return;

    try {
      await deleteJob(job._id).unwrap();
      setStatusMsg({ type: "success", text: "Job opening removed successfully." });
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: err?.data?.message || "Unable to remove job opening right now.",
      });
    }
  };

  if (isLoading || (isFetching && jobs.length === 0)) {
    return <HomeCardsSkeleton count={4} />;
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
            Job Openings
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Add, edit, or hide career opportunities displayed on the Career page.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#15181D] shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>
              {activeCount} of {jobs.length} active
            </span>
          </span>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F28C28] hover:bg-[#dc7b1d] px-4 py-2 text-xs font-semibold text-white shadow-sm cursor-pointer transition-colors shrink-0"
          >
            <Plus size={15} aria-hidden="true" />
            <span>Add Opening</span>
          </button>
        </div>
      </div>

      {/* Search */}
      {jobs.length > 0 && (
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
            placeholder="Search by title or department..."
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

      {/* Jobs List */}
      {filteredJobs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-14 px-4 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#F28C28]/10 text-[#F28C28] mx-auto flex items-center justify-center">
            <Briefcase size={22} aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#15181D]">
              {jobs.length === 0 ? "No job openings yet" : "No matching openings"}
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              {jobs.length === 0
                ? "Click Add Opening to post your first career opportunity."
                : "Try searching with a different title or department."}
            </p>
          </div>
          {jobs.length === 0 && (
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#15181D] hover:bg-[#F28C28] px-4 py-2 text-xs font-semibold text-white cursor-pointer transition-colors"
            >
              <Plus size={14} aria-hidden="true" />
              <span>Add First Opening</span>
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredJobs.map((job) => {
            const visible = job.isActive !== false;
            return (
              <div
                key={job._id}
                className={`rounded-2xl border bg-white p-5 shadow-[0_2px_8px_rgba(21,24,29,0.04)] flex flex-col md:flex-row gap-4 md:items-center justify-between transition-all ${
                  visible
                    ? "border-gray-200/80 hover:border-[#F28C28]/50"
                    : "border-gray-200/60 opacity-75"
                }`}
              >
                <div className="space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                    <span className="rounded-full bg-[#F28C28]/10 text-[#F28C28] px-2.5 py-0.5">
                      {job.department}
                    </span>
                    <span className="rounded-full bg-gray-100 text-[#15181D] px-2.5 py-0.5">
                      {job.type}
                    </span>
                    {job.experience && (
                      <span className="rounded-full bg-gray-100 text-gray-600 px-2.5 py-0.5">
                        {job.experience}
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-[#15181D]">
                    {job.title}
                  </h3>

                  {job.description && (
                    <p className="text-xs text-gray-500 line-clamp-2 max-w-3xl">
                      {job.description}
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
                          <span>Active</span>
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
                      onClick={() => handleToggleActive(job)}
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
                      onClick={() => openEditModal(job)}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#15181D] hover:bg-[#F28C28] px-3 py-1.5 text-[11px] font-semibold text-white cursor-pointer transition-colors"
                    >
                      <Pencil size={11} aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(job)}
                      aria-label={`Delete ${job.title}`}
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

      <CareerModal
        isOpen={modalOpen}
        mode={modalMode}
        initialData={selectedJob}
        onClose={() => {
          if (!isCreating && !isUpdating) {
            setModalOpen(false);
            setSelectedJob(null);
          }
        }}
        onSubmit={handleModalSubmit}
        saving={isCreating || isUpdating}
      />
    </div>
  );
}

