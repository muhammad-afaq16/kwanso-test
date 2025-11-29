import { useEffect, useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { Container, Button } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { User } from '../../types/user';
import { fetchUsers } from '../../utils/api';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { ErrorMessage } from '../common/ErrorMessage';
import { ProfileHeader } from './ProfileHeader';
import { ProfileDetails } from './ProfileDetails';

export const UserProfile = (): JSX.Element => {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUser = async (): Promise<void> => {
      if (!userId) {
        setError('User ID is required');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const data = await fetchUsers({ results: 5000 });
        const foundUser = data.results.find((u) => u.login.uuid === userId);

        if (!foundUser) {
          setError('User not found');
        } else {
          setUser(foundUser);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred while fetching user');
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [userId]);

  const handleBack = (): void => {
    const gender = searchParams.get('gender') || '';
    const page = searchParams.get('page') || '1';
    const search = searchParams.get('search') || '';
    
    const params = new URLSearchParams();
    if (gender) params.set('gender', gender);
    if (page !== '1') params.set('page', page);
    if (search) params.set('search', search);
    
    navigate(`/users?${params.toString()}`);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error || !user) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <ErrorMessage message={error || 'User not found'} />
        <Button startIcon={<ArrowBack />} onClick={handleBack} sx={{ mt: 2 }}>
          Back to Users
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Button
        startIcon={<ArrowBack />}
        onClick={handleBack}
        sx={{ mb: 3 }}
      >
        Back to Users
      </Button>

      <ProfileHeader user={user} />
      <ProfileDetails user={user} />

    </Container>
  );
};

