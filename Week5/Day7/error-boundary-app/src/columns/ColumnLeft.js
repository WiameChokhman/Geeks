import React, { useState } from 'react';

function ColumnLeft() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const getImages = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://picsum.photos/v2/list?page=2&limit=2');
      const data = await response.json();
      setImages(data);
    } catch (err) {
      console.error('Erreur lors du chargement des images :', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Left column</h2>
      <button className="btn btn-primary my-3" onClick={getImages} disabled={loading}>
        {loading ? 'Loading...' : 'Get images'}
      </button>

      <div>
        {images.map((img) => (
          <div key={img.id} className="mb-3">
            <img
              src={`https://picsum.photos/id/${img.id}/300/200`}
              alt={img.author}
              className="img-fluid rounded shadow-sm"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ColumnLeft;