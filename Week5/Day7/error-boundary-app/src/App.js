import React from 'react';
import ColumnLeft from './columns/ColumnLeft';
import ColumnRight from './columns/ColumnRight';
import ErrorBoundary from './ErrorBoundary';

function App() {
  return (
    <div>
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">Error boundaries in react</span>
        </div>
      </nav>

      <div className="container-fluid">
        <div className="row">
          <div className="col-md-3 border-end">
            <ColumnLeft />
          </div>
          <div className="col-md-9">
            <ErrorBoundary>
              <ColumnRight />
            </ErrorBoundary>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;