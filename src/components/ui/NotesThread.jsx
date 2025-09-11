import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createComment, fetchComments } from "../../api/tickets.js";
import { useUI } from "../../store/ui.js";
import { useTicketsStore } from "../../store/tickets.js";
import { QUERY_KEYS } from "../../lib/query-keys.js";
import { generateNotesForTicket } from "../../lib/ticket-generator.js";

export default function NotesThread({ ticketId }) {
  const qc = useQueryClient();
  const { addToast } = useUI();
  const { updateTicket } = useTicketsStore();

  const { data = [], isLoading } = useQuery({
    queryKey: QUERY_KEYS.NOTES(ticketId),
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 800));

      if (ticketId > 100) {
        return generateNotesForTicket(ticketId);
      }
      const apiNotes = await fetchComments(ticketId);
      if (!apiNotes || apiNotes.length === 0) {
        return generateNotesForTicket(ticketId);
      }
      return apiNotes;
    },
    enabled: !!ticketId,
    staleTime: 5 * 60 * 1000,
  });

  const [note, setNote] = useState("");

  const mut = useMutation({
    mutationFn: async (payload) => {
      if (Math.random() < 0.3) {
        await new Promise((r) => setTimeout(r, 500));
        throw new Error("Simulated network failure");
      }
      return createComment(payload);
    },
    onMutate: async (payload) => {
      await qc.cancelQueries({ queryKey: QUERY_KEYS.NOTES(ticketId) });
      const prev = qc.getQueryData(QUERY_KEYS.NOTES(ticketId));
      const optimistic = {
        ...payload,
        id: Math.random() * 1e9,
        email: "you@local",
        name: "You",
        createdAt: new Date().toISOString(),
      };
      qc.setQueryData(QUERY_KEYS.NOTES(ticketId), (old = []) => [
        optimistic,
        ...old,
      ]);
      const now = Date.now();
      updateTicket(parseInt(ticketId), {
        updatedAt: new Date(now).toISOString(),
        updatedAtMs: now,
      });
      return { prev };
    },
    onError: (_err, _payload, ctx) => {
      qc.setQueryData(QUERY_KEYS.NOTES(ticketId), ctx.prev);
      addToast({
        title: "Failed to add note",
        description: "Rolled back the optimistic note.",
        type: "error",
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QUERY_KEYS.TICKETS });
      addToast({ title: "Note added", type: "success" });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!note.trim()) return;
    const noteText = note.trim();
    setNote("");
    mut.mutate({ postId: ticketId, body: noteText });
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Notes ({data.length})
      </h3>

      <div className="space-y-3 mb-6">
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 rounded-xl shadow-sm p-3 space-y-2 animate-pulse"
              >
                <div className="h-4 bg-gray-200 rounded w-20"></div>
                <div className="h-3 bg-gray-200 rounded w-full"></div>
                <div className="h-3 bg-gray-200 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        ) : data.length === 0 ? (
          <div className="text-gray-500 text-sm">No notes yet</div>
        ) : (
          data.map((note) => (
            <div
              key={note.id}
              className="bg-white border border-gray-200 rounded-xl shadow-sm p-3 space-y-2"
            >
              <div className="text-sm font-semibold text-blue-600">
                {note.name}
              </div>
              <div className="text-sm text-gray-700">{note.body}</div>
            </div>
          ))
        )}
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <textarea
          name="note"
          className="block w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-vertical"
          placeholder="Add a note..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          required
          rows={3}
          disabled={mut.isPending}
          aria-label="Add a note to this ticket"
          aria-describedby="note-help"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-blue-600 bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={mut.isPending || !note.trim()}
        >
          {mut.isPending ? "Adding..." : "Add Note"}
        </button>
        <div id="note-help" className="text-xs text-gray-500">
          Add comments or updates to this ticket
        </div>
      </form>
    </div>
  );
}
