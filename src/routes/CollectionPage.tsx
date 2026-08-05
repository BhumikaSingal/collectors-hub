import React, { useEffect, useState } from 'react';
import type { CollectionName } from '../types';
import { Container, Typography, Card, CardContent, Button, Box, Tabs, Tab } from '@mui/material';
import { useCollections } from '../context/CollectionsContext';
import { useUI } from '../context/UIContext';
import { useSearchParams } from 'react-router-dom';

const CollectionPage: React.FC = () => {
  const { collections, removeFromCollection, moveItem, addToCollection } = useCollections();
  const { showMessage } = useUI();
  const [searchParams, setSearchParams] = useSearchParams();
  const initial = (searchParams.get('tab') as CollectionName) || 'owned';
  const [tab, setTab] = useState<string>(initial);

  useEffect(() => {
    const p = (searchParams.get('tab') as CollectionName) || 'owned';
    setTab(p);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const next = new URLSearchParams(searchParams);
    if (tab) next.set('tab', tab);
    setSearchParams(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const handleRemove = (collection: CollectionName, id: string) => {
    const removed = removeFromCollection(collection, id);
    if (!removed) {
      showMessage('Failed to remove item', 'error');
      return;
    }
    showMessage('Item removed', 'info', 5000, {
      label: 'Undo',
      onClick: () => {
        // re-add the removed item to the same collection
        addToCollection(collection, removed);
      },
    });
  };

  const handleMove = (from: CollectionName, to: CollectionName, id: string) => {
    // capture original item before moving
    const original = collections[from].find((i) => i.id === id);
    const res = moveItem(from, to, id);
    if (!res.ok) {
      showMessage(res.message || 'Could not move item', 'error');
      return;
    }
    showMessage('Moved item', 'success', 5000, {
      label: 'Undo',
      onClick: () => {
        // remove from destination and restore original item metadata
        removeFromCollection(to, id);
        if (original) addToCollection(from, original);
      },
    });
  };

  const renderGrid = (collectionName: 'owned' | 'wishlist' | 'selling') => {
    const list = collections[collectionName];
    if (!list || list.length === 0) return <Typography>No items in {collectionName}</Typography>;
    return (
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 2 }}>
        {list.map((it) => (
          <Box key={it.id}>
            <Card>
              <CardContent>
                <Typography variant="subtitle1">{it.title}</Typography>
                <Typography variant="body2">{it.category}</Typography>
                <Typography variant="body2">Added: {new Date(it.dateAdded).toLocaleString()}</Typography>
                {collectionName === 'owned' && (
                  <>
                    <Button onClick={() => handleRemove('owned', it.id)}>Remove</Button>
                    <Button onClick={() => handleMove('owned', 'selling', it.id)}>Move to Selling</Button>
                  </>
                )}
                {collectionName === 'wishlist' && <Button onClick={() => handleRemove('wishlist', it.id)}>Remove</Button>}
                {collectionName === 'selling' && <Button onClick={() => handleRemove('selling', it.id)}>Remove</Button>}
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>
    );
  };

  return (
    <Container sx={{ py: 3 }}>
      <Typography variant="h4" gutterBottom>
        My Collection
      </Typography>
      <Tabs value={tab} onChange={(_, v) => setTab(v)} aria-label="collection tabs" sx={{ mb: 2 }}>
        <Tab label="Owned" value="owned" />
        <Tab label="Wishlist" value="wishlist" />
        <Tab label="Selling" value="selling" />
      </Tabs>

      {tab === 'owned' && renderGrid('owned')}
      {tab === 'wishlist' && renderGrid('wishlist')}
      {tab === 'selling' && renderGrid('selling')}
    </Container>
  );
};

export default CollectionPage;
