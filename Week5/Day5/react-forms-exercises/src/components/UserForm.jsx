import { useState } from 'react';
import './UserForm.css';

export default function UserForm() {
  const initialState = {
    firstName: '',
    lastName: '',
    phone: '',
    email: ''
  };

  const [userData, setUserData] = useState(initialState);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const validateInputs = () => {
    const { firstName, lastName, phone, email } = userData;
    if (!firstName.trim() || !lastName.trim()) {
      return 'First name and last name are required.';
    }
    const phoneRegex = /^[0-9+\-\s()]{7,15}$/;
    if (!phoneRegex.test(phone.trim())) {
      return 'Please enter a valid phone number.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return 'Please enter a valid email address.';
    }
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validateInputs();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError('');
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setUserData(initialState);
    setError('');
    setIsSubmitted(false);
  };

  return (
    <div className="user-card">
      {!isSubmitted ? (
        <>
          <h1>Welcome!</h1>
          <p className="subtitle">Please provide your information below.</p>
          {error && <p className="error-msg">{error}</p>}

          <form className="user-form" onSubmit={handleSubmit} noValidate>
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={userData.firstName}
              onChange={handleChange}
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={userData.lastName}
              onChange={handleChange}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={userData.phone}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={userData.email}
              onChange={handleChange}
            />
            <button type="submit">Submit</button>
          </form>
        </>
      ) : (
        <div className="submitted-info">
          <p>
            {userData.lastName}, {userData.firstName}
          </p>
          <p>
            {userData.phone} | {userData.email}
          </p>
          <button type="button" onClick={handleReset}>
            Reset
          </button>
        </div>
      )}
    </div>
  );
}