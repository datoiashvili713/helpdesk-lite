import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateTicket } from '../../api/tickets.js';
import { useTicketsStore } from '../../store/tickets.js';
import { useUI } from '../../store/ui.js';
import { QUERY_KEYS } from '../../lib/query-keys.js';
import { simulateNetworkFailure, updateTicketTimestamps } from '../../lib/utils.js';

const useUpdateTicketMutation = ({ ticketId, currentTicket }) => {
  const queryClient = useQueryClient();
  const { updateTicket: updateTicketStore } = useTicketsStore();
  const { addToast } = useUI();

  return useMutation({
    mutationFn: async (data) => {
      await simulateNetworkFailure();
      return updateTicket(ticketId, data);
    },
    onMutate: async (newData) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.TICKET(ticketId) });
      
      const previousTicket = currentTicket;
      const updatedTicket = {
        ...currentTicket,
        ...newData,
        ...updateTicketTimestamps({}),
      };
      
      updateTicketStore(parseInt(ticketId), updatedTicket);
      
      return { previousTicket };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TICKETS });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TICKET(ticketId) });
      addToast({
        title: "Ticket updated successfully",
        type: "success",
      });
    },
    onError: (error, variables, context) => {
      if (context?.previousTicket) {
        updateTicketStore(parseInt(ticketId), context.previousTicket);
      }
      addToast({
        title: "Failed to update ticket",
        description: error.message,
        type: "error",
      });
    },
  });
};

export default useUpdateTicketMutation;
