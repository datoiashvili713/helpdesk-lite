import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteTicket } from '../../api/tickets.js';
import { useTicketsStore } from '../../store/tickets.js';
import { useUI } from '../../store/ui.js';
import { QUERY_KEYS } from '../../lib/query-keys.js';

const useDeleteTicketMutation = ({ ticketId, currentTicket }) => {
  const queryClient = useQueryClient();
  const { removeTicket, addTicket } = useTicketsStore();
  const { addToast } = useUI();

  return useMutation({
    mutationFn: async () => {
      if (Math.random() < 0.2) {
        await new Promise((r) => setTimeout(r, 500));
        throw new Error("Simulated network failure");
      }
      return deleteTicket(ticketId);
    },
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.TICKETS });
      const previousTicket = currentTicket;
      removeTicket(parseInt(ticketId));
      addToast({
        title: "Ticket deleted",
        description: "Click to undo",
        type: "info",
        action: () => {
          addTicket(previousTicket);
          addToast({ title: "Ticket restored", type: "success" });
        },
      });
      return { previousTicket };
    },
    onSuccess: () => {
      addToast({ title: "Ticket deleted successfully" });
    },
    onError: (error, variables, context) => {
      if (context?.previousTicket) {
        addTicket(context.previousTicket);
      }
      addToast({
        title: "Failed to delete ticket",
        description: error.message,
        type: "error",
      });
    },
  });
};

export default useDeleteTicketMutation;
