// src/pages/Favorites.jsx
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import { useCart } from "../context/CartContext";

const Favorites = () => {
  const { favorites } = useCart();

  return (
    <div className="favorites-page">
      <Container>
        <div className="page-header">
          <h2 className="page-title">
            <i className="bi bi-heart-fill text-danger me-2"></i>
            My Favourites
          </h2>
          <span className="page-subtitle">{favorites.length} saved dish{favorites.length !== 1 ? "es" : ""}</span>
        </div>

        {favorites.length === 0 ? (
          <div className="empty-state">
            <div className="empty-emoji">💔</div>
            <h4>No favourites yet</h4>
            <p>Tap the ❤️ on any dish to save it here.</p>
            <Link to="/" className="btn btn-primary-custom">
              <i className="bi bi-arrow-left me-2"></i>Browse Menu
            </Link>
          </div>
        ) : (
          <>
            <p className="text-muted mb-4">Your saved dishes are ready to order anytime!</p>
            <Row className="g-4">
              {favorites.map((fav) => (
                <Col key={fav.id} xs={12} sm={6} md={4} lg={3}>
                  {/* Build a minimal meal object for RecipeCard */}
                  <RecipeCard
                    meal={{
                      idMeal: fav.id,
                      strMeal: fav.name,
                      strMealThumb: fav.image,
                      strCategory: fav.category,
                      strInstructions: "",
                    }}
                  />
                </Col>
              ))}
            </Row>
          </>
        )}
      </Container>
    </div>
  );
};

export default Favorites;
