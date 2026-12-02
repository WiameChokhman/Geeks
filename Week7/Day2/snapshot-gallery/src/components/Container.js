import React, { useContext, useEffect } from 'react';
import { PhotoContext } from '../context/PhotoContext';
import Gallery from './Gallery';
import Loader from './Loader';
import PaginationControls from './PaginationControls';

const Container = ({ searchTerm }) => {
  const {
    images,
    loading,
    error,
    apiSource,
    perPage,
    setPerPage,
    page,
    setPage,
    totalResults,
    runSearch
  } = useContext(PhotoContext);

  useEffect(() => {
    setPage(1);
  }, [searchTerm, setPage]);

  useEffect(() => {
    runSearch(searchTerm, page, perPage);
  }, [searchTerm, page, perPage, runSearch]);

  const handlePerPageChange = (newSize) => {
    setPerPage(newSize);
    setPage(1);
  };

  return (
    <main className="photo-container">
      <div className="api-badge">
        Source active : <strong>{apiSource}</strong>
      </div>

      <PaginationControls
        perPage={perPage}
        onPerPageChange={handlePerPageChange}
        page={page}
        onPageChange={setPage}
        totalResults={totalResults}
      />

      {loading ? (
        <Loader />
      ) : error ? (
        <div className="status-box">
          <h3>Erreur</h3>
          <p>{error}</p>
        </div>
      ) : (
        <Gallery data={images} />
      )}
    </main>
  );
};

export default Container;
