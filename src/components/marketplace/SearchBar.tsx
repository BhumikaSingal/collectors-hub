import React from 'react';
import { Box, IconButton, InputBase } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';

interface Props {
  value: string;
  onChange: (v: string) => void;
}

const SearchBar: React.FC<Props> = ({ value, onChange }) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', border: 1, borderColor: 'divider', borderRadius: 1, px: 1 }}>
      <SearchIcon color="action" sx={{ mr: 1 }} />
      <InputBase
        sx={{ flex: 1 }}
        placeholder="Search by title"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        inputProps={{ 'aria-label': 'search' }}
      />
      <IconButton size="small" onClick={() => onChange('')} aria-label="clear">
        <ClearIcon fontSize="small" />
      </IconButton>
    </Box>
  );
};

export default SearchBar;
