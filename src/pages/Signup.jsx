// src/pages/Signup.jsx
import React, { useState } from "react";
import { Form, Button, Alert, Spinner } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Signup = () => {
  const { signup, currentUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    if (currentUser) navigate("/select-table", { replace: true });
  }, [currentUser, navigate]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) {
      return setError("Passwords do not match.");
    }
    if (form.password.length < 6) {
      return setError("Password must be at least 6 characters.");
    }
    setLoading(true);
    try {
      await signup(form.email, form.password, form.name);
      navigate("/select-table");
    } catch (err) {
      const map = {
        "auth/email-already-in-use": "An account with this email already exists.",
        "auth/invalid-email": "Please enter a valid email address.",
        "auth/weak-password": "Password is too weak. Use at least 6 characters.",
      };
      setError(map[err.code] || "Sign up failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-screen">
      <div className="auth-left d-none d-lg-flex">
        <div className="auth-hero-content">
          <div className="auth-hero-emoji">🍕</div>
          <h1 className="auth-hero-title">Join the<br/>Foodie Club</h1>
          <p className="auth-hero-sub">Create your account and start<br/>exploring delicious recipes.</p>
          <div className="auth-dishes">
            {["🍰","🥗","🍜","🥩","🍱","🧆"].map((e, i) => (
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
            <h2 className="auth-title">Create Account</h2>
            <p className="auth-sub">Join thousands of food lovers today</p>
          </div>

          {error && (
            <Alert variant="danger" className="auth-alert" dismissible onClose={() => setError("")}>
              <i className="bi bi-exclamation-circle me-2"></i>{error}
            </Alert>
          )}

          <Form onSubmit={handleSubmit} className="auth-form">
            <Form.Group className="mb-3">
              <Form.Label className="form-label-custom">Full Name</Form.Label>
              <div className="input-icon-wrap">
                <i className="bi bi-person input-icon"></i>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="input-custom"
                />
              </div>
            </Form.Group>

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

            <Form.Group className="mb-3">
              <Form.Label className="form-label-custom">Password</Form.Label>
              <div className="input-icon-wrap">
                <i className="bi bi-lock input-icon"></i>
                <Form.Control
                  type="password"
                  name="password"
                  placeholder="Min. 6 characters"
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="input-custom"
                />
              </div>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="form-label-custom">Confirm Password</Form.Label>
              <div className="input-icon-wrap">
                <i className="bi bi-shield-lock input-icon"></i>
                <Form.Control
                  type="password"
                  name="confirm"
                  placeholder="Re-enter password"
                  value={form.confirm}
                  onChange={handleChange}
                  required
                  className="input-custom"
                />
              </div>
            </Form.Group>

            <Button type="submit" className="btn-auth w-100" disabled={loading}>
              {loading ? (
                <><Spinner size="sm" className="me-2" />Creating account…</>
              ) : (
                <>Create Account <i className="bi bi-arrow-right ms-2"></i></>
              )}
            </Button>
          </Form>

          <p className="auth-footer">
            Already have an account?{" "}
            <Link to="/login" className="auth-link">Sign in →</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
