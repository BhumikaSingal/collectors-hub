import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Card, CardMedia, CardContent, Button, Stack } from '@mui/material';
import items from '../data/items.json';
import type { Item } from '../types';
import { useCollections } from '../context/CollectionsContext';
import { useUI } from '../context/UIContext';

const MarketplaceDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const data: Item[] = items as Item[];
  const item = data.find((d) => d.id === id);
  const { addToCollection } = useCollections();

  if (!item) {
    return (
      <Container sx={{ py: 6 }}>
        <Typography variant="h5">Item not found</Typography>
        <Button onClick={() => navigate(-1)} sx={{ mt: 2 }}>
          Go back
        </Button>
      </Container>
    );
  }

  const { showMessage } = useUI();

  const handleAddOwned = () => {
    const res = addToCollection('owned', item);
    if (!res.ok) {
      showMessage(res.message || 'Already added', 'warning', 5000, {
        label: 'Open collection',
        onClick: () => navigate('/collection?tab=owned'),
      });
    } else showMessage('Added to Owned', 'success');
  };

  const handleAddWishlist = () => {
    const res = addToCollection('wishlist', item);
    if (!res.ok) {
      showMessage(res.message || 'Already added', 'warning', 5000, {
        label: 'Open collection',
        onClick: () => navigate('/collection?tab=wishlist'),
      });
    } else showMessage('Added to Wishlist', 'success');
  };

  return (
    <Container sx={{ py: 3 }}>
      <Card>
        {item.images && item.images.length > 0 ? (
          <CardMedia component="img" height="360" image={item.images[0]} alt={item.title} />
        ) : (
          <CardMedia component="img" height="360" image="/assets/hero.png" alt="placeholder" />
        )}
        <CardContent>
          <Stack spacing={2}>
            <Typography variant="h4">{item.title}</Typography>
            <Typography variant="subtitle1">{item.category} • {item.condition}</Typography>
            <Typography variant="h6">${item.price}</Typography>
            <Typography variant="body2">Seller: {item.seller?.name || 'Unknown'}</Typography>
            <Typography variant="body2">Location: {item.location || 'Unknown'}</Typography>
            <Typography variant="body1">{item.description}</Typography>
            <Stack direction="row" spacing={2}>
              <Button variant="contained" onClick={handleAddOwned}>Add to Owned</Button>
              <Button variant="outlined" onClick={handleAddWishlist}>Add to Wishlist</Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
};

export default MarketplaceDetail;
