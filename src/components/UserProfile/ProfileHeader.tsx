import { Box, Avatar, Typography } from '@mui/material';
import { User } from '../../types/user';

interface ProfileHeaderProps {
  user: User;
}

const getCountryFlag = (countryCode: string): string => {
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
};

export const ProfileHeader = ({ user }: ProfileHeaderProps): JSX.Element => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 4, gap: 3 }}>
      <Avatar
        src={user.picture.large}
        alt={`${user.name.first} ${user.name.last}`}
        sx={{ width: 120, height: 120 }}
      />
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Typography variant="h4" component="h1">
            {user.name.title} {user.name.first} {user.name.last}
          </Typography>
          <Typography variant="h5" component="span">
            {getCountryFlag(user.nat)}
          </Typography>
        </Box>
        <Typography variant="body1" color="text.secondary">
          {user.email}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {user.phone} | {user.cell}
        </Typography>
      </Box>
    </Box>
  );
};

