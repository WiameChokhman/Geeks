import React, { Component } from 'react';
import './App.css';

class App extends Component {
  state = {
    response: '',
    post: '',
    responseToPost: '',
  };

  // Part I: Fetch message on mount using async/await
  async componentDidMount() {
    try {
      const response = await fetch('/api/hello');
      const body = await response.json();

      if (response.status !== 200) {
        throw Error(body.message);
      }

      this.setState({ response: body.express });
    } catch (err) {
      console.error(err);
    }
  }

  // Part II: Handle form submission with async/await
  handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch('/api/world', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ post: this.state.post }),
    });

    const body = await response.text();
    this.setState({ responseToPost: body });
  };

  render() {
    return (
      <div className="App" style={{ textAlign: 'center', marginTop: '40px' }}>
        <header>
          <h2>{this.state.response}</h2>
        </header>

        <form onSubmit={this.handleSubmit}>
          <p>
            <strong>Post to Server:</strong>
          </p>
          <input
            type="text"
            value={this.state.post}
            onChange={(e) => this.setState({ post: e.target.value })}
          />
          <button type="submit">Submit</button>
        </form>

        <p>{this.state.responseToPost}</p>
      </div>
    );
  }
}

export default App;