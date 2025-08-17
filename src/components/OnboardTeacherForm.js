import React, { useState } from 'react';

const OnboardTeacherForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: ''
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:8080/api/admin/add-teacher', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const text = await res.text(); // fallback for plain string responses

      if (!res.ok) {
        throw new Error(`❌ Failed (${res.status}): ${text}`);
      }

      setMessage(text || '✅ Teacher onboarded successfully!');
      setFormData({ username: '', password: '', email: '' });
    } catch (err) {
      console.error(err);
      setError(err.message || 'Something went wrong');
    }
  };

  return (
    <div className="card p-4 my-4">
      <h4>👨‍🏫 Onboard New Teacher</h4>
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <input
          className="form-control my-2"
          placeholder="Username"
          name="username"
          value={formData.username}
          onChange={handleChange}
          required
        />
        <input
          className="form-control my-2"
          placeholder="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          className="form-control my-2"
          placeholder="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <button className="btn btn-primary mt-2" type="submit">
          Add Teacher
        </button>
      </form>
    </div>
  );
};

export default OnboardTeacherForm;
