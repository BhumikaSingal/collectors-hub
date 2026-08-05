import React from 'react';
import { Container, Typography, Box, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h3" gutterBottom>
        Welcome to Collector's Hub
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        Discover collectibles, follow the community, and manage your personal collection.
      </Typography>
      <Box>
        <Button variant="contained" component={RouterLink} to="/marketplace" sx={{ mr: 2 }}>
          Browse Marketplace
        </Button>
        <Button variant="outlined" component={RouterLink} to="/community">
          Community Feed
        </Button>
      </Box>
    </Container>
  );
};

export default HomePage;
