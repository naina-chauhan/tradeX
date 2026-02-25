import React from "react";
import { Link } from "react-router-dom";

const WatchlistManager = () => {
  return (
    <div style={{ padding: "20px" }}>
      <Link to="/apps" style={{ color: "#667eea", textDecoration: "none", marginBottom: "20px", display: "inline-block" }}>
        ← Back to Apps
      </Link>
      <h2>⭐ Watchlist Manager</h2>
      <p style={{ color: "#666", marginBottom: "30px" }}>Manage and organize your watchlists</p>

      <div style={{ background: "white", padding: "24px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
        <h3>Your Watchlists</h3>
        <p style={{ color: "#666" }}>You have 9 stocks in your main watchlist</p>
        <button style={{
          marginTop: "20px",
          padding: "12px 24px",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          border: "none",
          borderRadius: "6px",
          fontSize: "16px",
          fontWeight: "600",
          cursor: "pointer"
        }}>
          Create New Watchlist
        </button>
      </div>
    </div>
  );
};

export default WatchlistManager;
