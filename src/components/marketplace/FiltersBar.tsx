import React from 'react';
import { Box, FormControl, InputLabel, Select, MenuItem } from '@mui/material';

interface Props {
  category: string;
  condition: string;
  sort: string;
  onCategoryChange: (v: string) => void;
  onConditionChange: (v: string) => void;
  onSortChange: (v: string) => void;
  categories: string[];
}

const FiltersBar: React.FC<Props> = ({ category, condition, sort, onCategoryChange, onConditionChange, onSortChange, categories }) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, alignItems: 'center' }}>
      <FormControl size="small" sx={{ minWidth: 140 }}>
        <InputLabel>Category</InputLabel>
        <Select value={category} label="Category" onChange={(e) => onCategoryChange(e.target.value as string)}>
          <MenuItem value="">All</MenuItem>
          {categories.map((c) => (
            <MenuItem value={c} key={c}>{c}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 140 }}>
        <InputLabel>Condition</InputLabel>
        <Select value={condition} label="Condition" onChange={(e) => onConditionChange(e.target.value as string)}>
          <MenuItem value="">All</MenuItem>
          <MenuItem value="New">New</MenuItem>
          <MenuItem value="Like New">Like New</MenuItem>
          <MenuItem value="Good">Good</MenuItem>
          <MenuItem value="Fair">Fair</MenuItem>
          <MenuItem value="Poor">Poor</MenuItem>
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 180 }}>
        <InputLabel>Sort</InputLabel>
        <Select value={sort} label="Sort" onChange={(e) => onSortChange(e.target.value as string)}>
          <MenuItem value="newest">Newest</MenuItem>
          <MenuItem value="price-asc">Price: Low to High</MenuItem>
          <MenuItem value="price-desc">Price: High to Low</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};

export default FiltersBar;
