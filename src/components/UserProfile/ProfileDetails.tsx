import { Grid, Paper, Typography, Box } from '@mui/material';
import { User } from '../../types/user';

interface ProfileDetailsProps {
  user: User;
}

export const ProfileDetails = ({ user }: ProfileDetailsProps): JSX.Element => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Personal Information
          </Typography>
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Gender
            </Typography>
            <Typography variant="body1" sx={{ mb: 2, textTransform: 'capitalize' }}>
              {user.gender}
            </Typography>
            
            <Typography variant="body2" color="text.secondary">
              Date of Birth
            </Typography>
            <Typography variant="body1" sx={{ mb: 2 }}>
              {new Date(user.dob.date).toLocaleDateString()} (Age: {user.dob.age})
            </Typography>
            
            <Typography variant="body2" color="text.secondary">
              Nationality
            </Typography>
            <Typography variant="body1" sx={{ mb: 2 }}>
              {user.nat}
            </Typography>
            
            <Typography variant="body2" color="text.secondary">
              Registered
            </Typography>
            <Typography variant="body1">
              {new Date(user.registered.date).toLocaleDateString()} ({user.registered.age} years ago)
            </Typography>
          </Box>
        </Paper>
      </Grid>

      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Address
          </Typography>
          <Box sx={{ mt: 2 }}>
            <Typography variant="body1" sx={{ mb: 1 }}>
              {user.location.street.number} {user.location.street.name}
            </Typography>
            <Typography variant="body1" sx={{ mb: 1 }}>
              {user.location.city}, {user.location.state}
            </Typography>
            <Typography variant="body1" sx={{ mb: 1 }}>
              {user.location.country} {user.location.postcode}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              Timezone: {user.location.timezone.offset} ({user.location.timezone.description})
            </Typography>
          </Box>
        </Paper>
      </Grid>

      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Login Information
          </Typography>
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Username
            </Typography>
            <Typography variant="body1" sx={{ mb: 2 }}>
              {user.login.username}
            </Typography>
            
            <Typography variant="body2" color="text.secondary">
              UUID
            </Typography>
            <Typography variant="body1" sx={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>
              {user.login.uuid}
            </Typography>
          </Box>
        </Paper>
      </Grid>

      {user.id.value && (
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Identification
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" color="text.secondary">
                {user.id.name}
              </Typography>
              <Typography variant="body1">
                {user.id.value}
              </Typography>
            </Box>
          </Paper>
        </Grid>
      )}
    </Grid>
  );
};

