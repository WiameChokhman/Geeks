/**
 * NOTE : Au lieu d'utiliser l'API Pexels (qui nécessite une clé API privée),
 * cette application utilise l'API publique et gratuite de Wikimedia Commons
 * (avec support optionnel de l'API Pixabay via .env).
 * Aucune authentification ni clé API n'est requise pour afficher les images.
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import PhotoContextProvider from './context/PhotoContext';
import Header from './components/Header';
import Item from './components/Item';
import Search from './components/Search';
import NotFound from './components/NotFound';

const AppRoutes = () => {
  const navigate = useNavigate();

  const handleSubmit = (searchInput) => {
    navigate(`/search/${encodeURIComponent(searchInput)}`);
  };

  return (
    <div className="container">
      <Header handleSubmit={handleSubmit} />
      <Routes>
        <Route path="/" element={<Navigate to="/mountain" replace />} />
        <Route path="/mountain" element={<Item searchTerm="Mountain" />} />
        <Route path="/beach" element={<Item searchTerm="Beaches" />} />
        <Route path="/bird" element={<Item searchTerm="Birds" />} />
        <Route path="/food" element={<Item searchTerm="Food" />} />
        <Route path="/search/:searchInput" element={<Search />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

function App() {
  return (
    <PhotoContextProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </PhotoContextProvider>
  );
}

export default App;
