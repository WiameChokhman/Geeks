import React, { Component } from 'react';
import './Modal.css';

class Modal extends Component {
  render() {
    const { message, onClose } = this.props;

    return (
      <div className="modal-background">
        <div className="modal-body">
          <p>Error: Something went wrong!</p>
          <details open>
            <summary>Details</summary>
            <pre>{message}</pre>
          </details>
          <p>Please try it again</p>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    );
  }
}

export default Modal;