import React, { Component } from 'react';
import ErrorBoundary from './ErrorBoundary';
import Modal from './Modal';

class ErrorTrigger extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  occurError = () => {
    this.setState({ hasError: true });
  };

  render() {
    if (this.state.hasError) {
      throw new Error('Something went wrong!');
    }

    return <button onClick={this.occurError}>Occur an error</button>;
  }
}

class App extends Component {
  render() {
    return (
      <div style={{ padding: '10px' }}>
        <ErrorBoundary>
          <ErrorTrigger />
        </ErrorBoundary>
      </div>
    );
  }
}

export default App;