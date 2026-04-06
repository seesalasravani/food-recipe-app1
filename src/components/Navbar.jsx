// src/components/Navbar.jsx
import React, { useState } from "react";
import { Navbar, Nav, Container, Badge, Button, Form } from "react-bootstrap";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const AppNavbar = ({ onSearch }) => {
  const { currentUser, tableNumber, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchVal, setSearchVal] = useState("");
  const [expanded, setExpanded] = useState(false);

  const isHome = location.pathname === "/";

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(searchVal);
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <Navbar
      expand="lg"
      className="app-navbar sticky-top"
      expanded={expanded}
      onToggle={setExpanded}
    >
      <Container fluid="xl">
        {/* Brand */}
        <Navbar.Brand as={Link} to="/" className="brand-logo" onClick={() => setExpanded(false)}>
          <span className="brand-icon">🍽️</span>
          <span className="brand-text">FoodieExpress</span>
        </Navbar.Brand>

        {/* Table badge */}
        {tableNumber && (
          <span className="table-badge d-none d-sm-inline-flex">
            <i className="bi bi-table me-1"></i>
            {tableNumber}
          </span>
        )}

        <Navbar.Toggle aria-controls="main-nav" />

        <Navbar.Collapse id="main-nav">
          {/* Search – only on home page */}
          {isHome && onSearch && (
            <Form className="nav-search mx-auto" onSubmit={handleSearch}>
              <div className="search-wrapper">
                <i className="bi bi-search search-icon"></i>
                <input
                  type="text"
                  placeholder="Search dishes…"
                  className="search-input"
                  value={searchVal}
                  onChange={(e) => {
                    setSearchVal(e.target.value);
                    if (onSearch) onSearch(e.target.value);
                  }}
                />
                {searchVal && (
                  <button
                    type="button"
                    className="search-clear"
                    onClick={() => { setSearchVal(""); if (onSearch) onSearch(""); }}
                  >
                    <i className="bi bi-x"></i>
                  </button>
                )}
              </div>
            </Form>
          )}

          <Nav className="ms-auto align-items-center gap-2" onClick={() => setExpanded(false)}>
            {currentUser ? (
              <>
                <Nav.Link as={Link} to="/" className="nav-link-custom">
                  <i className="bi bi-house-door me-1"></i> Home
                </Nav.Link>
                <Nav.Link as={Link} to="/favorites" className="nav-link-custom">
                  <i className="bi bi-heart me-1"></i> Favorites
                </Nav.Link>
                <Nav.Link as={Link} to="/orders" className="nav-link-custom">
                  <i className="bi bi-clock-history me-1"></i> Orders
                </Nav.Link>
                <Nav.Link as={Link} to="/cart" className="nav-link-custom cart-link">
                  <i className="bi bi-bag me-1"></i>
                  Cart
                  {cartCount > 0 && (
                    <Badge pill className="cart-badge">{cartCount}</Badge>
                  )}
                </Nav.Link>
                <div className="user-menu">
                  <span className="user-avatar">
                    {currentUser.displayName?.charAt(0).toUpperCase() || "U"}
                  </span>
                  <span className="user-name d-none d-lg-inline">
                    {currentUser.displayName?.split(" ")[0]}
                  </span>
                  <Button
                    variant="link"
                    className="logout-btn"
                    onClick={handleLogout}
                    title="Logout"
                  >
                    <i className="bi bi-box-arrow-right"></i>
                  </Button>
                </div>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login" className="nav-link-custom">Login</Nav.Link>
                <Link to="/signup" className="btn btn-primary-custom">Sign Up</Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
