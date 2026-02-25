import { useNavigate } from "react-router-dom";

const Apps = () => {
  const navigate = useNavigate();

  const apps = [
    {
      name: "Market Watch",
      description: "Real-time market data and stock prices",
      icon: "📊",
      path: "/apps/market-watch"
    },
    {
      name: "Portfolio Analyzer",
      description: "Analyze your portfolio performance",
      icon: "📈",
      path: "/apps/portfolio-analyzer"
    },
    {
      name: "Trading Calculator",
      description: "Calculate margins, profits, and losses",
      icon: "🧮",
      path: "/apps/trading-calculator"
    },
    {
      name: "News & Updates",
      description: "Latest market news and updates",
      icon: "📰",
      path: "/apps/news-updates"
    },
    {
      name: "Watchlist Manager",
      description: "Manage and organize your watchlists",
      icon: "⭐",
      path: "/apps/watchlist-manager"
    },
    {
      name: "Tax Reports",
      description: "Generate tax reports for your trades",
      icon: "📄",
      path: "/apps/tax-reports"
    },
    {
      name: "Trading Journal",
      description: "Track and analyze your trading history",
      icon: "📝",
      path: "/apps/trading-journal"
    },
    {
      name: "Alerts & Notifications",
      description: "Set price alerts and notifications",
      icon: "🔔",
      path: "/apps/alerts-notifications"
    }
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ marginBottom: '10px' }}>Apps & Tools</h2>
      <p style={{ color: '#666', marginBottom: '30px' }}>
        Enhance your trading experience with our suite of tools
      </p>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '20px'
      }}>
        {apps.map((app, index) => (
          <div
            key={index}
            onClick={() => navigate(app.path)}
            style={{
              background: 'white',
              padding: '24px',
              borderRadius: '12px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              border: '1px solid #e8e8e8'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
            }}
          >
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>
              {app.icon}
            </div>
            <h3 style={{ 
              margin: '0 0 8px 0', 
              fontSize: '18px',
              color: '#1a1a2e'
            }}>
              {app.name}
            </h3>
            <p style={{ 
              margin: 0, 
              fontSize: '14px', 
              color: '#666',
              lineHeight: '1.5'
            }}>
              {app.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Apps;
