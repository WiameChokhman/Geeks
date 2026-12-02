import React from 'react';
import Container from './Container';

const Item = ({ searchTerm }) => {
  return (
    <section>
      <h2 className="gallery-heading">{searchTerm} Pictures</h2>
      <Container searchTerm={searchTerm} />
    </section>
  );
};

export default Item;
