export const QUERY_KEYS = {
  TICKETS: ["tickets"],
  TICKET: (id) => ["ticket", id],
  NOTES: (ticketId) => ["notes", ticketId],
  USERS: ["users"],
  TICKETS_FILTERED: (filters) => ["tickets", "filtered", filters],
};

export const CACHE_TIMES = {
  TICKETS: 5 * 60 * 1000,
  TICKET: 10 * 60 * 1000,
  NOTES: 5 * 60 * 1000,
  USERS: 60 * 60 * 1000,
};
