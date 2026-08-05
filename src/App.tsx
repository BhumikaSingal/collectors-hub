import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import NavBar from './components/layout/NavBar';
import { CollectionsProvider } from './context/CollectionsContext';

import HomePage from './routes/HomePage';
import MarketplacePage from './routes/MarketplacePage';
import MarketplaceDetail from './routes/MarketplaceDetail';
import CommunityPage from './routes/CommunityPage';
import CollectionPage from './routes/CollectionPage';
import NotFoundPage from './routes/NotFoundPage';
import { UIProvider } from './context/UIContext';
import './App.css';

const theme = createTheme({
  palette: {
    mode: 'light',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <UIProvider>
        <CollectionsProvider>
          <BrowserRouter>
            <NavBar />
            <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/marketplace" element={<MarketplacePage />} />
            <Route path="/marketplace/:id" element={<MarketplaceDetail />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/collection" element={<CollectionPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          </BrowserRouter>
        </CollectionsProvider>
      </UIProvider>
    </ThemeProvider>
  );
}

export default App;
