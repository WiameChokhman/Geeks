import { useState } from 'react';
import Input from './Input';
import './Form.css';

export default function Form() {
  const [values, setValues] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: ''
  });

  const [errors, setErrors] = useState({
    firstName: [],
    lastName: [],
    phone: [],
    email: []
  });

  const [submitted, setSubmitted] = useState(false);

  const validateField = (name, value) => {
    const fieldErrors = [];
    const trimmed = value.trim();

    if (name === 'firstName') {
      if (!trimmed) fieldErrors.push('First name is required');
    }

    if (name === 'lastName') {
      if (!trimmed) fieldErrors.push('Last name is required');
    }

    if (name === 'phone') {
      const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,14}$/;
      if (!trimmed || !phoneRegex.test(trimmed)) {
        fieldErrors.push('Phone number is invalid');
      }
    }

    if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!trimmed) {
        fieldErrors.push('Email is required');
      }
      if (!emailRegex.test(trimmed)) {
        fieldErrors.push('Email is invalid');
      }
    }

    return fieldErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value)
    }));
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {
      firstName: validateField('firstName', values.firstName),
      lastName: validateField('lastName', values.lastName),
      phone: validateField('phone', values.phone),
      email: validateField('email', values.email)
    };

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some((arr) => arr.length > 0);
    if (!hasErrors) {
      setSubmitted(true);
      console.log('Formulaire valide :', values);
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} noValidate>
        <Input
          label="First Name"
          name="firstName"
          value={values.firstName}
          onChange={handleChange}
          errors={errors.firstName}
        />

        <Input
          label="Last Name"
          name="lastName"
          value={values.lastName}
          onChange={handleChange}
          errors={errors.lastName}
        />

        <Input
          label="Phone"
          name="phone"
          value={values.phone}
          onChange={handleChange}
          errors={errors.phone}
        />

        <Input
          label="Email"
          name="email"
          value={values.email}
          onChange={handleChange}
          errors={errors.email}
        />

        <button type="submit" className="submit-btn">
          Submit
        </button>

        {submitted && (
          <p className="success-banner">Form submitted successfully!</p>
        )}
      </form>
    </div>
  );
}