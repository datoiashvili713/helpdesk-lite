import { useQuery } from '@tanstack/react-query';
import { fetchTickets } from '../../api/tickets.js';
import { QUERY_KEYS } from '../../lib/query-keys.js';
import { retryStrategies } from '../../lib/retry-strategies.js';

const useTicketsQuery = () => {
  return useQuery({
    queryKey: QUERY_KEYS.TICKETS,
    queryFn: fetchTickets,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    retry: retryStrategies.retryOnNetworkError,
    retryDelay: retryStrategies.exponentialBackoff,
    meta: {
      errorMessage: "Failed to load tickets",
    },
  });
};

export default useTicketsQuery;
