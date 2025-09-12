import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createComment } from '../../api/tickets.js';
import { useTicketsStore } from '../../store/tickets.js';
import { useUI } from '../../store/ui.js';
import { QUERY_KEYS } from '../../lib/query-keys.js';

const useCreateNoteMutation = ({ ticketId }) => {
  const queryClient = useQueryClient();
  const { updateTicket } = useTicketsStore();
  const { addToast } = useUI();

  return useMutation({
    mutationFn: async (payload) => {
      if (Math.random() < 0.3) {
        await new Promise((r) => setTimeout(r, 500));
        throw new Error("Simulated network failure");
      }
      return createComment(payload);
    },
    onMutate: async (payload) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.NOTES(ticketId) });
      const prev = queryClient.getQueryData(QUERY_KEYS.NOTES(ticketId));
      const optimistic = {
        ...payload,
        id: Math.random() * 1e9,
        email: "you@local",
        name: "You",
        createdAt: new Date().toISOString(),
      };
      queryClient.setQueryData(QUERY_KEYS.NOTES(ticketId), (old = []) => [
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
      queryClient.setQueryData(QUERY_KEYS.NOTES(ticketId), ctx.prev);
      addToast({
        title: "Failed to add note",
        description: "Rolled back the optimistic note.",
        type: "error",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TICKETS });
      addToast({ title: "Note added", type: "success" });
    },
  });
};

export default useCreateNoteMutation;
