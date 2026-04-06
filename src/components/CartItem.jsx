// src/components/CartItem.jsx
import React from "react";
import { useCart } from "../context/CartContext";

const CartItem = ({ item }) => {
  const { updateQty, removeItem } = useCart();

  return (
    <div className="cart-item">
      <img
        src={item.image}
        alt={item.name}
        className="cart-item-img"
        onError={(e) => (e.target.src = "https://placehold.co/80x80?text=Dish")}
      />
      <div className="cart-item-info">
        <p className="cart-item-name">{item.name}</p>
        <p className="cart-item-price">₹{item.price}</p>
      </div>
      <div className="ms-auto d-flex align-items-center gap-3">
        <div className="qty-control">
          <button className="qty-btn" onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
          <span className="qty-val">{item.qty}</span>
          <button className="qty-btn" onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
        </div>
        <p className="cart-item-total mb-0">₹{item.price * item.qty}</p>
        <button
          className="remove-btn"
          onClick={() => removeItem(item.id)}
          title="Remove"
        >
          <i className="bi bi-trash3"></i>
        </button>
      </div>
    </div>
  );
};

export default CartItem;
