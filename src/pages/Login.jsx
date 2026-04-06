// src/pages/Login.jsx
import React, { useState } from "react";
import { Form, Button, Alert, Spinner } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login, currentUser, tableNumber } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect if already logged in
  React.useEffect(() => {
    if (currentUser) {
      navigate(tableNumber ? "/" : "/select-table", { replace: true });
    }
  }, [currentUser, tableNumber, navigate]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate("/select-table");
    } catch (err) {
      setError(getFirebaseError(err.code));
    } finally {
      setLoading(false);
    }
  };

  const getFirebaseError = (code) => {
    const map = {
      "auth/user-not-found": "No account found with this email.",
      "auth/wrong-password": "Incorrect password. Please try again.",
      "auth/invalid-email": "Please enter a valid email address.",
      "auth/too-many-requests": "Too many attempts. Please try later.",
      "auth/invalid-credential": "Invalid email or password.",
    };
    return map[code] || "Login failed. Please try again.";
  };

  return (
    <div className="auth-screen">
      <div className="auth-left d-none d-lg-flex">
        <div className="auth-hero-content">
          <div className="auth-hero-emoji">🍜</div>
          <h1 className="auth-hero-title">Restaurant<br/>Experience</h1>
          <p className="auth-hero-sub">Order your favourite dishes<br/>fresh from the kitchen.</p>
          <div className="auth-dishes">
            {["🍕","🍔","🌮","🍣","🍛","🍝"].map((e, i) => (
              <span key={i} className="floating-dish" style={{ animationDelay: `${i * 0.4}s` }}>
                {e}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <div className="auth-card-header">
            <Link to="/" className="auth-back-logo">🍽️ FoodieExpress</Link>
            <h2 className="auth-title">Welcome back!</h2>
            <p className="auth-sub">Sign in to your account to continue</p>
          </div>

          {error && (
            <Alert variant="danger" className="auth-alert" dismissible onClose={() => setError("")}>
              <i className="bi bi-exclamation-circle me-2"></i>{error}
            </Alert>
          )}

          <Form onSubmit={handleSubmit} className="auth-form">
            <Form.Group className="mb-3">
              <Form.Label className="form-label-custom">Email address</Form.Label>
              <div className="input-icon-wrap">
                <i className="bi bi-envelope input-icon"></i>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="input-custom"
                />
              </div>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="form-label-custom">Password</Form.Label>
              <div className="input-icon-wrap">
                <i className="bi bi-lock input-icon"></i>
                <Form.Control
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="input-custom"
                />
              </div>
            </Form.Group>

            <Button type="submit" className="btn-auth w-100" disabled={loading}>
              {loading ? (
                <><Spinner size="sm" className="me-2" />Signing in…</>
              ) : (
                <>Sign In <i className="bi bi-arrow-right ms-2"></i></>
              )}
            </Button>
          </Form>

          <p className="auth-footer">
            Don't have an account?{" "}
            <Link to="/signup" className="auth-link">Create one →</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
