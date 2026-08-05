import React, { useMemo, useState } from 'react';
import { Container, Typography, Card, CardContent, CardMedia, CardActions, Button, Box, Stack } from '@mui/material';
import items from '../data/items.json';
import type { Item } from '../types';
import { useCollections } from '../context/CollectionsContext';
import SearchBar from '../components/marketplace/SearchBar';
import FiltersBar from '../components/marketplace/FiltersBar';
import useDebouncedValue from '../hooks/useDebouncedValue';
import { Link as RouterLink, useSearchParams, useNavigate } from 'react-router-dom';
import { useUI } from '../context/UIContext';

const ListingCard: React.FC<{ item: Item }> = ({ item }) => {
  const { addToCollection } = useCollections();
const { showMessage } = useUI();
const navigate = useNavigate();
const handleAdd = () => {
  const res = addToCollection('owned', item);
  if (!res.ok) {
    showMessage(res.message || 'Item already in collection', 'warning', 5000, {
      label: 'Open collection',
      onClick: () => navigate('/collection?tab=owned'),
    });
  } else {
    showMessage('Added to Owned', 'success');
  }
};
return (
  <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
    {item.images && item.images.length > 0 ? (
      <CardMedia component="img" height="160" image={item.images[0]} alt={item.title} />
    ) : (
      <CardMedia component="img" height="160" image="/assets/hero.png" alt="placeholder" />
    )}
    <CardContent sx={{ flexGrow: 1 }}>
      <Typography variant="h6">{item.title}</Typography>
      <Typography variant="body2" color="text.secondary">
        {item.category} • {item.condition}
      </Typography>
      <Typography variant="subtitle1">${item.price}</Typography>
    </CardContent>
    <CardActions>
      <Button size="small" component={RouterLink} to={`/marketplace/${item.id}`}>
        View
      </Button>
      <Button size="small" onClick={handleAdd}>Add to Collection</Button>
    </CardActions>
  </Card>
);
};

const MarketplacePage: React.FC = () => {
  const data: Item[] = items as Item[];
  const categories = useMemo(() => Array.from(new Set(data.map((d) => d.category))), [data]);

  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(() => searchParams.get('q') || '');
  const debouncedSearch = useDebouncedValue(search, 350);
  const [category, setCategory] = useState(() => searchParams.get('category') || '');
  const [condition, setCondition] = useState(() => searchParams.get('condition') || '');
  const [sort, setSort] = useState(() => searchParams.get('sort') || 'newest');

  // keep URL in sync
  React.useEffect(() => {
    const next = new URLSearchParams();
    if (search) next.set('q', search);
    if (category) next.set('category', category);
    if (condition) next.set('condition', condition);
    if (sort) next.set('sort', sort);
    setSearchParams(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, category, condition, sort]);

  const filtered = useMemo(() => {
    let list = data.slice();
    // search by title
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      list = list.filter((it) => it.title.toLowerCase().includes(q));
    }
    if (category) list = list.filter((it) => it.category === category);
    if (condition) list = list.filter((it) => it.condition === condition);
    if (sort === 'price-asc') list = list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list = list.sort((a, b) => b.price - a.price);
    else list = list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return list;
  }, [data, debouncedSearch, category, condition, sort]);

  return (
    <Container sx={{ py: 3 }}>
      <Typography variant="h4" gutterBottom>
        Marketplace
      </Typography>

      <Stack spacing={2} sx={{ mb: 2 }}>
        <SearchBar value={search} onChange={setSearch} />
        <FiltersBar
          category={category}
          condition={condition}
          sort={sort}
          onCategoryChange={setCategory}
          onConditionChange={setCondition}
          onSortChange={setSort}
          categories={categories}
        />
      </Stack>

      {filtered.length === 0 ? (
        <Typography>No results match your search or filters.</Typography>
      ) : (
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 2 }}>
          {filtered.map((it) => (
            <Box key={it.id}>
              <ListingCard item={it} />
            </Box>
          ))}
        </Box>
      )}
    </Container>
  );
};

export default MarketplacePage;
