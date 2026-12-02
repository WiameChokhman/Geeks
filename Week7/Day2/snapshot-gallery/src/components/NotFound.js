import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="status-box">
      <h3>404 - Page Not Found</h3>
      <p>
        The page you are looking for does not exist.{' '}
        <Link to="/mountain" style={{ color: '#051c33', fontWeight: 'bold' }}>
          Return to Mountain gallery
        </Link>
        .
      </p>
    </div>
  );
};

export default NotFound;
