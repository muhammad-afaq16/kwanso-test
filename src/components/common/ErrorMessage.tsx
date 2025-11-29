import { Alert, Box, Button } from '@mui/material';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage = ({ message, onRetry }: ErrorMessageProps): JSX.Element => {
  return (
    <Box sx={{ p: 3 }}>
      <Alert 
        severity="error" 
        action={onRetry ? <Button color="inherit" size="small" onClick={onRetry}>Retry</Button> : undefined}
      >
        {message}
      </Alert>
    </Box>
  );
};

