import { useQuery } from '@tanstack/react-query';
import { fetchComments } from '../../api/tickets.js';
import { generateNotesForTicket } from '../../lib/ticket-generator.js';
import { QUERY_KEYS } from '../../lib/query-keys.js';

const useNotesQuery = ({ ticketId }) => {
  return useQuery({
    queryKey: QUERY_KEYS.NOTES(ticketId),
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 800));

      if (ticketId > 100) {
        return generateNotesForTicket(ticketId);
      }
      const apiNotes = await fetchComments(ticketId);
      if (!apiNotes || apiNotes.length === 0) {
        return generateNotesForTicket(ticketId);
      }
      return apiNotes;
    },
    enabled: !!ticketId,
    staleTime: 5 * 60 * 1000,
  });
};

export default useNotesQuery;
