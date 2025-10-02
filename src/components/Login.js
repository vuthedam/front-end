import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../assets/css/login.css";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form, {
        headers: { "Content-Type": "application/json" }
      });

      // Lưu token vào localStorage
      localStorage.setItem("token", res.data.token);
      alert("Login success!");
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="page">
      <header className="header">
        <h1>MyApp</h1>
        <nav>
          <a href="/">Home</a>
          <a href="/register">Register</a>
        </nav>
      </header>

      <div className="form-container">
        <div className="form-card">
          <h2>Login</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <button type="submit">Login</button>
          </form>
          <p className="form-link">
            Don’t have an account? <a href="/register">Register</a>
          </p>
        </div>
      </div>

      <footer className="footer">
        <p>© 2025 MyApp. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Login;
