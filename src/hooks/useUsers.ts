import { useState, useEffect, useRef } from 'react';
import { User } from '../types/user';
import { fetchUsers, FetchUsersParams } from '../utils/api';

interface UseUsersReturn {
  users: User[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useUsers = (params: FetchUsersParams = {}): UseUsersReturn => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const paramsRef = useRef(params);

  paramsRef.current = params;

  const paramsKey = JSON.stringify({
    page: params.page ?? 1,
    gender: params.gender ?? null,
  });

  const loadUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUsers(paramsRef.current);
      setUsers(data.results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while fetching users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, [paramsKey]);

  return {
    users,
    loading,
    error,
    refetch: loadUsers,
  };
};

