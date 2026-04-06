// src/components/RecipeCard.jsx
import React, { useState } from "react";
import { Card, Button, Badge } from "react-bootstrap";
import { useCart } from "../context/CartContext";
import { generatePrice, getDescription } from "../services/mealdbService";

const RecipeCard = ({ meal }) => {
  const { addItem, updateQty, isInCart, toggleFavorite, isFavorite, items } = useCart();
  const [imgError, setImgError] = useState(false);

  const price = generatePrice(meal.idMeal);
  const inCart = isInCart(meal.idMeal);
  const cartItem = items.find((i) => i.id === meal.idMeal);
  const fav = isFavorite(meal.idMeal);

  const cardItem = {
    id: meal.idMeal,
    name: meal.strMeal,
    image: meal.strMealThumb,
    category: meal.strCategory || "Main Course",
    price,
  };

  return (
    <Card className="recipe-card h-100">
      {/* Thumbnail */}
      <div className="recipe-img-wrapper">
        <Card.Img
          variant="top"
          src={imgError ? "https://placehold.co/400x250?text=Dish" : meal.strMealThumb}
          alt={meal.strMeal}
          className="recipe-img"
          onError={() => setImgError(true)}
          loading="lazy"
        />
        {/* Favorite button */}
        <button
          className={`fav-btn ${fav ? "active" : ""}`}
          onClick={() => toggleFavorite(cardItem)}
          aria-label={fav ? "Remove from favorites" : "Add to favorites"}
        >
          <i className={`bi ${fav ? "bi-heart-fill" : "bi-heart"}`}></i>
        </button>
        {/* Category badge */}
        <Badge className="category-badge">{meal.strCategory || "Main Course"}</Badge>
      </div>

      <Card.Body className="d-flex flex-column">
        <Card.Title className="recipe-title">{meal.strMeal}</Card.Title>
        <Card.Text className="recipe-desc">
          {getDescription(meal)}
        </Card.Text>

        {/* Rating row */}
        <div className="recipe-meta">
          <span className="rating">
            <i className="bi bi-star-fill text-warning me-1"></i>
            {(3.5 + ((parseInt(meal.idMeal) % 15) / 10)).toFixed(1)}
          </span>
          <span className="prep-time">
            <i className="bi bi-clock me-1"></i>
            {20 + (parseInt(meal.idMeal) % 30)} min
          </span>
        </div>

        <div className="mt-auto pt-3 d-flex align-items-center justify-content-between">
          <span className="price-tag">₹{price}</span>

          {inCart && cartItem ? (
            <div className="qty-control">
              <button
                className="qty-btn"
                onClick={() => updateQty(meal.idMeal, cartItem.qty - 1)}
              >−</button>
              <span className="qty-val">{cartItem.qty}</span>
              <button
                className="qty-btn"
                onClick={() => updateQty(meal.idMeal, cartItem.qty + 1)}
              >+</button>
            </div>
          ) : (
            <Button className="add-cart-btn" onClick={() => addItem(cardItem)}>
              <i className="bi bi-plus me-1"></i> Add
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default RecipeCard;
