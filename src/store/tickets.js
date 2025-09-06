import { create } from "zustand";

export const useTicketsStore = create((set, get) => ({
  tickets: [],
  selectedTicketId: null,
  filters: {
    q: "",
    status: "all",
    assigneeId: "all",
    sortField: "updatedAt",
    sortDir: "desc",
  },
  massive: true,

  setTickets: (tickets) => {
    set({ tickets });
  },

  addTicket: (ticket) =>
    set((state) => ({
      tickets: [ticket, ...state.tickets],
    })),

  updateTicket: (id, updates) =>
    set((state) => ({
      tickets: state.tickets.map((t) =>
        t.id === id ? { ...t, ...updates } : t
      ),
    })),

  removeTicket: (id) =>
    set((state) => ({
      tickets: state.tickets.filter((t) => t.id !== id),
    })),

  setSelectedTicketId: (id) => set({ selectedTicketId: id }),

  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),

  setMassive: (massive) => {
    set({ massive });
    set({ tickets: [] });
  },

  getFilteredTickets: () => {
    const { tickets, filters } = get();
    const { q, status, assigneeId, sortField, sortDir } = filters;

    const filtered = tickets.filter((ticket) => {
      const searchMatch =
        !q ||
        ticket.title.toLowerCase().includes(q.toLowerCase()) ||
        ticket.body.toLowerCase().includes(q.toLowerCase());

      const statusMatch = status === "all" || ticket.status === status;
      const assigneeMatch =
        assigneeId === "all" ||
        String(ticket.assigneeId) === String(assigneeId);

      return searchMatch && statusMatch && assigneeMatch;
    });

    filtered.sort((a, b) => {
      let aValue, bValue;

      switch (sortField) {
        case "id":
          aValue = a.id;
          bValue = b.id;
          break;
        case "title":
          aValue = (a.title || "").toLowerCase();
          bValue = (b.title || "").toLowerCase();
          break;
        case "status":
          aValue = a.status || "open";
          bValue = b.status || "open";
          break;
        case "updatedAt":
        default:
          aValue = (a.updatedAtMs ?? new Date(a.updatedAt ?? 0).getTime()) || 0;
          bValue = (b.updatedAtMs ?? new Date(b.updatedAt ?? 0).getTime()) || 0;
          break;
      }

      if (sortDir === "asc") {
        return aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
      } else {
        return aValue < bValue ? 1 : aValue > bValue ? -1 : 0;
      }
    });

    return filtered;
  },
}));
