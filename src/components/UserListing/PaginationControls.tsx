import { Pagination, Box } from '@mui/material';
import { memo } from 'react';

interface PaginationControlsProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const PaginationControls = memo(({ page, totalPages, onPageChange }: PaginationControlsProps): JSX.Element => {
  return (
    <Box display="flex" justifyContent="center" sx={{ mt: 4, mb: 2 }}>
      <Pagination
        count={totalPages}
        page={page}
        onChange={(_, value) => onPageChange(value)}
        color="primary"
        showFirstButton
        showLastButton
      />
    </Box>
  );
});

PaginationControls.displayName = 'PaginationControls';

