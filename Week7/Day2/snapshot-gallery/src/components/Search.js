import React from 'react';
import { useParams } from 'react-router-dom';
import Container from './Container';

const Search = () => {
  const { searchInput } = useParams();

  return (
    <section>
      <h2 className="gallery-heading">{searchInput} Pictures</h2>
      <Container searchTerm={searchInput} />
    </section>
  );
};

export default Search;
