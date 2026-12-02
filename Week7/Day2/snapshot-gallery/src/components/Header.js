import React from 'react';
import SearchForm from './SearchForm';
import Navigation from './Navigation';

const Header = ({ handleSubmit }) => {
  return (
    <header className="header">
      <h1 className="main-title">SnapShot</h1>
      <SearchForm handleSubmit={handleSubmit} />
      <Navigation />
    </header>
  );
};

export default Header;
