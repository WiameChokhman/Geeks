import React from 'react';
import Image from './Image';
import NoImages from './NoImages';

const Gallery = ({ data }) => {
  if (!data || data.length === 0) {
    return <NoImages />;
  }

  return (
    <div className="photo-grid">
      {data.map((photo) => (
        <Image
          key={photo.id}
          url={photo.url}
          alt={photo.alt}
          photographer={photo.photographer}
          sourceUrl={photo.sourceUrl}
        />
      ))}
    </div>
  );
};

export default Gallery;
