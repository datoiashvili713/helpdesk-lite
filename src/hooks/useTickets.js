import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import {
  fetchTickets,
  createTicket,
  updateTicket,
  deleteTicket,
} from "../api/tickets.js";
import { useTicketsStore } from "../store/tickets.js";
import { useUI } from "../store/ui.js";
import { generateTickets } from "../lib/ticket-generator.js";
import {
  DEFAULT_TICKET_COUNT,
  MASSIVE_TICKET_COUNT,
} from "../lib/constants.js";
import { QUERY_KEYS } from "../lib/query-keys.js";
import { retryStrategies } from "../lib/retry-strategies.js";
import {
  filterTickets,
  sortTickets,
  simulateNetworkFailure,
  createOptimisticTicket,
  updateTicketTimestamps,
} from "../lib/utils.js";

export function useTickets(filters = {}) {
  const queryClient = useQueryClient();
  const { addToast } = useUI();
  const generatedTicketsRef = useRef(null);

  const {
    tickets,
    setTickets,
    addTicket,
    updateTicket: updateTicketStore,
    removeTicket,
    setMassive,
    massive,
  } = useTicketsStore();

  const {
    data: apiTickets = [],
    isLoading,
    isFetching,
    isStale,
    dataUpdatedAt,
  } = useQuery({
    queryKey: QUERY_KEYS.TICKETS,
    queryFn: fetchTickets,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    retry: retryStrategies.retryOnNetworkError,
    retryDelay: retryStrategies.exponentialBackoff,
    meta: {
      errorMessage: "Failed to load tickets",
    },
  });

  const {
    data: filteredTickets = [],
    isLoading: isFiltering,
    isFetching: isFilterFetching,
  } = useQuery({
    queryKey: QUERY_KEYS.TICKETS_FILTERED(filters),
    queryFn: () => {
      const { sortField, sortDir } = filters;
      const filtered = filterTickets(tickets, filters);
      return sortTickets(filtered, sortField, sortDir);
    },
    enabled: tickets.length > 0,
    staleTime: 0,
    gcTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (apiTickets.length > 0 && tickets.length === 0) {
      const targetCount = massive ? MASSIVE_TICKET_COUNT : DEFAULT_TICKET_COUNT;
      const generatedTickets = generateTickets(apiTickets, targetCount);
      generatedTicketsRef.current = generatedTickets;
      setTickets(generatedTickets);
    }
  }, [apiTickets, massive, setTickets, tickets.length]);

  const createMutation = useMutation({
    mutationFn: async (data) => {
      await simulateNetworkFailure();
      return createTicket(data);
    },
    onMutate: async (newTicket) => {
      await queryClient.cancelQueries({ queryKey: ["tickets"] });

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
      queryClient.invalidateQueries({ queryKey: ["tickets", "filtered"] });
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

  const updateMutation = useMutation({
    mutationFn: async ({ id, ...updates }) => {
      await simulateNetworkFailure();
      return updateTicket(id, updates);
    },
    onMutate: async ({ id, ...updates }) => {
      await queryClient.cancelQueries({ queryKey: ["tickets"] });

      const previousTicket = tickets.find((t) => t.id === id);
      const updatedTicket = updateTicketTimestamps({
        ...previousTicket,
        ...updates,
      });
      updateTicketStore(id, updatedTicket);

      return { previousTicket, id };
    },
    onSuccess: (data, variables) => {
      updateTicketStore(variables.id, {
        ...data,
        ...updateTicketTimestamps({}),
      });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TICKETS });
      queryClient.invalidateQueries({ queryKey: ["tickets", "filtered"] });
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.TICKET(variables.id),
      });
      addToast({
        title: "Ticket updated successfully",
        type: "success",
      });
    },
    onError: (error, variables, context) => {
      if (context?.previousTicket) {
        updateTicketStore(context.id, context.previousTicket);
      }
      addToast({
        title: "Failed to update ticket",
        description: error.message,
        type: "error",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await simulateNetworkFailure();
      return deleteTicket(id);
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ["tickets"] });

      const previousTicket = tickets.find((t) => t.id === id);
      removeTicket(id);

      addToast({
        title: "Ticket deleted",
        description: "Click to undo",
        type: "info",
        action: () => {
          addTicket(previousTicket);
          addToast({ title: "Ticket restored", type: "success" });
        },
      });

      return { previousTicket, id };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TICKETS });
      queryClient.invalidateQueries({ queryKey: ["tickets", "filtered"] });
      addToast({
        title: "Ticket deleted successfully",
        type: "success",
      });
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

  return {
    tickets: filteredTickets,
    allTickets: tickets,
    isLoading: isLoading || isFiltering,
    isFetching: isFetching || isFilterFetching,
    isStale,
    dataUpdatedAt,
    createTicket: createMutation.mutate,
    updateTicket: updateMutation.mutate,
    deleteTicket: deleteMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    setMassive,
    massive,
  };
}
