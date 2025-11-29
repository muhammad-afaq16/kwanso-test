import { useState, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container, Grid, Typography, Box } from '@mui/material';
import { User } from '../../types/user';
import { GenderFilter } from '../../types/user';
import { useUsers } from '../../hooks/useUsers';
import { useDebounce } from '../../hooks/useDebounce';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { ErrorMessage } from '../common/ErrorMessage';
import { UserCard } from './UserCard';
import { SearchBar } from './SearchBar';
import { FilterBar } from './FilterBar';
import { PaginationControls } from './PaginationControls';
import { RESULTS_PER_PAGE } from '../../utils/constants';

const filterUsers = (users: User[], searchQuery: string): User[] => {
  if (!searchQuery.trim()) {
    return users;
  }

  const query = searchQuery.toLowerCase();
  return users.filter((user) => {
    const fullName = `${user.name.title} ${user.name.first} ${user.name.last}`.toLowerCase();
    const email = user.email.toLowerCase();
    const city = user.location.city.toLowerCase();
    const state = user.location.state.toLowerCase();
    const country = user.location.country.toLowerCase();

    return (
      fullName.includes(query) ||
      email.includes(query) ||
      city.includes(query) ||
      state.includes(query) ||
      country.includes(query)
    );
  });
};

export const UserListing = (): JSX.Element => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState<string>(searchParams.get('search') || '');
  
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  
  const genderParamFromUrl = searchParams.get('gender');

  const genderFilter: GenderFilter = useMemo(() => {
    if (genderParamFromUrl === 'male' || genderParamFromUrl === 'female') {
      return genderParamFromUrl;
    }
    return 'all';
  }, [genderParamFromUrl]);

  const currentPage = parseInt(searchParams.get('page') || '1', 10);

  const genderParam: 'male' | 'female' | undefined = genderFilter === 'all' ? undefined : genderFilter;

  const fetchParams = useMemo(() => ({
    page: currentPage,
    gender: genderParam,
  }), [currentPage, genderParam]);

  const { users, loading, error, refetch } = useUsers(fetchParams);

  const filteredUsers = useMemo(() => {
    return filterUsers(users, debouncedSearchQuery);
  }, [users, debouncedSearchQuery]);

  const hasSearchQuery = debouncedSearchQuery.trim().length > 0;
  
  const totalPages = useMemo(() => {
    if (hasSearchQuery) {
      return Math.max(1, Math.ceil(filteredUsers.length / RESULTS_PER_PAGE));
    } else {
      return Math.max(currentPage, users.length >= RESULTS_PER_PAGE ? currentPage + 1 : currentPage);
    }
  }, [filteredUsers.length, hasSearchQuery, users.length, currentPage]);

  const paginatedUsers = useMemo(() => {
    if (hasSearchQuery) {
      const startIndex = (currentPage - 1) * RESULTS_PER_PAGE;
      const endIndex = startIndex + RESULTS_PER_PAGE;
      return filteredUsers.slice(startIndex, endIndex);
    } else {
      return filteredUsers;
    }
  }, [filteredUsers, currentPage, hasSearchQuery]);

  const handleGenderFilterChange = useCallback((gender: GenderFilter) => {
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      if (gender !== 'all') {
        newParams.set('gender', gender);
      } else {
        newParams.delete('gender');
      }
      newParams.set('page', '1');
      if (searchQuery.trim()) {
        newParams.set('search', searchQuery);
      } else {
        newParams.delete('search');
      }
      return newParams;
    });
  }, [setSearchParams, searchQuery]);

  const handlePageChange = useCallback((page: number) => {
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      newParams.set('page', page.toString());
      const currentGender = prev.get('gender');
      if (currentGender === 'male' || currentGender === 'female') {
        newParams.set('gender', currentGender);
      } else {
        newParams.delete('gender');
      }
      if (debouncedSearchQuery) {
        newParams.set('search', debouncedSearchQuery);
      }
      return newParams;
    });
  }, [setSearchParams, debouncedSearchQuery]);

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      if (value.trim()) {
        newParams.set('search', value);
      } else {
        newParams.delete('search');
      }
      newParams.set('page', '1');
      if (genderFilter !== 'all') {
        newParams.set('gender', genderFilter);
      }
      return newParams;
    });
  }, [setSearchParams, genderFilter]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={refetch} />;
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        User Directory
      </Typography>
      
      <SearchBar value={searchQuery} onChange={handleSearchChange} />
      <FilterBar value={genderFilter} onChange={handleGenderFilterChange} />

      {filteredUsers.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="h6" color="text.secondary">
            No users found matching your criteria.
          </Typography>
        </Box>
      ) : (
        <>
          <Grid container spacing={3}>
            {paginatedUsers.map((user) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={user.login.uuid}>
                <UserCard user={user} />
              </Grid>
            ))}
          </Grid>
          
          {filteredUsers.length > 0 && (
            <PaginationControls
              page={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </Container>
  );
};

