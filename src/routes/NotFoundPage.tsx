import React from 'react';
import { Container, Typography } from '@mui/material';

const NotFoundPage: React.FC = () => (
  <Container sx={{ py: 6 }}>
    <Typography variant="h4">Page Not Found</Typography>
    <Typography variant="body1">The page you are looking for does not exist.</Typography>
  </Container>
);

export default NotFoundPage;
