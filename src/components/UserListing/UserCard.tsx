import { Card, CardContent, CardMedia, Typography, Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { memo } from 'react';
import { User } from '../../types/user';

interface UserCardProps {
  user: User;
}

export const UserCard = memo(({ user }: UserCardProps): JSX.Element => {
  const navigate = useNavigate();

  const handleViewProfile = (): void => {
    navigate(`/user/${user.login.uuid}`);
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
        },
      }}
    >
      <CardMedia
        component="img"
        height="200"
        image={user.picture.large}
        alt={`${user.name.first} ${user.name.last}`}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography gutterBottom variant="h6" component="h2">
          {user.name.title} {user.name.first} {user.name.last}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {user.email}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {user.location.city}, {user.location.state}
        </Typography>
        <Box sx={{ mt: 'auto', pt: 2 }}>
          <Button
            variant="contained"
            fullWidth
            onClick={handleViewProfile}
          >
            View Profile
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
});

UserCard.displayName = 'UserCard';

