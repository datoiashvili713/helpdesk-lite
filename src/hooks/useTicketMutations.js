import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { updateTicket, deleteTicket } from "../api/tickets.js";
import { useUI } from "../store/ui.js";
import { useTicketsStore } from "../store/tickets.js";

export function useTicketMutations(id, finalTicket) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { addToast } = useUI();
  const {
    updateTicket: updateTicketStore,
    addTicket,
    removeTicket,
  } = useTicketsStore();

  const updateMutation = useMutation({
    mutationFn: useCallback((updates) => updateTicket(id, updates), [id]),
    onSuccess: useCallback(
      (data) => {
        const now = Date.now();
        const updatedTicket = {
          ...data,
          updatedAt: new Date(now).toISOString(),
          updatedAtMs: now,
        };
        updateTicketStore(parseInt(id), updatedTicket);
        addToast({
          title: "Ticket updated successfully",
          type: "success",
        });
      },
      [id, updateTicketStore, addToast]
    ),
    onError: useCallback(
      (error) => {
        addToast({
          title: "Failed to update ticket",
          description: error.message,
          type: "error",
        });
      },
      [addToast]
    ),
  });

  const deleteMutation = useMutation({
    mutationFn: async () => {
      if (Math.random() < 0.2) {
        await new Promise((r) => setTimeout(r, 500));
        throw new Error("Simulated network failure");
      }
      return deleteTicket(id);
    },
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ["tickets"] });
      const previousTicket = finalTicket;
      removeTicket(parseInt(id));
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
      navigate("/");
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

  return { updateMutation, deleteMutation };
}
