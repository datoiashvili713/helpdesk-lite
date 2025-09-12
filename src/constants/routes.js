// Route constants for the helpdesk application
export const ROUTES = {
  // Main routes
  HOME: '/',
  TICKETS: '/tickets',
  TICKET_DETAILS: '/ticket/:id',
  TICKET_CREATE: '/tickets/create',
  TICKET_EDIT: '/ticket/:id/edit',
  
  // Settings routes
  SETTINGS: '/settings',
  USERS: '/users',
  USER_DETAILS: '/users/:id',
  
  // Reports routes
  REPORTS: '/reports',
  ANALYTICS: '/analytics',
};

// Dynamic route helpers
export const getTicketDetailsRoute = (id) => `/ticket/${id}`;
export const getTicketEditRoute = (id) => `/ticket/${id}/edit`;
export const getUserDetailsRoute = (id) => `/users/${id}`;
