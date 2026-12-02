import React, { useState } from 'react';

const SearchForm = ({ handleSubmit }) => {
  const [searchEntry, setSearchEntry] = useState('');

  const updateSearchInput = (e) => {
    setSearchEntry(e.target.value);
  };

  const onFormSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchEntry.trim();
    if (!trimmed) return;
    handleSubmit(trimmed);
    setSearchEntry('');
  };

  return (
    <form className="search-form" onSubmit={onFormSubmit}>
      <input
        type="text"
        name="search"
        className="search-input"
        placeholder="Search..."
        value={searchEntry}
        onChange={updateSearchInput}
        aria-label="Search photos"
      />
      <button
        type="submit"
        className="search-button"
        disabled={!searchEntry.trim()}
        aria-label="Submit search"
      >
        <svg height="22" width="22" viewBox="0 0 32 32" fill="#ffffff">
          <path d="M19.427 21.427a8.5 8.5 0 1 1 2-2l5.585 5.585c.55.55.546 1.43 0 1.976l-.024.024a1.399 1.399 0 0 1-1.976 0l-5.585-5.585zM14.5 21a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z" />
        </svg>
      </button>
    </form>
  );
};

export default SearchForm;
