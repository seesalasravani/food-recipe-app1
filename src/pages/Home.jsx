// src/pages/Home.jsx
import React, { useEffect, useState, useCallback } from "react";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import RecipeCard from "../components/RecipeCard";
import {
  fetchMealsByCategory,
  fetchCategories,
  searchMeals,
  fetchMealDetails,
} from "../services/mealdbService";
import { useAuth } from "../context/AuthContext";

const HERO_CATEGORIES = ["Chicken","Seafood","Vegetarian","Beef","Pasta","Dessert","Lamb","Side"];

const Home = ({ searchQuery }) => {
  const { currentUser, tableNumber } = useAuth();
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("Chicken");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState("");

  // Load categories once
  useEffect(() => {
    fetchCategories()
      .then((cats) =>
        setCategories(cats.filter((c) => HERO_CATEGORIES.includes(c.strCategory)))
      )
      .catch(() => {});
  }, []);

  // Load meals by category
  const loadByCategory = useCallback(async (cat) => {
    setLoading(true);
    setError("");
    try {
      const list = await fetchMealsByCategory(cat);
      // Fetch details for first 20 to get instructions
      const detailed = await Promise.all(
        list.slice(0, 20).map((m) => fetchMealDetails(m.idMeal))
      );
      setMeals(detailed.filter(Boolean));
    } catch {
      setError("Could not load recipes. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!searchQuery) loadByCategory(activeCategory);
  }, [activeCategory, loadByCategory, searchQuery]);

  // Search meals
  useEffect(() => {
    if (!searchQuery) return;
    const doSearch = async () => {
      setSearching(true);
      setError("");
      try {
        const results = await searchMeals(searchQuery);
        setMeals(results);
      } catch {
        setError("Search failed. Please try again.");
      } finally {
        setSearching(false);
      }
    };
    const timer = setTimeout(doSearch, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const displayLoading = loading || searching;

  return (
    <div className="home-page">
      {/* Hero banner */}
      <div className="hero-banner">
        <Container>
          <div className="hero-content">
            <p className="hero-greeting">
              👋 Hello, {currentUser?.displayName?.split(" ")[0] || "Foodie"}!
            </p>
            <h1 className="hero-title">
              What would you like<br />
              <span className="hero-accent">to eat today?</span>
            </h1>
            <div className="hero-table-pill">
              <i className="bi bi-geo-alt-fill me-2"></i>
              Seated at <strong>{tableNumber}</strong>
            </div>
          </div>
          <div className="hero-image-wrap">
            <div className="hero-blob">
              {["🍔","🍕","🍜","🌮"].map((e,i)=>(
                <span key={i} className="hero-float-emoji" style={{animationDelay:`${i*0.6}s`}}>{e}</span>
              ))}
            </div>
          </div>
        </Container>
      </div>

      <Container className="main-content">
        {/* Category chips */}
        {!searchQuery && (
          <div className="section-header">
            <h2 className="section-title">🍽️ Browse by Category</h2>
            <div className="category-chips">
              {(categories.length ? categories : HERO_CATEGORIES.map(c=>({strCategory:c}))).map((cat) => (
                <button
                  key={cat.strCategory}
                  className={`chip ${activeCategory === cat.strCategory ? "chip-active" : ""}`}
                  onClick={() => setActiveCategory(cat.strCategory)}
                >
                  {cat.strCategoryThumb && (
                    <img src={cat.strCategoryThumb} alt="" className="chip-img" />
                  )}
                  {cat.strCategory}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search result header */}
        {searchQuery && (
          <div className="search-result-header">
            <h2 className="section-title">
              🔍 Results for "<span className="accent">{searchQuery}</span>"
            </h2>
            {!displayLoading && (
              <span className="result-count">{meals.length} dish{meals.length !== 1 ? "es" : ""} found</span>
            )}
          </div>
        )}

        {/* Error */}
        {error && <Alert variant="danger" className="mt-3">{error}</Alert>}

        {/* Loading skeleton */}
        {displayLoading ? (
          <div className="loading-section">
            <Spinner animation="border" className="main-spinner" />
            <p className="loading-text">Fetching fresh recipes…</p>
          </div>
        ) : meals.length === 0 ? (
          <div className="empty-state">
            <div className="empty-emoji">🍽️</div>
            <h4>No dishes found</h4>
            <p>Try a different search or browse another category.</p>
          </div>
        ) : (
          <Row className="g-3 recipe-grid">
            {meals.map((meal) => (
              <Col key={meal.idMeal} xs={12} sm={6} md={4} lg={3} xl={3}>
                <RecipeCard meal={meal} />
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
};

export default Home;
