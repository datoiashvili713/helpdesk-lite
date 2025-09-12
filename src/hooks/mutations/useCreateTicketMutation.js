import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTicket } from '../../api/tickets.js';
import { useTicketsStore } from '../../store/tickets.js';
import { useUI } from '../../store/ui.js';
import { QUERY_KEYS } from '../../lib/query-keys.js';
import { simulateNetworkFailure, createOptimisticTicket, updateTicketTimestamps } from '../../lib/utils.js';

const useCreateTicketMutation = () => {
  const queryClient = useQueryClient();
  const { addTicket, updateTicket: updateTicketStore, removeTicket } = useTicketsStore();
  const { addToast } = useUI();

  return useMutation({
    mutationFn: async (data) => {
      await simulateNetworkFailure();
      return createTicket(data);
    },
    onMutate: async (newTicket) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.TICKETS });

      const optimisticTicket = createOptimisticTicket(newTicket);

      addTicket(optimisticTicket);
      addToast({
        title: "Creating ticket...",
        type: "info",
      });

      return { optimisticTicket };
    },
    onSuccess: (data, variables, context) => {
      updateTicketStore(context.optimisticTicket.id, {
        ...data,
        id: context.optimisticTicket.id,
        createdAt: context.optimisticTicket.createdAt,
        ...updateTicketTimestamps({}),
      });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TICKETS });
      addToast({
        title: "Ticket created successfully",
        type: "success",
      });
    },
    onError: (error, variables, context) => {
      removeTicket(context.optimisticTicket.id);
      addToast({
        title: "Failed to create ticket",
        description: error.message,
        type: "error",
      });
    },
  });
};

export default useCreateTicketMutation;
