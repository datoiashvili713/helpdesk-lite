import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchTicket, fetchUsers } from "../api/tickets.js";
import NotesThread from "../components/ui/NotesThread.jsx";
import ConflictBanner from "../components/feedback/ConflictBanner.jsx";
import TicketHeader from "../components/layout/TicketHeader.jsx";
import TicketForm from "../components/forms/TicketForm.jsx";
import NotFoundPage from "../components/feedback/NotFoundPage.jsx";
import { useTicketsStore } from "../store/tickets.js";
import { useTicketMutations } from "../hooks/useTicketMutations.js";
import { useTicketAutoSave } from "../hooks/useTicketAutoSave.js";

export default function TicketDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tickets } = useTicketsStore();

  const [isConflict, setIsConflict] = useState(false);
  const [serverData, setServerData] = useState(null);
  const [localData, setLocalData] = useState(null);
  const originalServerTimestamp = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const ticketFromStore = tickets.find((t) => t.id === parseInt(id));

  const {
    data: ticket,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["ticket", id],
    queryFn: () => fetchTicket(id),
    enabled: !!id && !ticketFromStore,
    staleTime: 5 * 60 * 1000,
    retry: (failureCount, error) => {
      if (error?.message?.includes("404")) return false;
      return failureCount < 3;
    },
  });

  const finalTicket = ticketFromStore || ticket;

  const { data: users = [] } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
    staleTime: 60000,
  });

  const { updateMutation, deleteMutation } = useTicketMutations(
    id,
    finalTicket
  );
  const {
    title,
    body,
    status,
    assigneeId,
    isAutoSaving,
    hasUserEdited,
    handleTitleChange,
    handleBodyChange,
    handleStatusChange,
    handleAssigneeChange,
  } = useTicketAutoSave(finalTicket, updateMutation);

  useEffect(() => {
    if (finalTicket) {
      if (!originalServerTimestamp.current) {
        originalServerTimestamp.current = new Date(
          finalTicket.updatedAt
        ).getTime();
      }

      if (hasUserEdited && originalServerTimestamp.current) {
        const currentServerTime = new Date(finalTicket.updatedAt).getTime();
        if (currentServerTime > originalServerTimestamp.current) {
          setIsConflict(true);
          setServerData(finalTicket);
          setLocalData({
            title,
            body,
            status,
            assigneeId,
            updatedAt: new Date(originalServerTimestamp.current).toISOString(),
          });
        }
      }
    }
  }, [finalTicket, hasUserEdited, title, body, status, assigneeId]);

  const handleAcceptServer = (serverTicket) => {
    handleTitleChange({ target: { value: serverTicket.title } });
    handleBodyChange(serverTicket.body);
    handleStatusChange({ target: { value: serverTicket.status || "open" } });
    handleAssigneeChange(serverTicket.assigneeId || "unassigned");
    setIsConflict(false);
    originalServerTimestamp.current = new Date(
      serverTicket.updatedAt
    ).getTime();
  };

  const handleKeepLocal = () => {
    setIsConflict(false);
    originalServerTimestamp.current = Date.now();
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this ticket?")) {
      deleteMutation.mutate();
      if (deleteMutation.isSuccess) {
        navigate("/");
      }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="px-8 py-8">
          <div className="bg-white/60 backdrop-blur-sm border border-slate-200/50 rounded-2xl shadow-sm p-8">
            <div className="h-96 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 bg-[length:200%_100%] animate-pulse rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (error && error.message.includes("404")) {
    return <NotFoundPage />;
  }

  if (!finalTicket) {
    return <NotFoundPage />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="px-8 py-8">
        <div className="bg-white/60 backdrop-blur-sm border border-slate-200/50 rounded-2xl shadow-sm p-8">
          <ConflictBanner
            isVisible={isConflict}
            localData={localData}
            serverData={serverData}
            onAcceptServer={handleAcceptServer}
            onKeepLocal={handleKeepLocal}
          />

          <TicketHeader
            id={id}
            finalTicket={finalTicket}
            isAutoSaving={isAutoSaving}
            onBack={() => navigate("/")}
            onDelete={handleDelete}
            isDeleting={deleteMutation.isPending}
          />

          <TicketForm
            title={title}
            body={body}
            status={status}
            assigneeId={assigneeId}
            users={users}
            onTitleChange={handleTitleChange}
            onBodyChange={handleBodyChange}
            onStatusChange={handleStatusChange}
            onAssigneeChange={handleAssigneeChange}
          />

          <div className="border-t border-slate-200 pt-6">
            <NotesThread ticketId={parseInt(id)} />
          </div>
        </div>
      </div>
    </div>
  );
}
