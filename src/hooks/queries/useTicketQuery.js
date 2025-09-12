import { useQuery } from '@tanstack/react-query';
import { fetchTicket } from '../../api/tickets.js';
import { QUERY_KEYS } from '../../lib/query-keys.js';

const useTicketQuery = ({ ticketId }) => {
  return useQuery({
    queryKey: QUERY_KEYS.TICKET(ticketId),
    queryFn: () => fetchTicket(ticketId),
    enabled: !!ticketId,
    staleTime: 5 * 60 * 1000,
    retry: (failureCount, error) => {
      if (error?.message?.includes("404")) return false;
      return failureCount < 3;
    },
  });
};

export default useTicketQuery;
