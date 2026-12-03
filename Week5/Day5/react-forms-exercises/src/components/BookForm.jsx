import { useState } from 'react';

export default function BookForm() {
  const [formData, setFormData] = useState({
    Title: '',
    Author: '',
    Genre: '',
    YearReleased: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setIsSubmitted(true);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>New Book</h1>
      {isSubmitted && <p>data sent</p>}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>
            Title{' '}
            <input
              type="text"
              name="Title"
              value={formData.Title}
              onChange={handleChange}
              required
            />
          </label>
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>
            Author{' '}
            <input
              type="text"
              name="Author"
              value={formData.Author}
              onChange={handleChange}
              required
            />
          </label>
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>
            Genre{' '}
            <input
              type="text"
              name="Genre"
              value={formData.Genre}
              onChange={handleChange}
              required
            />
          </label>
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>
            Year Published{' '}
            <input
              type="text"
              name="YearReleased"
              value={formData.YearReleased}
              onChange={handleChange}
              required
            />
          </label>
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}