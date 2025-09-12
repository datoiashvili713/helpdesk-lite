import { useQuery } from '@tanstack/react-query';
import { fetchUsers } from '../../api/tickets.js';
import { QUERY_KEYS } from '../../lib/query-keys.js';

const useUsersQuery = () => {
  return useQuery({
    queryKey: QUERY_KEYS.USERS,
    queryFn: fetchUsers,
    staleTime: 60000,
  });
};

export default useUsersQuery;
