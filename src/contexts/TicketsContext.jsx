import React, { createContext, useContext, useReducer } from 'react';

const TicketsContext = createContext();

// Action types
export const TICKETS_ACTIONS = {
  SET_TICKETS: 'SET_TICKETS',
  ADD_TICKET: 'ADD_TICKET',
  UPDATE_TICKET: 'UPDATE_TICKET',
  DELETE_TICKET: 'DELETE_TICKET',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_FILTERS: 'SET_FILTERS',
  CLEAR_ERROR: 'CLEAR_ERROR',
};

// Initial state
const initialState = {
  tickets: [],
  loading: false,
  error: null,
  filters: {
    q: '',
    status: 'all',
    assigneeId: 'all',
    sortField: 'updatedAt',
    sortDir: 'desc',
  },
  selectedTicketId: null,
};

// Reducer
function ticketsReducer(state, action) {
  switch (action.type) {
    case TICKETS_ACTIONS.SET_TICKETS:
      return {
        ...state,
        tickets: action.payload,
        loading: false,
        error: null,
      };

    case TICKETS_ACTIONS.ADD_TICKET:
      return {
        ...state,
        tickets: [action.payload, ...state.tickets],
      };

    case TICKETS_ACTIONS.UPDATE_TICKET:
      return {
        ...state,
        tickets: state.tickets.map(ticket =>
          ticket.id === action.payload.id
            ? { ...ticket, ...action.payload.updates }
            : ticket
        ),
      };

    case TICKETS_ACTIONS.DELETE_TICKET:
      return {
        ...state,
        tickets: state.tickets.filter(ticket => ticket.id !== action.payload),
      };

    case TICKETS_ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case TICKETS_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    case TICKETS_ACTIONS.SET_FILTERS:
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };

    case TICKETS_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };

    default:
      return state;
  }
}

// Provider component
export function TicketsProvider({ children }) {
  const [state, dispatch] = useReducer(ticketsReducer, initialState);

  const value = {
    state,
    dispatch,
    // Helper functions
    setTickets: (tickets) => dispatch({ type: TICKETS_ACTIONS.SET_TICKETS, payload: tickets }),
    addTicket: (ticket) => dispatch({ type: TICKETS_ACTIONS.ADD_TICKET, payload: ticket }),
    updateTicket: (id, updates) => dispatch({ 
      type: TICKETS_ACTIONS.UPDATE_TICKET, 
      payload: { id, updates } 
    }),
    deleteTicket: (id) => dispatch({ type: TICKETS_ACTIONS.DELETE_TICKET, payload: id }),
    setLoading: (loading) => dispatch({ type: TICKETS_ACTIONS.SET_LOADING, payload: loading }),
    setError: (error) => dispatch({ type: TICKETS_ACTIONS.SET_ERROR, payload: error }),
    setFilters: (filters) => dispatch({ type: TICKETS_ACTIONS.SET_FILTERS, payload: filters }),
    clearError: () => dispatch({ type: TICKETS_ACTIONS.CLEAR_ERROR }),
  };

  return (
    <TicketsContext.Provider value={value}>
      {children}
    </TicketsContext.Provider>
  );
}

// Custom hook to use tickets context
export function useTicketsContext() {
  const context = useContext(TicketsContext);
  if (!context) {
    throw new Error('useTicketsContext must be used within a TicketsProvider');
  }
  return context;
}
