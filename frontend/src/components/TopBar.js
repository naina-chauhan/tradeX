import React from "react";

import Menu from "./Menu";

const TopBar = () => {
  return (
    <div className="topbar-container">
      <div className="indices-container">
        <div className="nifty">
          <p className="index">NIFTY 50</p>
          <p className="index-points">23,456.78</p>
          <p className="percent up">+0.85%</p>
        </div>
        <div className="sensex">
          <p className="index">SENSEX</p>
          <p className="index-points">77,234.56</p>
          <p className="percent up">+1.12%</p>
        </div>
      </div>

      <Menu />
    </div>
  );
};

export default TopBar;
