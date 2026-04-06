// src/pages/TableSelect.jsx
import React, { useState } from "react";
import { Button, Form, Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const TABLES = Array.from({ length: 12 }, (_, i) => `Table ${i + 1}`);

const TableSelect = () => {
  const { selectTable, currentUser } = useAuth();
  const navigate = useNavigate();
  const [selected, setSelected] = useState("");
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    if (!selected) return;
    setLoading(true);
    await selectTable(selected);
    setLoading(false);
    navigate("/");
  };

  return (
    <div className="table-select-screen">
      <div className="table-select-card">
        <div className="table-select-icon">🪑</div>
        <h2 className="table-select-title">Choose Your Table</h2>
        <p className="table-select-sub">
          Welcome, <strong>{currentUser?.displayName?.split(" ")[0] || "Guest"}</strong>!<br />
          Please select the table number you are seated at.
        </p>

        {/* Visual table grid */}
        <div className="table-grid">
          {TABLES.map((t) => (
            <button
              key={t}
              className={`table-tile ${selected === t ? "selected" : ""}`}
              onClick={() => setSelected(t)}
            >
              <span className="table-tile-icon">🪑</span>
              <span className="table-tile-label">{t.replace("Table ", "")}</span>
            </button>
          ))}
        </div>

        {/* Or dropdown fallback */}
        <div className="table-dropdown-wrap">
          <Form.Select
            className="table-select-dropdown"
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
          >
            <option value="">— or select from list —</option>
            {TABLES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </Form.Select>
        </div>

        {selected && (
          <div className="selected-badge">
            <i className="bi bi-check-circle-fill me-2"></i>
            {selected} selected
          </div>
        )}

        <Button
          className="btn-confirm-table w-100"
          onClick={handleConfirm}
          disabled={!selected || loading}
        >
          {loading ? (
            <><Spinner size="sm" className="me-2" />Confirming…</>
          ) : (
            <>Confirm &amp; Continue <i className="bi bi-arrow-right ms-2"></i></>
          )}
        </Button>
      </div>
    </div>
  );
};

export default TableSelect;
