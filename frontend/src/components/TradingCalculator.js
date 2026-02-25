import React, { useState } from "react";
import { Link } from "react-router-dom";

const TradingCalculator = () => {
  const [buyPrice, setBuyPrice] = useState("");
  const [sellPrice, setSellPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [result, setResult] = useState(null);

  const calculateProfit = () => {
    const buy = parseFloat(buyPrice);
    const sell = parseFloat(sellPrice);
    const qty = parseFloat(quantity);

    if (buy && sell && qty) {
      const totalBuy = buy * qty;
      const totalSell = sell * qty;
      const profit = totalSell - totalBuy;
      const profitPercent = ((profit / totalBuy) * 100).toFixed(2);

      setResult({
        totalBuy: totalBuy.toFixed(2),
        totalSell: totalSell.toFixed(2),
        profit: profit.toFixed(2),
        profitPercent: profitPercent,
        isProfit: profit >= 0
      });
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/apps" style={{ color: "#667eea", textDecoration: "none", marginBottom: "20px", display: "inline-block" }}>
        ← Back to Apps
      </Link>
      <h2>🧮 Trading Calculator</h2>
      <p style={{ color: "#666", marginBottom: "30px" }}>Calculate margins, profits, and losses</p>

      <div style={{ background: "white", padding: "24px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", maxWidth: "600px" }}>
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>Buy Price</label>
          <input
            type="number"
            value={buyPrice}
            onChange={(e) => setBuyPrice(e.target.value)}
            placeholder="Enter buy price"
            style={{ width: "100%", padding: "12px", border: "1px solid #ddd", borderRadius: "6px", fontSize: "16px" }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>Sell Price</label>
          <input
            type="number"
            value={sellPrice}
            onChange={(e) => setSellPrice(e.target.value)}
            placeholder="Enter sell price"
            style={{ width: "100%", padding: "12px", border: "1px solid #ddd", borderRadius: "6px", fontSize: "16px" }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>Quantity</label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="Enter quantity"
            style={{ width: "100%", padding: "12px", border: "1px solid #ddd", borderRadius: "6px", fontSize: "16px" }}
          />
        </div>

        <button
          onClick={calculateProfit}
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
          Calculate
        </button>

        {result && (
          <div style={{ marginTop: "30px", padding: "20px", background: "#f8f9fa", borderRadius: "8px" }}>
            <h3 style={{ marginTop: 0 }}>Results</h3>
            <div style={{ marginBottom: "12px" }}>
              <span>Total Buy Value: </span>
              <strong>₹{result.totalBuy}</strong>
            </div>
            <div style={{ marginBottom: "12px" }}>
              <span>Total Sell Value: </span>
              <strong>₹{result.totalSell}</strong>
            </div>
            <div style={{ marginBottom: "12px" }}>
              <span>Profit/Loss: </span>
              <strong style={{ color: result.isProfit ? "#00C853" : "#FF3B30" }}>
                {result.isProfit ? "+" : ""}₹{result.profit} ({result.isProfit ? "+" : ""}{result.profitPercent}%)
              </strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TradingCalculator;
