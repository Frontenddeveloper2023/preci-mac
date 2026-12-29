"use client";

import { useState, useMemo } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  User,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  GripVertical,
} from "lucide-react";
import {
  useGetTeamMembersQuery,
  useCreateTeamMemberMutation,
  useUpdateTeamMemberMutation,
  useDeleteTeamMemberMutation,
  useReorderTeamMembersMutation,
} from "@/lib/Redux/teamApi";
import { HomeCardsSkeleton } from "@/components/common/AdminSkeleton";
import TeamMemberModal from "./components/TeamMemberModal";

export default function AdminOurTeamPage() {
  const { data: members = [], isLoading, isFetching } = useGetTeamMembersQuery();
  const [createMember, { isLoading: isCreating }] = useCreateTeamMemberMutation();
  const [updateMember, { isLoading: isUpdating }] = useUpdateTeamMemberMutation();
  const [deleteMember] = useDeleteTeamMemberMutation();
  const [reorderMembers] = useReorderTeamMembersMutation();

  const [search, setSearch] = useState("");
  const [draggedId, setDraggedId] = useState(null);
  const [dragOverId, setDragOverId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [selectedMember, setSelectedMember] = useState(null);
  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });

  const filteredMembers = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return members;
    return members.filter(
      (m) =>
        m.name?.toLowerCase().includes(q) ||
        m.designation?.toLowerCase().includes(q)
    );
  }, [members, search]);

  const activeCount = members.filter((m) => m.isActive !== false).length;

  const openAddModal = () => {
    setModalMode("add");
    setSelectedMember(null);
    setModalOpen(true);
    setStatusMsg({ type: "", text: "" });
  };

  const openEditModal = (member) => {
    setModalMode("edit");
    setSelectedMember(member);
    setModalOpen(true);
    setStatusMsg({ type: "", text: "" });
  };

  const handleModalSubmit = async (payload) => {
    try {
      if (modalMode === "edit" && selectedMember?._id) {
        await updateMember({ id: selectedMember._id, data: payload }).unwrap();
        setStatusMsg({ type: "success", text: "Changes saved successfully." });
      } else {
        await createMember(payload).unwrap();
        setStatusMsg({ type: "success", text: "Team member added successfully." });
      }
      setModalOpen(false);
      setSelectedMember(null);
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: err?.data?.message || "Unable to save changes right now.",
      });
    }
  };

  const handleToggleActive = async (member) => {
    try {
      await updateMember({
        id: member._id,
        data: { isActive: member.isActive === false },
      }).unwrap();
    } catch {
      setStatusMsg({
        type: "error",
        text: "Unable to update visibility right now.",
      });
    }
  };

  const handleDelete = async (member) => {
    const confirmed = window.confirm(`Remove "${member.name}" from the team?`);
    if (!confirmed) return;

    try {
      await deleteMember(member._id).unwrap();
      setStatusMsg({ type: "success", text: "Team member removed successfully." });
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: err?.data?.message || "Unable to remove team member right now.",
      });
    }
  };

  const canDrag = search.trim() === "";

  const handleDragStart = (e, id) => {
    if (!canDrag) return;
    setDraggedId(id);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(id));
  };

  const handleDragOver = (e, id) => {
    if (!canDrag || !draggedId || draggedId === id) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (dragOverId !== id) setDragOverId(id);
  };

  const handleDrop = async (e, targetId) => {
    e.preventDefault();
    if (!canDrag || !draggedId || draggedId === targetId) {
      setDraggedId(null);
      setDragOverId(null);
      return;
    }

    const fromIndex = members.findIndex((m) => m._id === draggedId);
    const toIndex = members.findIndex((m) => m._id === targetId);
    setDraggedId(null);
    setDragOverId(null);
    if (fromIndex === -1 || toIndex === -1) return;

    const nextList = [...members];
    const [moved] = nextList.splice(fromIndex, 1);
    nextList.splice(toIndex, 0, moved);

    try {
      await reorderMembers(nextList.map((m) => m._id)).unwrap();
      setStatusMsg({ type: "success", text: "Order saved successfully." });
    } catch {
      setStatusMsg({ type: "error", text: "Unable to save new order right now." });
    }
  };

  const handleDragEnd = () => {
    setDraggedId(null);
    setDragOverId(null);
  };

  if (isLoading || (isFetching && members.length === 0)) {
    return <HomeCardsSkeleton count={8} />;
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#15181D]">
            Our Team Members
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Drag cards to change display order. Add, edit, or hide team members on the Our Team page.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#15181D] shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>
              {activeCount} of {members.length} visible
            </span>
          </span>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F28C28] hover:bg-[#dc7b1d] px-4 py-2 text-xs font-semibold text-white shadow-sm cursor-pointer transition-colors shrink-0"
          >
            <Plus size={15} aria-hidden="true" />
            <span>Add Member</span>
          </button>
        </div>
      </div>

      {/* Search */}
      {members.length > 0 && (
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
            placeholder="Search by name or designation..."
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

      {/* Members Grid */}
      {filteredMembers.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-14 px-4 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#F28C28]/10 text-[#F28C28] mx-auto flex items-center justify-center">
            <User size={22} aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#15181D]">
              {members.length === 0 ? "No team members yet" : "No matching members"}
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              {members.length === 0
                ? "Click Add Member to start building your team list."
                : "Try searching with a different name or designation."}
            </p>
          </div>
          {members.length === 0 && (
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#15181D] hover:bg-[#F28C28] px-4 py-2 text-xs font-semibold text-white cursor-pointer transition-colors"
            >
              <Plus size={14} aria-hidden="true" />
              <span>Add First Member</span>
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {filteredMembers.map((member) => {
            const visible = member.isActive !== false;
            const isDragging = draggedId === member._id;
            const isDragOver = dragOverId === member._id;
            return (
              <div
                key={member._id}
                draggable={canDrag}
                onDragStart={(e) => handleDragStart(e, member._id)}
                onDragOver={(e) => handleDragOver(e, member._id)}
                onDrop={(e) => handleDrop(e, member._id)}
                onDragEnd={handleDragEnd}
                className={`rounded-xl border bg-white p-4 shadow-[0_2px_8px_rgba(21,24,29,0.04)] flex flex-col justify-between gap-3.5 transition-all ${
                  canDrag ? "cursor-grab active:cursor-grabbing" : ""
                } ${isDragging ? "opacity-45 scale-[0.98]" : ""} ${
                  isDragOver
                    ? "border-[#F28C28] ring-2 ring-[#F28C28]/25"
                    : visible
                    ? "border-gray-200/80 hover:border-[#F28C28]/50"
                    : "border-gray-200/60 opacity-75"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {canDrag && (
                        <GripVertical
                          size={15}
                          className="text-gray-300 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      {member.image ? (
                        <img
                          src={member.image}
                          alt={member.name}
                          draggable={false}
                          className="w-14 h-14 rounded-full object-cover object-top border border-gray-200 bg-gray-50 shrink-0"
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-full bg-[#F3F5F9] border border-gray-200 flex items-center justify-center text-gray-400 shrink-0">
                          <User size={22} aria-hidden="true" />
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={visible}
                      aria-label={visible ? `Hide ${member.name}` : `Show ${member.name}`}
                      onClick={() => handleToggleActive(member)}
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

                  <div>
                    <h3 className="text-sm font-bold text-[#15181D] truncate">
                      {member.name}
                    </h3>
                    <p className="text-xs text-gray-500 truncate mt-0.5">
                      {member.designation}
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

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditModal(member)}
                      aria-label={`Edit ${member.name}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#15181D] hover:bg-[#F28C28] px-2.5 py-1 text-[11px] font-semibold text-white cursor-pointer transition-colors"
                    >
                      <Pencil size={11} aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(member)}
                      aria-label={`Delete ${member.name}`}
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

      <TeamMemberModal
        isOpen={modalOpen}
        mode={modalMode}
        initialData={selectedMember}
        onClose={() => {
          if (!isCreating && !isUpdating) {
            setModalOpen(false);
            setSelectedMember(null);
          }
        }}
        onSubmit={handleModalSubmit}
        saving={isCreating || isUpdating}
      />
    </div>
  );
}

