import React from 'react';
import { AppBar, Toolbar, Typography, IconButton, Box, Button } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Link as RouterLink } from 'react-router-dom';

const NavBar: React.FC = () => {
  return (
    <AppBar position="sticky">
      <Toolbar>
        <IconButton edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }}>
          <MenuIcon />
        </IconButton>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Collector's Hub
        </Typography>
        <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
          <Button color="inherit" component={RouterLink} to="/marketplace">
            Marketplace
          </Button>
          <Button color="inherit" component={RouterLink} to="/community">
            Community
          </Button>
          <Button color="inherit" component={RouterLink} to="/collection">
            My Collection
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
