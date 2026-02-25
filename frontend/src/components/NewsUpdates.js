import React from "react";
import { Link } from "react-router-dom";

const NewsUpdates = () => {
  const news = [
    {
      title: "Markets hit new highs as tech stocks rally",
      time: "2 hours ago",
      category: "Market News"
    },
    {
      title: "RBI announces new monetary policy changes",
      time: "4 hours ago",
      category: "Economy"
    },
    {
      title: "Top 5 stocks to watch this week",
      time: "6 hours ago",
      category: "Stock Tips"
    },
    {
      title: "Global markets show positive sentiment",
      time: "8 hours ago",
      category: "Global"
    },
    {
      title: "Banking sector shows strong growth",
      time: "10 hours ago",
      category: "Sector News"
    }
  ];

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/apps" style={{ color: "#667eea", textDecoration: "none", marginBottom: "20px", display: "inline-block" }}>
        ← Back to Apps
      </Link>
      <h2>📰 News & Updates</h2>
      <p style={{ color: "#666", marginBottom: "30px" }}>Latest market news and updates</p>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {news.map((item, index) => (
          <div
            key={index}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              cursor: "pointer",
              transition: "transform 0.2s"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateX(4px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateX(0)"}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
              <div>
                <span style={{
                  background: "#667eea",
                  color: "white",
                  padding: "4px 12px",
                  borderRadius: "12px",
                  fontSize: "12px",
                  fontWeight: "600"
                }}>
                  {item.category}
                </span>
                <h3 style={{ margin: "12px 0 8px 0" }}>{item.title}</h3>
                <p style={{ color: "#666", fontSize: "14px", margin: 0 }}>{item.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsUpdates;
