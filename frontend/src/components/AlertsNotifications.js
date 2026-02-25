import React, { useState } from "react";
import { Link } from "react-router-dom";

const AlertsNotifications = () => {
  const [stock, setStock] = useState("");
  const [price, setPrice] = useState("");

  const handleSetAlert = () => {
    if (stock && price) {
      alert(`Alert set for ${stock} at ₹${price}`);
      setStock("");
      setPrice("");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/apps" style={{ color: "#667eea", textDecoration: "none", marginBottom: "20px", display: "inline-block" }}>
        ← Back to Apps
      </Link>
      <h2>🔔 Alerts & Notifications</h2>
      <p style={{ color: "#666", marginBottom: "30px" }}>Set price alerts and notifications</p>

      <div style={{ background: "white", padding: "24px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", maxWidth: "600px" }}>
        <h3>Create Price Alert</h3>
        
        <div style={{ marginTop: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>Stock Symbol</label>
          <input
            type="text"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            placeholder="e.g., INFY, TCS, RELIANCE"
            style={{ width: "100%", padding: "12px", border: "1px solid #ddd", borderRadius: "6px", fontSize: "16px", marginBottom: "16px" }}
          />

          <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>Target Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Enter target price"
            style={{ width: "100%", padding: "12px", border: "1px solid #ddd", borderRadius: "6px", fontSize: "16px", marginBottom: "20px" }}
          />

          <button
            onClick={handleSetAlert}
            style={{
              width: "100%",
              padding: "12px",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              border: "none",
              borderRadius: "6px",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer"
            }}
          >
            Set Alert
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlertsNotifications;
