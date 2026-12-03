import React, { Component } from 'react';
import Modal from './Modal';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      errorInfo: null
    };
  }

  occurError = () => {
    this.setState({ hasError: true });
  };

  componentDidCatch(error, errorInfo) {
    this.setState({
      hasError: true,
      errorInfo: errorInfo
    });
  }

  closeModal = () => {
    this.setState({
      hasError: false,
      errorInfo: null
    });
  };

  render() {
    if (this.state.hasError && this.state.errorInfo) {
      return (
        <Modal
          message={this.state.errorInfo.componentStack}
          onClose={this.closeModal}
        />
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;