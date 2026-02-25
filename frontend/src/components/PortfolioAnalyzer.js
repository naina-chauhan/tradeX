import React from "react";
import { Link } from "react-router-dom";

const PortfolioAnalyzer = () => {
  return (
    <div style={{ padding: "20px" }}>
      <Link to="/apps" style={{ color: "#667eea", textDecoration: "none", marginBottom: "20px", display: "inline-block" }}>
        ← Back to Apps
      </Link>
      <h2>📈 Portfolio Analyzer</h2>
      <p style={{ color: "#666", marginBottom: "30px" }}>Analyze your portfolio performance</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", marginBottom: "30px" }}>
        <div style={{ background: "white", padding: "24px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
          <h4 style={{ margin: "0 0 8px 0", color: "#666" }}>Total Investment</h4>
          <h2 style={{ margin: 0, color: "#1a1a2e" }}>₹29,875.55</h2>
        </div>
        <div style={{ background: "white", padding: "24px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
          <h4 style={{ margin: "0 0 8px 0", color: "#666" }}>Current Value</h4>
          <h2 style={{ margin: 0, color: "#1a1a2e" }}>₹31,428.95</h2>
        </div>
        <div style={{ background: "white", padding: "24px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
          <h4 style={{ margin: "0 0 8px 0", color: "#666" }}>Total P&L</h4>
          <h2 style={{ margin: 0, color: "#00C853" }}>+₹1,553.40 (5.20%)</h2>
        </div>
      </div>

      <div style={{ background: "white", padding: "24px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
        <h3>Performance Metrics</h3>
        <div style={{ marginTop: "20px" }}>
          <div style={{ marginBottom: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span>Best Performer</span>
              <span style={{ color: "#00C853", fontWeight: "600" }}>SBIN (+32.63%)</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span>Worst Performer</span>
              <span style={{ color: "#FF3B30", fontWeight: "600" }}>M&M (-3.72%)</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span>Total Holdings</span>
              <span style={{ fontWeight: "600" }}>13 stocks</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioAnalyzer;
