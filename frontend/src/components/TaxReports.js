import React from "react";
import { Link } from "react-router-dom";

const TaxReports = () => {
  return (
    <div style={{ padding: "20px" }}>
      <Link to="/apps" style={{ color: "#667eea", textDecoration: "none", marginBottom: "20px", display: "inline-block" }}>
        ← Back to Apps
      </Link>
      <h2>📄 Tax Reports</h2>
      <p style={{ color: "#666", marginBottom: "30px" }}>Generate tax reports for your trades</p>

      <div style={{ background: "white", padding: "24px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
        <h3>Financial Year 2025-26</h3>
        <div style={{ marginTop: "20px" }}>
          <button style={{
            padding: "12px 24px",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            marginRight: "12px"
          }}>
            Download P&L Statement
          </button>
          <button style={{
            padding: "12px 24px",
            background: "white",
            color: "#667eea",
            border: "2px solid #667eea",
            borderRadius: "6px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer"
          }}>
            Download Tax Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaxReports;
