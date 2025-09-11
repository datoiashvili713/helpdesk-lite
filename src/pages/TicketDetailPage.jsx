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
import { QUERY_KEYS } from "../lib/query-keys.js";

export default function TicketDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tickets, updateTicket: updateTicketStore } = useTicketsStore();

  const [isConflict, setIsConflict] = useState(false);
  const [isCheckingConflict, setIsCheckingConflict] = useState(false);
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
    queryKey: QUERY_KEYS.TICKET(id),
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
    queryKey: QUERY_KEYS.USERS,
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
    overwriteFromServer,
  } = useTicketAutoSave(finalTicket, updateMutation);

  useEffect(() => {
    if (finalTicket) {
      if (!originalServerTimestamp.current) {
        originalServerTimestamp.current = new Date(
          finalTicket.updatedAt
        ).getTime();
      }

      if (hasUserEdited && originalServerTimestamp.current) {
        const currentLocalTime = new Date(finalTicket.updatedAt).getTime();
        if (currentLocalTime > originalServerTimestamp.current) {
          setIsCheckingConflict(true);
          fetchTicket(id)
            .then((serverTicket) => {
              setIsConflict(true);
              setServerData(serverTicket);
              setLocalData({
                title,
                body,
                status,
                assigneeId,
                updatedAt: new Date(
                  originalServerTimestamp.current
                ).toISOString(),
              });
            })
            .catch((error) => {
              // eslint-disable-next-line no-console
              console.warn(
                "Failed to fetch server data for conflict detection:",
                error
              );
              setIsConflict(true);
              setServerData(finalTicket);
              setLocalData({
                title,
                body,
                status,
                assigneeId,
                updatedAt: new Date(
                  originalServerTimestamp.current
                ).toISOString(),
              });
            })
            .finally(() => {
              setIsCheckingConflict(false);
            });
        }
      }
    }
  }, [finalTicket, hasUserEdited, title, body, status, assigneeId, id]);

  useEffect(() => {
    return () => {
      setIsConflict(false);
      setIsCheckingConflict(false);
      setServerData(null);
      setLocalData(null);
    };
  }, []);

  const handleAcceptServer = (serverTicket) => {
    updateTicketStore(parseInt(id), {
      ...serverTicket,
      updatedAt: serverTicket.updatedAt,
      updatedAtMs: new Date(serverTicket.updatedAt).getTime(),
    });

    overwriteFromServer(serverTicket);

    setIsConflict(false);
    setIsCheckingConflict(false);
    originalServerTimestamp.current = new Date(
      serverTicket.updatedAt
    ).getTime();
  };

  const handleKeepLocal = () => {
    setIsConflict(false);
    setIsCheckingConflict(false);
    originalServerTimestamp.current = Date.now();
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this ticket?")) {
      navigate("/");
      deleteMutation.mutate();
    }
  };

  useEffect(() => {
    if (deleteMutation.isError) {
      navigate(`/ticket/${id}`);
    }
  }, [deleteMutation.isError, navigate, id]);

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
          {isCheckingConflict && (
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
              <div className="flex items-center">
                <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mr-3"></div>
                <span className="text-sm text-blue-700">
                  Checking for conflicts...
                </span>
              </div>
            </div>
          )}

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
