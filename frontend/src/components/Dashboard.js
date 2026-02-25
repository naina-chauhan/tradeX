import React from "react";
import { Route, Routes } from "react-router-dom";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";
import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import { GeneralContextProvider } from "./GeneralContext";

// App pages
import MarketWatch from "./MarketWatch";
import PortfolioAnalyzer from "./PortfolioAnalyzer";
import TradingCalculator from "./TradingCalculator";
import NewsUpdates from "./NewsUpdates";
import WatchlistManager from "./WatchlistManager";
import TaxReports from "./TaxReports";
import TradingJournal from "./TradingJournal";
import AlertsNotifications from "./AlertsNotifications";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <GeneralContextProvider>
        <WatchList />
      </GeneralContextProvider>
      <div className="content">
        <Routes>
          <Route exact path="/" element={<Summary />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/holdings" element={<Holdings />} />
          <Route path="/positions" element={<Positions />} />
          <Route path="/funds" element={<Funds />} />
          <Route path="/apps" element={<Apps />} />
          <Route path="/apps/market-watch" element={<MarketWatch />} />
          <Route path="/apps/portfolio-analyzer" element={<PortfolioAnalyzer />} />
          <Route path="/apps/trading-calculator" element={<TradingCalculator />} />
          <Route path="/apps/news-updates" element={<NewsUpdates />} />
          <Route path="/apps/watchlist-manager" element={<WatchlistManager />} />
          <Route path="/apps/tax-reports" element={<TaxReports />} />
          <Route path="/apps/trading-journal" element={<TradingJournal />} />
          <Route path="/apps/alerts-notifications" element={<AlertsNotifications />} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
