import React, { useState } from 'react';
import axios from 'axios';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    console.log('Login form submitted');
    console.log('API URL:', process.env.REACT_APP_API_BASE_URL);

    try {
      const res = await axios.post(`${process.env.REACT_APP_API_BASE_URL}/api/auth/login`, form);

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.user.role); // 🔁 Fixed: role is inside user
      localStorage.setItem('userId', res.data.user._id);

      // Redirect based on role
      const role = res.data.user.role;
      if (role === 'instructor') {
        window.location.href = '/instructor';
      } else if (role === 'student') {
        window.location.href = '/student';
      } else if (role === 'admin') {
        window.location.href = '/admin';
      } else {
        window.location.href = '/courses';
      }
    } catch (err) {
      console.error('Login failed:', err.response?.data || err);
      alert('Login failed. Please check credentials.');
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
