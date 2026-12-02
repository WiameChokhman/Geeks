import React from 'react';

const Image = ({ url, alt, photographer, sourceUrl }) => {
  return (
    <div className="photo-card">
      <img src={url} alt={alt || 'Snapshot gallery item'} loading="lazy" />
      <div className="photo-overlay">
        <span>{alt || 'Untitled Photo'}</span>
        {photographer && (
          <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
            By {photographer}
          </a>
        )}
      </div>
    </div>
  );
};

export default Image;
