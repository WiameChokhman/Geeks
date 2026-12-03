import React, { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  // Met à jour l'état pour afficher l'UI de repli au prochain rendu
  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error: error,
    };
  }

  // Enregistre les détails de l'erreur (notamment la stack des composants)
  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    this.setState({
      error: error,
      errorInfo: errorInfo,
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="card my-5">
          <div className="card-header">
            <p className="mb-0">
              An error has occurred in this component.{' '}
              <span
                style={{ cursor: 'pointer', color: '#0077FF' }}
                onClick={() => window.location.reload()}
              >
                Reload this page
              </span>
            </p>
          </div>
          <div className="card-body">
            <details className="error-details">
              <summary>Click for error details</summary>
              <p className="mt-2 text-danger">
                {this.state.error && this.state.error.toString()}
              </p>
              <pre style={{ whiteSpace: 'pre-wrap' }}>
                {this.state.errorInfo && this.state.errorInfo.componentStack}
              </pre>
            </details>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;