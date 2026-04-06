// src/pages/OrderSummary.jsx
import React, { useState } from "react";
import { Container, Button, Spinner } from "react-bootstrap";
import { useLocation, Link } from "react-router-dom";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const OrderSummary = () => {
  const { items, cartTotal, clearCart } = useCart();
  const { currentUser, tableNumber } = useAuth();
  const location = useLocation();
  const { grandTotal = cartTotal + 49, gst = 0 } = location.state || {};

  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [orderError, setOrderError] = useState("");

  const handlePlaceOrder = async () => {
    console.log("handlePlaceOrder called");
    console.log("Items:", items.length, "Current User:", currentUser?.email, "Table:", tableNumber);

    if (items.length === 0) {
      alert("Your cart is empty. Please add items before confirming.");
      return;
    }
    if (!currentUser) {
      alert("Please log in before placing your order.");
      return;
    }
    if (!tableNumber) {
      alert("Please select a table before placing your order.");
      return;
    }

    setOrderError("");
    setPlacing(true);

    try {
      console.log("Starting order placement...");
      
      const order = {
        userId: currentUser.uid,
        userEmail: currentUser.email,
        userName: currentUser.displayName,
        tableNumber,
        items: items.map((i) => ({
          id: i.id,
          name: i.name,
          price: i.price,
          qty: i.qty,
          image: i.image,
        })),
        subtotal: cartTotal,
        gst,
        deliveryFee: 49,
        grandTotal,
        status: "Confirmed",
        createdAt: serverTimestamp(),
      };

      console.log("Order object created:", order);
      
      const ref = await addDoc(collection(db, "orders"), order);
      console.log("Order saved successfully with ID:", ref.id);
      
      const orderIdShort = ref.id.slice(-6).toUpperCase();
      setOrderId(orderIdShort);
      clearCart();
      
      // Show success alert
      alert("✅ Order Confirmed Successfully!\n\nOrder ID: " + orderIdShort + "\nAmount: ₹" + grandTotal);
      setPlaced(true);
    } catch (err) {
      console.error("Order placement error:", err);
      console.error("Error code:", err.code);
      console.error("Error message:", err.message);
      
      const errorMsg = "Failed to place order: " + (err.message || "Unknown error");
      setOrderError(errorMsg);
      alert("❌ " + errorMsg + "\n\nPlease try again or contact support.");
    } finally {
      setPlacing(false);
    }
  };

  // ── Success screen ───────────────────────────────────────────
  if (placed) {
    return (
      <div className="order-success-screen">
        <div className="success-card">
          <div className="success-animation">
            <div className="checkmark-circle">
              <i className="bi bi-check-lg checkmark-icon"></i>
            </div>
          </div>
          <h2 className="success-title">Order Placed! 🎉</h2>
          <p className="success-sub">
            Your order has been confirmed and is being prepared.
          </p>
          <div className="order-id-badge">
            Order ID: <strong>#{orderId}</strong>
          </div>
          <div className="success-info">
            <div className="success-info-row">
              <i className="bi bi-table me-2"></i>
              <span>Serving at <strong>{tableNumber}</strong></span>
            </div>
            <div className="success-info-row">
              <i className="bi bi-clock me-2"></i>
              <span>Estimated wait: <strong>25–35 min</strong></span>
            </div>
            <div className="success-info-row">
              <i className="bi bi-currency-rupee me-2"></i>
              <span>Total paid: <strong>₹{grandTotal}</strong></span>
            </div>
          </div>
          <div className="success-actions">
            <Link to="/orders" className="btn btn-primary-custom">
              <i className="bi bi-clock-history me-2"></i>View Order History
            </Link>
            <Link to="/" className="btn btn-outline-custom">
              <i className="bi bi-house me-2"></i>Back to Menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="order-summary-page">
      <Container>
        <div className="page-header">
          <h2 className="page-title">
            <i className="bi bi-receipt me-2"></i>Order Summary
          </h2>
        </div>

        <div className="order-layout">
          {/* Items list */}
          <div className="order-items-card">
            <h5 className="card-section-title">
              <i className="bi bi-bag-check me-2"></i>Items ({items.length})
            </h5>
            {items.map((item) => (
              <div key={item.id} className="order-item-row">
                <img
                  src={item.image}
                  alt={item.name}
                  className="order-item-img"
                  onError={(e) => (e.target.src = "https://placehold.co/60x60?text=Dish")}
                />
                <div className="order-item-info">
                  <p className="order-item-name">{item.name}</p>
                  <p className="order-item-price">₹{item.price} × {item.qty}</p>
                </div>
                <p className="order-item-total">₹{item.price * item.qty}</p>
              </div>
            ))}
          </div>

          {/* Bill breakdown */}
          <div className="order-bill-card">
            <h5 className="card-section-title">
              <i className="bi bi-file-text me-2"></i>Bill Details
            </h5>

            <div className="bill-info-row">
              <i className="bi bi-table me-2 text-muted"></i>
              <span>Table: <strong>{tableNumber}</strong></span>
            </div>
            <div className="bill-info-row">
              <i className="bi bi-person me-2 text-muted"></i>
              <span>{currentUser?.displayName}</span>
            </div>

            <div className="bill-divider mt-3"></div>

            <div className="bill-row"><span>Item Total</span><span>₹{cartTotal}</span></div>
            <div className="bill-row"><span>Delivery Charges</span><span>₹49</span></div>
            <div className="bill-row"><span>GST (5%)</span><span>₹{gst}</span></div>
            <div className="bill-divider"></div>
            <div className="bill-row bill-total"><span>To Pay</span><span>₹{grandTotal}</span></div>

            {orderError && (
              <div className="alert alert-danger mt-3" role="alert">
                {orderError}
              </div>
            )}

            <div className="payment-note">
              <i className="bi bi-cash-coin me-2"></i>
              Payment at the counter after your meal.
            </div>

            <Button
              className="btn-place-order w-100 mt-3"
              onClick={handlePlaceOrder}
              disabled={placing || items.length === 0}
            >
              {placing ? (
                <><Spinner size="sm" className="me-2" />Confirming order…</>
              ) : (
                <><i className="bi bi-lightning-charge-fill me-2"></i>Confirm Order — ₹{grandTotal}</>
              )}
            </Button>

            <Link to="/cart" className="continue-link d-block text-center mt-3">
              <i className="bi bi-arrow-left me-1"></i>Back to Cart
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default OrderSummary;
