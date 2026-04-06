// src/pages/Cart.jsx
import React from "react";
import { Container, Button, Alert } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import CartItem from "../components/CartItem";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const DELIVERY_FEE = 49;
const GST_RATE = 0.05;

const Cart = () => {
  const { items, cartTotal, clearCart } = useCart();
  const { tableNumber } = useAuth();
  const navigate = useNavigate();

  const gst = Math.round(cartTotal * GST_RATE);
  const grandTotal = cartTotal + DELIVERY_FEE + gst;

  if (items.length === 0) {
    return (
      <div className="empty-page-wrap">
        <div className="empty-state">
          <div className="empty-emoji">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/" className="btn btn-primary-custom">
            <i className="bi bi-arrow-left me-2"></i>Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <Container>
        <div className="page-header">
          <h2 className="page-title">
            <i className="bi bi-bag me-2"></i>Your Cart
          </h2>
          <button className="clear-cart-btn" onClick={clearCart}>
            <i className="bi bi-trash me-1"></i>Clear All
          </button>
        </div>

        <Alert className="table-info-alert">
          <i className="bi bi-info-circle me-2"></i>
          Order will be served at <strong>{tableNumber}</strong>
        </Alert>

        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items-col">
            <div className="cart-items-card">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="cart-summary-col">
            <div className="summary-card">
              <h5 className="summary-title">Order Summary</h5>

              <div className="summary-row">
                <span>Subtotal ({items.reduce((s,i)=>s+i.qty,0)} items)</span>
                <span>₹{cartTotal}</span>
              </div>
              <div className="summary-row">
                <span>Delivery fee</span>
                <span>₹{DELIVERY_FEE}</span>
              </div>
              <div className="summary-row">
                <span>GST (5%)</span>
                <span>₹{gst}</span>
              </div>
              <div className="summary-divider"></div>
              <div className="summary-row total-row">
                <span>Grand Total</span>
                <span>₹{grandTotal}</span>
              </div>

              <Button
                className="btn-place-order w-100"
                onClick={() => navigate("/order-summary", { state: { grandTotal, gst } })}
              >
                <i className="bi bi-lightning-charge-fill me-2"></i>
                Place Order
              </Button>

              <Link to="/" className="continue-link">
                <i className="bi bi-plus me-1"></i>Add more items
              </Link>
            </div>

            {/* Promo hint */}
            <div className="promo-card">
              <i className="bi bi-tag-fill text-warning me-2"></i>
              <span>Free delivery on orders above ₹499!</span>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Cart;
