import { Box, CircularProgress } from '@mui/material';

export const LoadingSpinner = (): JSX.Element => {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="400px"
    >
      <CircularProgress />
    </Box>
  );
};

