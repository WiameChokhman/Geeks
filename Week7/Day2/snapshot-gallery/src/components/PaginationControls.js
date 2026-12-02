import React from 'react';

const PAGE_SIZE_OPTIONS = [12, 20, 30, 40];

const PaginationControls = ({ perPage, onPerPageChange, page, onPageChange, totalResults }) => {
  const totalPages = Math.max(1, Math.ceil(totalResults / perPage));

  return (
    <div className="controls-bar">
      <div className="per-page-group">
        <span>Images per page:</span>
        {PAGE_SIZE_OPTIONS.map((size) => (
          <button
            key={size}
            type="button"
            className={`ctrl-btn ${perPage === size ? 'active' : ''}`}
            onClick={() => onPerPageChange(size)}
          >
            {size}
          </button>
        ))}
      </div>

      <div className="page-nav-group">
        <button
          type="button"
          className="ctrl-btn"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          &laquo; Prev
        </button>
        <span className="page-indicator">
          Page {page} of {totalPages}
        </span>
        <button
          type="button"
          className="ctrl-btn"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next &raquo;
        </button>
      </div>
    </div>
  );
};

export default PaginationControls;
