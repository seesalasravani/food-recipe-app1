// src/pages/OrderHistory.jsx
import React, { useEffect, useState } from "react";
import { Container, Spinner, Badge, Accordion } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  collection,
  query,
  where,
  orderBy,
  getDocs,
} from "firebase/firestore";
import { db } from "../firebase/config";
import { useAuth } from "../context/AuthContext";

const statusColor = { Confirmed: "success", Preparing: "warning", Delivered: "primary", Cancelled: "danger" };

const OrderHistory = () => {
  const { currentUser } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const q = query(
          collection(db, "orders"),
          where("userId", "==", currentUser.uid),
          orderBy("createdAt", "desc")
        );
        const snap = await getDocs(q);
        setOrders(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (err) {
        console.error(err);
        setError("Could not load orders. Make sure Firestore indexes are set up.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [currentUser]);

  const formatDate = (ts) => {
    if (!ts) return "—";
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleString("en-IN", {
      day: "2-digit", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit",
    });
  };

  return (
    <div className="history-page">
      <Container>
        <div className="page-header">
          <h2 className="page-title">
            <i className="bi bi-clock-history me-2"></i>Order History
          </h2>
          <span className="page-subtitle">{orders.length} order{orders.length !== 1 ? "s" : ""} placed</span>
        </div>

        {loading && (
          <div className="loading-section">
            <Spinner animation="border" className="main-spinner" />
            <p className="loading-text">Loading your orders…</p>
          </div>
        )}

        {error && (
          <div className="empty-state">
            <div className="empty-emoji">⚠️</div>
            <h5>{error}</h5>
            <p className="text-muted">
              You may need to create a Firestore composite index.<br />
              Check the browser console for the index creation link.
            </p>
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <div className="empty-state">
            <div className="empty-emoji">📋</div>
            <h4>No orders yet</h4>
            <p>Your placed orders will appear here.</p>
            <Link to="/" className="btn btn-primary-custom">
              <i className="bi bi-arrow-left me-2"></i>Browse Menu
            </Link>
          </div>
        )}

        {!loading && orders.length > 0 && (
          <Accordion className="orders-accordion" flush>
            {orders.map((order, idx) => (
              <Accordion.Item key={order.id} eventKey={String(idx)} className="order-accordion-item">
                <Accordion.Header>
                  <div className="order-header-content">
                    <div>
                      <span className="order-id">#{order.id.slice(-6).toUpperCase()}</span>
                      <span className="order-date">{formatDate(order.createdAt)}</span>
                    </div>
                    <div className="d-flex align-items-center gap-3">
                      <Badge bg={statusColor[order.status] || "secondary"} className="status-badge">
                        {order.status}
                      </Badge>
                      <span className="order-total-pill">₹{order.grandTotal}</span>
                    </div>
                  </div>
                </Accordion.Header>
                <Accordion.Body className="order-accordion-body">
                  {/* Meta */}
                  <div className="order-meta-row">
                    <span><i className="bi bi-table me-1"></i>{order.tableNumber}</span>
                    <span><i className="bi bi-bag me-1"></i>{order.items?.length} item{order.items?.length !== 1 ? "s" : ""}</span>
                  </div>

                  {/* Items */}
                  <div className="order-items-list">
                    {order.items?.map((item) => (
                      <div key={item.id} className="order-history-item">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="history-item-img"
                          onError={(e) => (e.target.src = "https://placehold.co/50x50?text=Dish")}
                        />
                        <div className="history-item-info">
                          <span className="history-item-name">{item.name}</span>
                          <span className="history-item-qty">× {item.qty}</span>
                        </div>
                        <span className="history-item-price">₹{item.price * item.qty}</span>
                      </div>
                    ))}
                  </div>

                  {/* Bill summary */}
                  <div className="history-bill">
                    <div className="bill-row"><span>Item Total</span><span>₹{order.subtotal}</span></div>
                    <div className="bill-row"><span>Delivery</span><span>₹{order.deliveryFee || 49}</span></div>
                    <div className="bill-row"><span>GST</span><span>₹{order.gst}</span></div>
                    <div className="bill-divider"></div>
                    <div className="bill-row bill-total"><span>Grand Total</span><span>₹{order.grandTotal}</span></div>
                  </div>
                </Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        )}
      </Container>
    </div>
  );
};

export default OrderHistory;
