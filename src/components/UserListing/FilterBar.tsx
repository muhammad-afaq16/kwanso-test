import { ToggleButton, ToggleButtonGroup, Box, Typography } from '@mui/material';
import { memo } from 'react';
import { GenderFilter } from '../../types/user';
import { GENDER_OPTIONS } from '../../utils/constants';

interface FilterBarProps {
  value: GenderFilter;
  onChange: (value: GenderFilter) => void;
}

export const FilterBar = memo(({ value, onChange }: FilterBarProps): JSX.Element => {
  const handleChange = (_: React.MouseEvent<HTMLElement>, newValue: GenderFilter | null) => {
    const finalValue = newValue ?? 'all';
    if (finalValue !== value) {
      onChange(finalValue);
    }
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        Filter by Gender:
      </Typography>
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={handleChange}
        aria-label="gender filter"
        size="medium"
      >
        {GENDER_OPTIONS.map((option) => (
          <ToggleButton key={option.value} value={option.value} aria-label={option.label}>
            {option.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>
  );
});

FilterBar.displayName = 'FilterBar';

