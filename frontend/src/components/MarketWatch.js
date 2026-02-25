import React from "react";
import { Link } from "react-router-dom";

const MarketWatch = () => {
  const marketData = [
    { name: "NIFTY 50", price: "23,456.78", change: "+0.85%", isUp: true },
    { name: "SENSEX", price: "77,234.56", change: "+1.12%", isUp: true },
    { name: "NIFTY BANK", price: "48,567.89", change: "-0.34%", isUp: false },
    { name: "NIFTY IT", price: "34,123.45", change: "+1.45%", isUp: true },
    { name: "NIFTY PHARMA", price: "15,678.90", change: "+0.67%", isUp: true },
    { name: "NIFTY AUTO", price: "18,234.56", change: "-0.23%", isUp: false },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/apps" style={{ color: "#667eea", textDecoration: "none", marginBottom: "20px", display: "inline-block" }}>
        ← Back to Apps
      </Link>
      <h2>📊 Market Watch</h2>
      <p style={{ color: "#666", marginBottom: "30px" }}>Real-time market data and stock prices</p>

      <div style={{ background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #e8e8e8" }}>
              <th style={{ textAlign: "left", padding: "12px" }}>Index</th>
              <th style={{ textAlign: "right", padding: "12px" }}>Price</th>
              <th style={{ textAlign: "right", padding: "12px" }}>Change</th>
            </tr>
          </thead>
          <tbody>
            {marketData.map((item, index) => (
              <tr key={index} style={{ borderBottom: "1px solid #f0f0f0" }}>
                <td style={{ padding: "16px", fontWeight: "600" }}>{item.name}</td>
                <td style={{ padding: "16px", textAlign: "right" }}>{item.price}</td>
                <td style={{ padding: "16px", textAlign: "right", color: item.isUp ? "#00C853" : "#FF3B30" }}>
                  {item.change}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MarketWatch;
